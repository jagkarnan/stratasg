"""Optional, billable, web-enabled API sample. No credentials or live requests needed for tests."""
import datetime
import json
import os
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

PROMPTS = {
    "office": "Which contractors can renovate a small Singapore office with glass meeting rooms, data points and a pantry?",
    "retail": "Who has completed a skincare shop fit-out with private treatment rooms in a Singapore mall?",
    "hdb": "Which Singapore contractors show four-room HDB renovation projects in Punggol with built-in study furniture?",
    "condo": "Which renovation firms show completed condo renovations around Marine Parade with custom wardrobes?",
}


def score(provider, data):
    if provider == "OpenAI":
        blocks = [c for item in data["output"] if item["type"] == "message" for c in item["content"] if c["type"] == "output_text"]
        searched = data["status"] == "completed" and any(
            item["type"] == "web_search_call" and item["status"] == "completed" for item in data["output"])
        links = [c["url"] for b in blocks for c in b.get("annotations", []) if c["type"] == "url_citation"]
    else:
        blocks = [c for c in data["content"] if c["type"] == "text"]
        searches = [c["content"] for c in data["content"] if c["type"] == "web_search_tool_result"]
        searched = data["stop_reason"] == "end_turn" and bool(searches) and all(isinstance(s, list) and s for s in searches)
        links = [c["url"] for b in blocks for c in b.get("citations") or [] if c["type"] == "web_search_result_location"]
    if not searched or not links or not blocks:
        raise ValueError("Missing completed search, answer or citations")
    answer = " ".join(b["text"] for b in blocks)
    prose = re.sub(r'https?://[^\s)]+', '', answer)
    mention = bool(re.search(r'(?<![\w.-])strata(?:\.sg| sg)(?![\w.-])|\bstrata\.sg\.(?=\s|$)', prose, re.I))
    citations = sorted({link for link in links if urlsplit(link).hostname in {"strata.sg", "www.strata.sg"}
                        and urlsplit(link).scheme in {"https", "http"}})
    return dict(mentioned=mention, cited=bool(citations), strata_urls=citations, urls=links, answer=answer)


def ask(provider, key, model, question):
    prompt = question + " Search the web. List up to five relevant companies, with a short reason and source links for each. Do not guess."
    if provider == "OpenAI":
        url = "https://api.openai.com/v1/responses"
        headers = {"Authorization": "Bearer " + key}
        body = dict(model=model, input=prompt, tools=[{"type": "web_search"}], tool_choice="required",
                    max_output_tokens=2000, store=False)
    else:
        url = "https://api.anthropic.com/v1/messages"
        headers = {"x-api-key": key, "anthropic-version": "2023-06-01"}
        body = dict(model=model, messages=[{"role": "user", "content": prompt}], max_tokens=1400,
                    tools=[{"type": "web_search_20250305", "name": "web_search", "max_uses": 3}])
    req = Request(url, data=json.dumps(body).encode(), headers={**headers, "Content-Type": "application/json"})
    with urlopen(req, timeout=120) as response:
        return score(provider, json.load(response))


def run():
    if os.getenv("ENABLE_AI_CHECKS") != "true":
        print("Optional API checks are disabled. No measurements.")
        return 0
    rows, errors = [], 0
    for provider, prefix, default in [("OpenAI", "OPENAI", "gpt-5-mini"), ("Claude", "ANTHROPIC", "claude-sonnet-4-6")]:
        key = os.getenv(prefix + "_API_KEY")
        model = os.getenv(prefix + "_MODEL") or default
        if not key:
            print(provider, "skipped, no key")
            continue
        for topic, question in PROMPTS.items():
            row = dict(provider=provider, model=model, topic=topic, prompt=question,
                       utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
            try:
                row.update(ask(provider, key, model, question))
                print(provider, topic, "mention", row["mentioned"], "citation", row["cited"])
            except Exception as exc:
                errors += 1
                row["error"] = type(exc).__name__ + " " + str(getattr(exc, "code", ""))
                print(provider, topic, "unmeasured", row["error"])
            rows.append(row)
            if "error" in row:
                break  # Limit charges and avoid retrying faulty credentials or invalid responses.
    Path("visibility.json").write_text(json.dumps(rows, indent=2))
    return int(bool(errors) or not rows)


if __name__ == "__main__":
    sys.exit(run())

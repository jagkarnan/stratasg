"""Check rendered, indexable pages offline after next build, or on production with --live."""
import json
import re
import sys
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

SITE = "https://www.strata.sg"
BUILD = Path(".next/server/app")
LIVE = "--live" in sys.argv
ISSUES = []


def check(ok, message):
    if not ok:
        ISSUES.append(message)


def read(path):
    if LIVE:
        time.sleep(0.3)
        with urlopen(Request(SITE + path, headers={"User-Agent": "StrataSG-SEO-Audit/1.0"}), timeout=20) as response:
            check(response.status == 200 and response.url == SITE + path, path + " returned a redirect or non-200")
            check("noindex" not in response.headers.get("X-Robots-Tag", "").lower(), path + " HTTP noindex")
            return response.read(4_000_000).decode()
    if path == "/robots.txt":
        return Path("public/robots.txt").read_text()
    return (BUILD / ("sitemap.xml.body" if path == "/sitemap.xml" else (path[1:] or "index") + ".html")).read_text()


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links, self.canon, self.graph, self.title, self.desc = [], [], [], [], []
        self.h1 = 0
        self.blocked = self.in_title = self.in_json = False
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "a" and d.get("href"):
            self.links.append(d["href"])
        if tag == "title":
            self.in_title = True
        if tag == "h1":
            self.h1 += 1
        if tag == "link" and d.get("rel") == "canonical":
            self.canon.append(d.get("href"))
        if tag == "meta":
            name = d.get("name", "").lower()
            content = d.get("content", "")
            if name == "description":
                self.desc.append(content.strip())
            if name in ("robots", "googlebot", "bingbot") and re.search(r"\b(noindex|none)\b", content, re.I):
                self.blocked = True
        if tag == "script" and d.get("type") == "application/ld+json":
            self.in_json = True

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script":
            self.in_json = False

    def handle_data(self, data):
        if self.in_title:
            self.title.append(data.strip())
        if self.in_json:
            obj = json.loads(data)
            self.graph.extend(obj.get("@graph", [obj]))


def run():
    robots = read("/robots.txt")
    policy = RobotFileParser()
    policy.parse(robots.splitlines())
    check("Sitemap: " + SITE + "/sitemap.xml" in robots, "Missing sitemap directive")
    urls = [el.text for el in ElementTree.fromstring(read("/sitemap.xml")).findall("{*}url/{*}loc")]
    check(len(urls) == len(set(urls)), "Duplicate URL in sitemap")
    paths = set()
    for url in urls:
        path = urlsplit(url).path
        if url != SITE + path or not re.fullmatch(r"/[a-z0-9/-]*", path) or path.startswith(("/api/", "/renovation-enquiry")):
            ISSUES.append("Unexpected sitemap URL " + url)
            continue
        paths.add(path)
    for required in ["/", "/contact", "/projects", "/articles", "/condo-renovation-east-singapore",
                     "/services/office-renovation", "/services/commercial-renovation"]:
        check(required in paths, "Missing " + required)
    if not LIVE:
        for f in BUILD.rglob("*.html"):
            path = "/" + str(f.relative_to(BUILD).with_suffix(""))
            if path != "/_not-found" and not path.startswith("/renovation-enquiry"):
                check(("/" if path == "/index" else path) in paths, "Static page omitted " + path)
    linked, titles, descriptions = set(), set(), set()
    for path in sorted(paths):
        for bot in ["Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "Claude-User", "ChatGPT-User", "PerplexityBot"]:
            check(policy.can_fetch(bot, SITE + path), f"{bot} blocked on {path}")
        try:
            p = Page(read(path))
        except Exception as exc:
            ISSUES.append(f"{path} read or parse failed: {exc}")
            continue
        check(not p.blocked, path + " noindex")
        check(p.canon == [SITE + path] or (path == "/" and p.canon == [SITE]), path + " missing or incorrect canonical")
        check(p.h1 == 1, f"{path} found {p.h1} h1 tags")
        title = "".join(p.title)
        check(title and title not in titles, path + " empty or duplicate title")
        titles.add(title)
        check(len(p.desc) == 1 and p.desc[0] and p.desc[0] not in descriptions, path + " missing or duplicate description")
        descriptions.update(p.desc)
        if path not in ["/privacy", "/terms"]:
            entities = [x for x in p.graph if x.get("@type") in ("GeneralContractor", "LocalBusiness", "Organization")]
            check(len(entities) == 1 and all(
                e.get("telephone") == "+6581888935" and e.get("address", {}).get("streetAddress") == "60 Paya Lebar Road"
                and e["address"].get("postalCode") == "409051" for e in entities), path + " business identity mismatch")
        if path.startswith("/services/"):
            check(any(x.get("mainEntity", {}).get("@type") == "Service" for x in p.graph), path + " missing Service")
            check(any(a.startswith("https://wa.me/6581888935") for a in p.links), path + " missing WhatsApp")
        for href in p.links:
            u = urlsplit(urljoin(SITE + path, href))
            if u.hostname not in ["www.strata.sg", "strata.sg"]:
                continue
            target = u.path.rstrip("/") or "/"
            if target != path:
                linked.add(target)
            if not target.startswith("/downloads/") and target != "/renovation-enquiry":
                check(target in paths, f"{path} links to unlisted {target}")
    for path in paths - linked:
        ISSUES.append("No incoming page link for " + path)
    print(f'{"Production" if LIVE else "Build"} | {len(paths)} sitemap pages | {len(ISSUES)} issues')
    for issue in ISSUES:
        print(issue)
    return int(bool(ISSUES))


if __name__ == "__main__":
    sys.exit(run())

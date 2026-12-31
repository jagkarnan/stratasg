"""Optional read-only report. Run only in private CI with a short-lived token."""
import datetime as dt
import json
import os
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen


def query(token, site, end, dimensions):
    body = dict(startDate=str(end - dt.timedelta(days=27)), endDate=str(end), dimensions=dimensions,
                type="web", dataState="final", rowLimit=1000,
                dimensionFilterGroups=[{"filters": [{"dimension": "country", "operator": "equals", "expression": "sgp"}]}])
    url = "https://www.googleapis.com/webmasters/v3/sites/" + quote(site, safe="") + "/searchAnalytics/query"
    request = Request(url, data=json.dumps(body).encode(),
                      headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    with urlopen(request, timeout=45) as response:
        return json.load(response).get("rows", [])


def run():
    token = os.environ["GSC_ACCESS_TOKEN"]
    site = os.getenv("GSC_PROPERTY") or "sc-domain:strata.sg"
    end = dt.datetime.now(dt.timezone.utc).date() - dt.timedelta(days=4)
    data = {}
    for label, last in [("current", end), ("previous", end - dt.timedelta(days=28))]:
        totals = query(token, site, last, [])
        data[label] = dict(end=str(last), start=str(last - dt.timedelta(days=27)), totals=totals)
        print(label, last, totals or "no data returned")
    candidates = query(token, site, end, ["page", "query"])
    data["opportunities"] = sorted(
        [r for r in candidates if r["impressions"] >= 20 and 4 <= r["position"] <= 20
         and "strata" not in r["keys"][1].lower()], key=lambda r: -r["impressions"])[:20]
    Path("search-console.json").write_text(json.dumps(data, indent=2))


if __name__ == "__main__":
    run()

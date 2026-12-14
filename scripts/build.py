#!/usr/bin/env python3
"""Static site generator for Korea Exhibition Guide (Edition 1).

Reads data/exhibitions.json and outputs:
- assets/data.js (browser-ready JSON bundle)
- index.html (main listing page)
- exhibitions/<slug>/index.html (individual SEO-ready detail pages)
"""

from __future__ import annotations

import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "exhibitions.json"
FONTS_LINK = (
    "https://fonts.googleapis.com/css2?"
    "family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,600;1,6..96,500;1,6..96,600;1,6..96,700&"
    "family=Inter:wght@400;500;600;700&"
    "family=Nanum+Brush+Script&"
    "family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap"
)
FAVICON = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E"
    "%3Crect width='32' height='32' fill='%23FBFAF6'/%3E"
    "%3Ccircle cx='16' cy='16' r='8' fill='%23DC2F30'/%3E%3C/svg%3E"
)


def render_header(root_prefix: str) -> str:
    return f"""  <header class="site-header">
    <div class="container header-inner">
      <a href="{root_prefix}index.html" class="brand-link">
        <span class="brand-dot" aria-hidden="true"></span>
        <span class="brand-name" data-i18n="siteName">Korea Exhibition Guide</span>
        <span class="brand-tag" data-i18n="brandTag">Curated for International Visitors</span>
      </a>
      <div class="lang-toggle" role="group" aria-label="Language switcher">
        <button type="button" class="lang-btn" id="btnLangKo" data-lang="ko" aria-pressed="false">한국어</button>
        <span class="lang-sep" aria-hidden="true">|</span>
        <button type="button" class="lang-btn" id="btnLangEn" data-lang="en" aria-pressed="true">English</button>
      </div>
    </div>
  </header>"""


def render_footer() -> str:
    return """  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong data-i18n="footerTitle">Korea Exhibition Guide</strong>
        <p class="footer-note" data-i18n="footerNote">
          Only fact-checked details are published. Any item not yet verified on an official page is explicitly marked “Not confirmed” rather than guessed.
        </p>
      </div>
      <div class="footer-right">
        <span data-i18n="verifiedLabel">Fact-checked 14 Dec 2026</span>
        <a class="footer-link" href="#top" data-i18n="backToTop">Back to top ↑</a>
      </div>
    </div>
  </footer>"""


def build_home_html(data: dict) -> str:
    exhibitions = data["exhibitions"]
    total = len(exhibitions)
    cnt_acc = sum(1 for e in exhibitions if e["institutionKey"] == "acc")
    cnt_gma_main = sum(1 for e in exhibitions if e["institutionKey"] == "gma-main")
    cnt_gma_hjw = sum(1 for e in exhibitions if e["institutionKey"] == "gma-hjw")

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Korea Exhibition Guide — Gwangju &amp; Korea Curated Art Exhibitions</title>
  <meta name="description" content="Fact-checked English &amp; Korean exhibition guide for international visitors in Korea, featuring Gwangju Museum of Art and ACC exhibitions." />
  <link rel="icon" type="image/svg+xml" href="{FAVICON}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="{FONTS_LINK}" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/style.css" />
</head>
<body data-page="home" data-root="./">
{render_header("./")}

  <main id="top">
    <section class="hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="eyebrow-blue" data-i18n="heroEyebrow">Korea Exhibition Guide · Edition 01 (Gwangju)</span>
          <span class="verified-pill">
            <span class="verified-dot" aria-hidden="true"></span>
            <span data-i18n="verifiedLabel">Fact-checked 14 Dec 2026</span>
          </span>
        </div>
        <h1 class="display-red display-red-hero" data-i18n="heroTitle">Korea Exhibition Guide</h1>
        <p class="hero-sub" data-i18n="heroSub">
          Fact-checked exhibitions across Korea, prioritized by new openings, Korean craft &amp; ink heritage, and major international showcases — with practical checks for international visitors.
        </p>
        <div class="hero-rule-bar">
          <div class="priority-legend" data-i18n="priorityLegend">
            Priority: ① Newly Opening · ② Korean Heritage &amp; Special · ③ Featured
          </div>
          <div data-i18n="heroCountTag">Gwangju Edition · {total} Exhibitions</div>
        </div>
      </div>
    </section>

    <section class="filter-section" aria-label="Institution filter">
      <div class="container">
        <div class="filter-bar">
          <div class="filter-group" role="group">
            <span class="filter-label" data-i18n="filterLabel">Venue</span>
            <button type="button" class="filter-btn" id="filterAll" data-filter="all" aria-pressed="true">
              <span data-i18n="filterAll">All</span>
              <span class="filter-count">{total}</span>
            </button>
            <button type="button" class="filter-btn" id="filterAcc" data-filter="acc" aria-pressed="false">
              <span data-i18n="filterAcc">ACC (Asian Culture Center)</span>
              <span class="filter-count">{cnt_acc}</span>
            </button>
            <button type="button" class="filter-btn" id="filterGmaMain" data-filter="gma-main" aria-pressed="false">
              <span data-i18n="filterGmaMain">GMA Main Building</span>
              <span class="filter-count">{cnt_gma_main}</span>
            </button>
            <button type="button" class="filter-btn" id="filterGmaHjw" data-filter="gma-hjw" aria-pressed="false">
              <span data-i18n="filterGmaHjw">Ha Jung-woong Museum</span>
              <span class="filter-count">{cnt_gma_hjw}</span>
            </button>
          </div>
          <div class="filter-status" id="filterStatus" aria-live="polite"></div>
        </div>
      </div>
    </section>

    <section class="cards-section" aria-label="Exhibition list">
      <div class="container">
        <div class="card-grid" id="exhibitionGrid"></div>
      </div>
    </section>

    <section class="partner-strip" aria-label="Partner feed note">
      <div class="container">
        <div class="partner-card">
          <div>
            <span class="eyebrow-blue" data-i18n="partnerEyebrow">Seoul Data Integration Ready</span>
            <h2 style="margin:0.45rem 0 0;font-size:1.05rem;font-weight:700;" data-i18n="partnerTitle">
              Connected with Seoul Pop Guide public JSON feeds
            </h2>
            <p data-i18n="partnerNote">
              Authorized to reference seoulpopguide.com (events.json / events_ko.json) for consistent formatting and upcoming Seoul related exhibition links. Official dates, fees, and links are always verified against primary museum sources.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>

{render_footer()}

  <script src="./assets/data.js"></script>
  <script src="./assets/app.js"></script>
</body>
</html>
"""


def build_detail_html(item: dict) -> str:
    slug = html.escape(item["slug"])
    title_en = item["officialTitleEn"] or item["titleKo"]
    title_escaped = html.escape(title_en)
    desc_escaped = html.escape(item["summaryEn"])

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title_escaped} — Korea Exhibition Guide</title>
  <meta name="description" content="{desc_escaped}" />
  <link rel="icon" type="image/svg+xml" href="{FAVICON}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="{FONTS_LINK}" rel="stylesheet" />
  <link rel="stylesheet" href="../../assets/style.css" />
</head>
<body data-page="detail" data-slug="{slug}" data-root="../../">
{render_header("../../")}

  <main id="top">
    <div id="detailRoot"></div>
  </main>

{render_footer()}

  <script src="../../assets/data.js"></script>
  <script src="../../assets/app.js"></script>
</body>
</html>
"""


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))

    # 1. Write assets/data.js so pages work offline & on GitHub Pages with zero CORS issues
    data_js = ROOT / "assets" / "data.js"
    data_js.write_text(
        "window.EXHIBITION_GUIDE_DATA = "
        + json.dumps(data, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    # 2. Write main index.html
    (ROOT / "index.html").write_text(build_home_html(data), encoding="utf-8")

    # 3. Write individual exhibition detail pages
    for item in data["exhibitions"]:
        out_dir = ROOT / "exhibitions" / item["slug"]
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "index.html").write_text(build_detail_html(item), encoding="utf-8")

    print(f"Built index.html + {len(data['exhibitions'])} detail pages successfully.")


if __name__ == "__main__":
    main()

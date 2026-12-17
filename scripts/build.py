#!/usr/bin/env python3
"""Static site generator for Korea Exhibition Guide (Edition 03 — Gwangju & Seoul).

Reads data/exhibitions.json and outputs:
- assets/data.js (browser-ready JSON bundle)
- assets/og/home.png and assets/og/<slug>.png (1200x630 typographic OG cards)
- index.html (main listing page with Region + Venue filters & OG/Twitter meta tags)
- exhibitions/<slug>/index.html (individual SEO & OG-ready detail pages)
"""

from __future__ import annotations

import html
import json
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "exhibitions.json"
OG_DIR = ROOT / "assets" / "og"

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

def _first_existing(candidates: list[str], fallback: str) -> str:
    for path in candidates:
        if Path(path).exists():
            return path
    return fallback


FONT_EN_ITALIC = _first_existing(
    ["/usr/share/fonts/truetype/freefont/FreeSerifBoldItalic.ttf"], "/usr/share/fonts/truetype/freefont/FreeSerifBoldItalic.ttf"
)
# Korean/Latin bold face: prefer Noto Sans CJK Bold, then any installed CJK sans so Korean titles never fall back to a bitmap font.
FONT_CJK_BOLD = _first_existing(
    [
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
        "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf",
        "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
    ],
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
)
FONT_SANS_BOLD = _first_existing(
    ["/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"], "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
)
FONT_SANS_REG = _first_existing(
    ["/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"], "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
)


DATE_RE = re.compile(r"(\d{4})\.(\d{2})\.(\d{2})")


def period_bounds(item: dict) -> tuple[str, str]:
    """Return (startDate, endDate) as ISO YYYY-MM-DD strings.

    Prefers explicit startDate/endDate fields; falls back to parsing the Korean or
    English period strings; unparseable bounds sort last.
    """
    start = item.get("startDate") or ""
    end = item.get("endDate") or ""
    if not (start and end):
        for key in ("periodKo", "periodEn"):
            found = DATE_RE.findall(item.get(key) or "")
            if len(found) >= 2:
                if not start:
                    start = "-".join(found[0])
                if not end:
                    end = "-".join(found[-1])
                break
    return start or "0000-01-01", end or "9999-12-31"


def period_sort_key(item: dict) -> tuple[str, str, str]:
    """Closing date first (soonest first), then opening date, then slug."""
    start, end = period_bounds(item)
    return (end, start, item.get("slug", ""))


def sort_exhibitions(exhibitions: list[dict]) -> list[dict]:
    """Order every exhibition by period (end_date asc, then start_date asc) and renumber rank 1..N."""
    ordered = sorted(exhibitions, key=period_sort_key)
    ranked: list[dict] = []
    for i, item in enumerate(ordered, 1):
        copy = dict(item)
        copy["rank"] = i
        ranked.append(copy)
    return ranked


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font, max_width: int, max_lines: int = 2) -> list[str]:
    words = text.split(" ")
    lines: list[str] = []
    current = ""
    for word in words:
        trial = (current + " " + word).strip()
        bbox = draw.textbbox((0, 0), trial, font=font)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    # Handle CJK strings with few/no spaces that overflow on a single line
    if any(draw.textbbox((0, 0), ln, font=font)[2] > max_width for ln in lines):
        chars = list(text)
        lines = []
        buf = ""
        for ch in chars:
            trial = buf + ch
            if draw.textbbox((0, 0), trial, font=font)[2] <= max_width or not buf:
                buf = trial
            else:
                lines.append(buf)
                buf = ch
        if buf:
            lines.append(buf)
    if len(lines) > max_lines:
        trimmed = lines[:max_lines]
        last = trimmed[-1]
        while len(last) > 4 and draw.textbbox((0, 0), last + "…", font=font)[2] > max_width:
            last = last[:-1].rstrip()
        trimmed[-1] = last.rstrip() + "…"
        return trimmed
    return lines


def generate_og_image(
    out_path: Path,
    kicker: str,
    title: str,
    subtitle: str,
    meta_line: str,
    badge_text: str,
    use_italic_serif: bool,
    verified_label: str,
) -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), "#FBFAF6")
    draw = ImageDraw.Draw(img)

    draw.rectangle([0, 0, w, 10], fill="#1A66FF")
    draw.rectangle([52, 48, w - 52, h - 48], outline="#D8D4CA", width=2)

    draw.ellipse([86, 84, 104, 102], fill="#DC2F30")
    font_brand = load_font(FONT_SANS_BOLD, 22)
    draw.text((118, 80), "KOREA EXHIBITION GUIDE", fill="#141414", font=font_brand)

    font_meta_sm = load_font(FONT_SANS_REG, 20)
    v_bbox = draw.textbbox((0, 0), verified_label, font=font_meta_sm)
    draw.text((w - 86 - (v_bbox[2] - v_bbox[0]), 82), verified_label, fill="#6B675F", font=font_meta_sm)

    draw.rectangle([86, 168, 128, 173], fill="#1A66FF")
    font_kicker = load_font(FONT_SANS_BOLD, 20)
    draw.text((142, 158), kicker.upper(), fill="#1A66FF", font=font_kicker)

    # Auto-fit main red title so the full title fits cleanly in <= 2 lines without truncation
    title_size = 66 if use_italic_serif else 56
    title_font = load_font(FONT_EN_ITALIC if use_italic_serif else FONT_CJK_BOLD, title_size)
    while title_size > 38:
        lines_test = wrap_text(draw, title, title_font, w - 172, max_lines=6)
        if len(lines_test) <= 2 and all(draw.textbbox((0, 0), ln, font=title_font)[2] <= w - 172 for ln in lines_test):
            break
        title_size -= 3
        title_font = load_font(FONT_EN_ITALIC if use_italic_serif else FONT_CJK_BOLD, title_size)
    title_lines = wrap_text(draw, title, title_font, w - 172, max_lines=2)

    y_cursor = 212
    line_step = int(title_size * 1.24)
    for line in title_lines:
        draw.text((86, y_cursor), line, fill="#DC2F30", font=title_font)
        y_cursor += line_step

    font_sub = load_font(FONT_SANS_REG if use_italic_serif else FONT_CJK_BOLD, 25)
    sub_lines = wrap_text(draw, subtitle, font_sub, w - 172, max_lines=2)
    y_cursor += 12
    for line in sub_lines:
        draw.text((86, y_cursor), line, fill="#424242", font=font_sub)
        y_cursor += 35

    draw.line([(86, h - 134), (w - 86, h - 134)], fill="#141414", width=2)

    font_badge = load_font(FONT_CJK_BOLD, 20)
    b_bbox = draw.textbbox((0, 0), badge_text, font=font_badge)
    bw = (b_bbox[2] - b_bbox[0]) + 34
    bh = 42
    is_free_badge = "free" in badge_text.lower()
    badge_bg = "#1A66FF" if is_free_badge else "#141414"
    draw.rectangle([86, h - 112, 86 + bw, h - 112 + bh], fill=badge_bg)
    by = h - 112 + (bh - (b_bbox[3] - b_bbox[1])) // 2 - b_bbox[1]
    draw.text((103, by), badge_text, fill="#FFFFFF", font=font_badge)

    meta_x = 86 + bw + 24
    meta_max_w = (w - 86) - meta_x
    meta_size = 21
    font_bottom = load_font(FONT_CJK_BOLD, meta_size)
    while meta_size > 15 and (draw.textbbox((0, 0), meta_line, font=font_bottom)[2] > meta_max_w):
        meta_size -= 1
        font_bottom = load_font(FONT_CJK_BOLD, meta_size)
    display_meta = meta_line
    while len(display_meta) > 10 and (draw.textbbox((0, 0), display_meta, font=font_bottom)[2] > meta_max_w):
        display_meta = display_meta[:-2].rstrip() + "…"
    m_bbox = draw.textbbox((0, 0), display_meta, font=font_bottom)
    meta_y = h - 112 + (bh - (m_bbox[3] - m_bbox[1])) // 2 - m_bbox[1]
    draw.text((meta_x, meta_y), display_meta, fill="#141414", font=font_bottom)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="PNG", optimize=True)


def render_og_tags(title: str, description: str, page_url: str, image_url: str) -> str:
    t = html.escape(title)
    d = html.escape(description)
    u = html.escape(page_url)
    img = html.escape(image_url)
    return f"""  <link rel="canonical" href="{u}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Korea Exhibition Guide" />
  <meta property="og:title" content="{t}" />
  <meta property="og:description" content="{d}" />
  <meta property="og:url" content="{u}" />
  <meta property="og:image" content="{img}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{t}" />
  <meta name="twitter:description" content="{d}" />
  <meta name="twitter:image" content="{img}" />"""


def render_header(root_prefix: str) -> str:
    return f"""  <header class="site-header">
    <div class="container header-inner">
      <a href="{root_prefix}index.html" class="brand-link">
        <span class="brand-dot" aria-hidden="true"></span>
        <span class="brand-name" data-i18n="siteName">Korea Exhibition Guide</span>
        <span class="brand-tag" data-i18n="brandTag">Edition 03 · Gwangju &amp; Seoul</span>
      </a>
      <div class="lang-toggle" role="group" aria-label="Language switcher">
        <button type="button" class="lang-btn" id="btnLangKo" data-lang="ko" aria-pressed="false">한국어</button>
        <span class="lang-sep" aria-hidden="true">|</span>
        <button type="button" class="lang-btn" id="btnLangEn" data-lang="en" aria-pressed="true">English</button>
      </div>
    </div>
  </header>"""


def render_footer(verified_en: str) -> str:
    return f"""  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong data-i18n="footerTitle">Korea Exhibition Guide — Edition 03 (Gwangju &amp; Seoul)</strong>
        <p class="footer-note" data-i18n="footerNote">
          Only fact-checked details are published. Any item not yet verified on an official page is explicitly marked “Not confirmed” rather than guessed.
        </p>
      </div>
      <div class="footer-right">
        <span data-i18n="verifiedLabel">{html.escape(verified_en)}</span>
        <a class="footer-link" href="#top" data-i18n="backToTop">Back to top ↑</a>
      </div>
    </div>
  </footer>"""


def build_home_html(data: dict) -> str:
    site = data["site"]
    base_url = site["baseUrl"].rstrip("/")
    verified_en = site["verifiedLabelEn"]
    exhibitions = data["exhibitions"]
    total = len(exhibitions)
    cnt_gw = sum(1 for e in exhibitions if e["regionKey"] == "gwangju")
    cnt_se = sum(1 for e in exhibitions if e["regionKey"] == "seoul")

    cnt_acc = sum(1 for e in exhibitions if e["institutionKey"] == "acc")
    cnt_gma_main = sum(1 for e in exhibitions if e["institutionKey"] == "gma-main")
    cnt_gma_hjw = sum(1 for e in exhibitions if e["institutionKey"] == "gma-hjw")
    cnt_sac = sum(1 for e in exhibitions if e["institutionKey"] == "sac-hangaram")
    cnt_gmpk = sum(1 for e in exhibitions if e["institutionKey"] == "gmpk")
    cnt_sema = sum(1 for e in exhibitions if e["institutionKey"] == "sema-seosomun")
    cnt_sac_design = sum(1 for e in exhibitions if e["institutionKey"] == "sac-design")
    cnt_mmca = sum(1 for e in exhibitions if e["institutionKey"] == "mmca-deoksugung")

    page_title = "Korea Exhibition Guide — Edition 03 · Gwangju & Seoul"
    page_desc = (
        f"Fact-checked English & Korean exhibition guide for international visitors in Korea, "
        f"featuring {total} exhibitions across Gwangju ({cnt_gw}) and Seoul ({cnt_se})."
    )
    og_block = render_og_tags(
        title=page_title,
        description=page_desc,
        page_url=f"{base_url}/",
        image_url=f"{base_url}/assets/og/home.png",
    )

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{html.escape(page_title)}</title>
  <meta name="description" content="{html.escape(page_desc)}" />
{og_block}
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
          <span class="eyebrow-blue" data-i18n="heroEyebrow">Korea Exhibition Guide · Edition 03 (Gwangju &amp; Seoul)</span>
          <span class="verified-pill">
            <span class="verified-dot" aria-hidden="true"></span>
            <span data-i18n="verifiedLabel">{html.escape(verified_en)}</span>
          </span>
        </div>
        <h1 class="display-red display-red-hero" data-i18n="heroTitle">Korea Exhibition Guide</h1>
        <p class="hero-sub" data-i18n="heroSub">
          Fact-checked exhibitions in Gwangju and Seoul — listed by closing date, soonest first — with practical ticketing, card, and phone-verification checks for international visitors.
        </p>
        <div class="hero-rule-bar">
          <div class="priority-legend" data-i18n="priorityLegend">
            Sorted by closing date (soonest first)
          </div>
          <div data-i18n="heroCountTag">Gwangju &amp; Seoul · {total} Exhibitions (Gwangju {cnt_gw} · Seoul {cnt_se})</div>
        </div>
      </div>
    </section>

    <section class="filter-section" aria-label="Region and venue filters">
      <div class="container">
        <div class="filter-bar">
          <div class="filter-row">
            <div class="filter-group" role="group" aria-label="Region filter">
              <span class="filter-label" data-i18n="regionFilterLabel">Region</span>
              <button type="button" class="filter-btn region-btn" id="regionAll" data-region-filter="all" aria-pressed="true">
                <span data-i18n="regionAll">All</span>
                <span class="filter-count">{total}</span>
              </button>
              <button type="button" class="filter-btn region-btn" id="regionGwangju" data-region-filter="gwangju" aria-pressed="false">
                <span data-i18n="regionGwangju">Gwangju</span>
                <span class="filter-count">{cnt_gw}</span>
              </button>
              <button type="button" class="filter-btn region-btn" id="regionSeoul" data-region-filter="seoul" aria-pressed="false">
                <span data-i18n="regionSeoul">Seoul</span>
                <span class="filter-count">{cnt_se}</span>
              </button>
            </div>
            <div class="filter-status" id="filterStatus" aria-live="polite"></div>
          </div>

          <div class="filter-row">
            <div class="filter-group" role="group" aria-label="Institution filter">
              <span class="filter-label" data-i18n="filterLabel">Venue</span>
              <button type="button" class="filter-btn inst-btn" id="filterAll" data-filter="all" data-region="all" aria-pressed="true">
                <span data-i18n="filterAll">All</span>
                <span class="filter-count" id="countVenueAll">{total}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterAcc" data-filter="acc" data-region="gwangju" aria-pressed="false">
                <span data-i18n="filterAcc">ACC (Asian Culture Center)</span>
                <span class="filter-count">{cnt_acc}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterGmaMain" data-filter="gma-main" data-region="gwangju" aria-pressed="false">
                <span data-i18n="filterGmaMain">GMA Main Building</span>
                <span class="filter-count">{cnt_gma_main}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterGmaHjw" data-filter="gma-hjw" data-region="gwangju" aria-pressed="false">
                <span data-i18n="filterGmaHjw">Ha Jung-woong Museum</span>
                <span class="filter-count">{cnt_gma_hjw}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterSacHangaram" data-filter="sac-hangaram" data-region="seoul" aria-pressed="false">
                <span data-i18n="filterSacHangaram">Seoul Arts Center · Hangaram Art Museum</span>
                <span class="filter-count">{cnt_sac}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterSacDesign" data-filter="sac-design" data-region="seoul" aria-pressed="false">
                <span data-i18n="filterSacDesign">Seoul Arts Center · Hangaram Design Museum</span>
                <span class="filter-count">{cnt_sac_design}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterGmpk" data-filter="gmpk" data-region="seoul" aria-pressed="false">
                <span data-i18n="filterGmpk">National Palace Museum of Korea</span>
                <span class="filter-count">{cnt_gmpk}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterMmcaDeok" data-filter="mmca-deoksugung" data-region="seoul" aria-pressed="false">
                <span data-i18n="filterMmcaDeok">MMCA Deoksugung</span>
                <span class="filter-count">{cnt_mmca}</span>
              </button>
              <button type="button" class="filter-btn inst-btn" id="filterSemaSeosomun" data-filter="sema-seosomun" data-region="seoul" aria-pressed="false">
                <span data-i18n="filterSemaSeosomun">Seoul Museum of Art · Seosomun</span>
                <span class="filter-count">{cnt_sema}</span>
              </button>
            </div>
          </div>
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
              Authorized to reference seoulpopguide.com (events.json / events_ko.json) for consistent formatting and Seoul exhibition linking. Official dates, fees, and links are always verified against primary museum sources.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>

{render_footer(verified_en)}

  <script src="./assets/data.js"></script>
  <script src="./assets/app.js"></script>
</body>
</html>
"""


def build_detail_html(site: dict, item: dict) -> str:
    base_url = site["baseUrl"].rstrip("/")
    verified_en = site["verifiedLabelEn"]
    slug = item["slug"]
    title_display = item["officialTitleEn"] or item["titleKo"]
    page_title = f"{title_display} — Korea Exhibition Guide"
    page_desc = f"{item['periodEn']} · {item['venueEn']}. {item['summaryEn']}"
    og_image_url = item.get("posterImageUrl") or f"{base_url}/assets/og/{slug}.png"
    og_block = render_og_tags(
        title=page_title,
        description=page_desc,
        page_url=f"{base_url}/exhibitions/{slug}/",
        image_url=og_image_url,
    )

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{html.escape(page_title)}</title>
  <meta name="description" content="{html.escape(page_desc)}" />
{og_block}
  <link rel="icon" type="image/svg+xml" href="{FAVICON}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="{FONTS_LINK}" rel="stylesheet" />
  <link rel="stylesheet" href="../../assets/style.css" />
</head>
<body data-page="detail" data-slug="{html.escape(slug)}" data-root="../../">
{render_header("../../")}

  <main id="top">
    <div id="detailRoot"></div>
  </main>

{render_footer(verified_en)}

  <script src="../../assets/data.js"></script>
  <script src="../../assets/app.js"></script>
</body>
</html>
"""


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    site = data["site"]
    verified_en = site["verifiedLabelEn"]
    # Always present the list by exhibition period: closing date ascending, then opening date ascending.
    exhibitions = sort_exhibitions(data["exhibitions"])
    data = dict(data, exhibitions=exhibitions)
    total = len(exhibitions)
    cnt_gw = sum(1 for e in exhibitions if e["regionKey"] == "gwangju")
    cnt_se = sum(1 for e in exhibitions if e["regionKey"] == "seoul")

    # 1. Generate 1200x630 typographic OG PNG share cards
    generate_og_image(
        out_path=OG_DIR / "home.png",
        kicker=f"Edition 03 · Gwangju ({cnt_gw}) & Seoul ({cnt_se})",
        title="Korea Exhibition Guide",
        subtitle="Fact-checked exhibitions across Gwangju and Seoul with practical card, ticketing, and transit checks for international visitors.",
        meta_line=f"{total} Curated Exhibitions · EN / KO Bilingual",
        badge_text="Edition 03 · Free & Special",
        use_italic_serif=True,
        verified_label=verified_en,
    )
    for item in exhibitions:
        has_en = bool(item["officialTitleEn"])
        generate_og_image(
            out_path=OG_DIR / f"{item['slug']}.png",
            kicker=item["categoryEn"],
            title=item["officialTitleEn"] or item["titleKo"],
            subtitle=item["displaySubtitleEn"],
            meta_line=f"{item['periodEn']}  ·  {item['venueEn']}",
            badge_text=item["feeBadgeEn"],
            use_italic_serif=has_en,
            verified_label=verified_en,
        )

    # 2. Write assets/data.js
    data_js = ROOT / "assets" / "data.js"
    data_js.write_text(
        "window.EXHIBITION_GUIDE_DATA = "
        + json.dumps(data, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    # 3. Write main index.html
    (ROOT / "index.html").write_text(build_home_html(data), encoding="utf-8")

    # 4. Write individual exhibition detail pages
    for item in exhibitions:
        out_dir = ROOT / "exhibitions" / item["slug"]
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "index.html").write_text(build_detail_html(site, item), encoding="utf-8")

    print(f"Built index.html + {total} detail pages + {total + 1} OG images.")


if __name__ == "__main__":
    main()

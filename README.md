# Korea Exhibition Guide (EN/KO)

Fact-checked English & Korean guide to art exhibitions in Korea, curated for international visitors.
First edition (Edition 01) covers six exhibitions in Gwangju: four at the Gwangju Museum of Art and two at the Asia Culture Center (ACC).

- Live site: https://littlerei2092.github.io/
- Language: English / 한국어 toggle in the header
- Built by the editorial agents of this project (Antigravity "짱똘이" for page production, "똘똘이" for exhibition research, fact-checked before publishing)

## Structure

```
index.html                     main guide (priority order, institution filter, EN/KO toggle)
exhibitions/<slug>/index.html  one page per exhibition (unique URL, related-exhibition cards)
data/exhibitions.json          master data for all exhibitions
assets/data.js                 data bundle used by the static pages
assets/style.css               design system (paper white, #DC2F30, #1A66FF, Bodoni Moda, Nanum Brush Script)
assets/app.js                  EN/KO toggle, filters, visitor checks, related cards
scripts/build.py               regenerates every page from data/exhibitions.json
```

## Updating

1. Add or edit an exhibition in `data/exhibitions.json`.
2. Run `python3 scripts/build.py` to regenerate the pages.
3. Commit and push to `main` — GitHub Pages publishes automatically.

Values that could not be confirmed are marked `확인 안 됨 / Not confirmed` on purpose; they are not invented.

## Credit

Exhibition facts (dates, venues, hours, admission) follow each institution's official announcements and are re-checked before each update.

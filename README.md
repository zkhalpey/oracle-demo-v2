# ORacle Demo v2 — Surgical Video Intelligence

**Status:** Standalone experimental fork of `zkhalpey.github.io/oracle-demo`. Does not touch v1.

Khalpey AI Lab × CTSNet partnership demo. AI-powered search and Shumway AI tutor over 8 Gaudiani Mitral Valve Atlas videos.

## What v2 adds over v1

| Feature | v1 | v2 |
|---|---|---|
| Search | Substring match | Weighted semantic scoring (title × tags × transcript × chapters × anatomy × technique) with match scores shown |
| Filters | None | Sidebar facets: difficulty, anatomy, technique, surgeon |
| Video player | Static card | Modal with **clickable chapter timestamps** (Setup → Exposure → Repair → Test → Close) |
| Shumway AI | Hallucinated | Rule + KB engine — every answer **cites video + timestamp**, copyable Vancouver citation |
| Learning Path | None | Intro → Intermediate → Advanced → Expert progression view |
| Compare | None | Pick 2 videos, side-by-side dual playback + chapter comparison |
| Stack | Next.js bundle | Single-page static HTML/JS — instant deploy, easy live edits |

## Run locally

```bash
cd ~/oracle-demo-v2
python3 -m http.server 8088
# open http://localhost:8088
```

## Deploy

Separate GitHub Pages branch (will not collide with v1):

```bash
cd ~/oracle-demo-v2
git add -A && git commit -m "v2 initial"
git remote add origin git@github.com:zkhalpey/oracle-demo-v2.git
git push -u origin main
# enable Pages: Settings → Pages → main / root
# live at: https://zkhalpey.github.io/oracle-demo-v2/
```

## File map

- `index.html` — layout, header, tabs, modal scaffold
- `data.js` — 8 videos × 7-9 chapters each + Shumway KB (12 entries with citations)
- `app.js` — semantic scoring, facets, modal, Shumway AI matcher, compare mode
- `README.md` — this file

## Demo script for today

1. **Open with v1** to show baseline.
2. **Switch to v2.** Type `neochord` — show match scores + facet sidebar.
3. **Click a card** — show chapter timestamps. Click `13:50 — Neochord sizing`. Live jump.
4. **Switch to Shumway tab.** Ask: *"How do I size a neochord for P2 prolapse?"* — answer cites video + timestamp, link is live, copy-Vancouver works.
5. **Switch to Learning Path.** Show structured Intro → Expert progression.
6. **Compare mode.** Tick P2 Neochord + Bileaflet. Click "Compare side-by-side."
7. **Close on partnership ask:** v2 proves the model with 8 videos. 50-video pilot with CTSNet unlocks the full Atlas.

## Known gaps (Kanban board: `ctsnet`)

- Transcripts are derived/representative, not the real Gaudiani audio (need CTSNet feed)
- Video playback is placeholder (need CDN access)
- Shumway KB has 12 entries — needs expansion as more videos come online

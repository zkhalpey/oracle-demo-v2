# ORacle Demo v2 — Surgical Video Intelligence

**Status:** Standalone experimental public demo. Non-PHI.

**Live:** https://zkhalpey.github.io/oracle-demo-v2/

Khalpey AI Lab demo for AI-powered search and a citation-grounded tutor over public CTSNet atlas video metadata.

## Non-PHI boundary
Uses **public educational video metadata/transcripts only**. No operative logs, no patient data, no unpublished patent text. Do not add PHI.

## What v2 adds over v1
| Feature | v1 | v2 |
|---|---|---|
| Search | Substring match | Weighted semantic scoring with match scores |
| Filters | None | Difficulty, anatomy, technique, surgeon facets |
| Video player | Static card | Modal with clickable chapter timestamps |
| Shumway AI | Weak | Rule + KB engine with video + timestamp citations |
| Learning path | None | Intro → Expert progression |
| Compare | None | Side-by-side dual playback |
| Stack | Next.js bundle | Static HTML/JS for instant Pages deploy |

## Run locally / Codespaces
```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Cite
See [CITATION.cff](CITATION.cff). Prefer a Zenodo DOI after the GitHub-Zenodo link is enabled.

```bibtex
@software{khalpey_oracle_demo_v2,
  author = {Khalpey, Zain},
  title  = {ORacle Demo v2},
  url    = {https://github.com/zkhalpey/oracle-demo-v2},
  version = {0.1.0},
  year   = {2026}
}
```

## License
MIT — see [LICENSE](LICENSE).

## Maintainers
Zain Khalpey, MD, PhD, FACS · zain@khalpey.ai

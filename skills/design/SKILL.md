---
name: design
description: "Guides pixel-accurate UI and frontend work, design-system and token reuse, Figma specs, CSS and Tailwind layout, dark mode, responsive reflow, anti-AI-slop craft, WCAG 2.2 AA accessibility, and 2x zoomed visual verification. Use when building, styling, or reviewing UI, HTML/CSS, components, or screenshots."
---

# Design

Resolve every `references/` and `scripts/` path from the directory containing this `SKILL.md` (not the repo cwd), and open every matching reference below in parallel with the dedicated file-read tool (never shell `cat` or `type`) before editing or running commands.

## Read before acting

Pair `references/source-of-truth-and-figma.md` with `references/visual-verification.md` and `references/accessibility-and-craft.md` on every UI change.

| Task involves | Read |
| --- | --- |
| Figma Dev Mode/MCP, sibling audits, DTCG `2025.10`, reuse audits | [references/source-of-truth-and-figma.md](references/source-of-truth-and-figma.md) |
| Spacing scales, grids, optical alignment, modern CSS, CLS | [references/grid-layout-and-css.md](references/grid-layout-and-css.md) |
| 2x zoomed crops, Playwright/pixelmatch/odiff, overlays, edge states | [references/visual-verification.md](references/visual-verification.md) |
| WCAG 2.2 AA/AAA table, web UI craft, anti-AI-slop | [references/accessibility-and-craft.md](references/accessibility-and-craft.md) |
| Apple HIG, Liquid Glass, SF Symbols, Android M3, Fluent 2 | [references/platform-guidelines.md](references/platform-guidelines.md) |

## Baseline

- Inspect linked Figma specs, the design system, and the nearest shipped sibling page before writing markup or styles.
- Reuse existing primitives and tokens verbatim, scan the diff for stray literals, and keep final user replies concise without dumping CSS class or element lists.
- Run a live web search and open the primary specification, MDN, or platform HIG page to verify current CSS, HTML, ARIA, or UI pattern standards before building UI, and inspect rendered 2x screenshots (including zoomed seam crops) across desktop and mobile.
- Meet WCAG 2.2 AA as a hard floor for contrast, target size, unobstructed focus, 320 px reflow, and reduced motion.

## Related skills

Use `web` for HTTP caching, CSP, SEO, and fonts, and `debug` for browser console or network failures.

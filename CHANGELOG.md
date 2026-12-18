# Changelog

## 0.1.2 — 2026-12-18

- Declare `engines.dsh` as `>=0.2.2-0 <0.4.0-0`, so the plugin states the DSH versions it
  supports and covers DSH 0.3.0-rc.4. No runtime code changed.

## 0.1.1 — 2026-12-01

- The Chinese README is now `README.md`, so GitHub and npm show it first; the English
  text moved to `README.en.md`.

## 0.1.0 — 2026-11-28

- Ink the Chat view's process labels by type: thinking, context injection, tool calls,
  commands, turn summary, failures and other process rows.
- Separate tool-call sub-families (read / edit-write / shell / search) from the host's
  `data-variant` classification, with a fallback tool colour.
- Settings page with eleven swatches, hex inputs, enable switch, presets and reset.
- Palette persisted as `palette.json` through one authenticated host route, with a
  browser cache fallback.
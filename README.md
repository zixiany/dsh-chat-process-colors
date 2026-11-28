# dsh-chat-process-colors

[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue.svg)](LICENSE)

A DeepSeek Harness (DSH) plugin that inks the **Chat** view's process labels per type:
thinking, injected context, tool calls, commands, the turn summary and failures each
get their own light colour, while every background, path, result and body stays
neutral. The Trajectory view is untouched.

[中文说明](README.zh.md)

## Features

- **Type-level ink.** Seven process families, each with one screen colour.
- **Tool-call sub-families.** Read, edit/write, shell and search are separated using the
  `data-variant` the host already writes on every tool row — no tool-name collection
  and no DOM writing.
- **Label only.** Only the leading icon and the label word change colour; summaries,
  file paths, results and code keep their own tones.
- **Theme-safe.** The final ink is `color-mix(in srgb, <your colour> 72%,
  var(--dsw-alias-label-secondary))`, so light themes darken it and dark themes lighten
  it automatically.
- **Editable in Settings.** Settings → *Chat process colours*: eleven swatches with hex
  inputs, an enable switch, three presets and a reset. Changes apply immediately.
- **Durable palette.** Stored as `palette.json` inside this package (override with the
  row's `storePath` config) with a browser cache as the offline fallback.

## Install

In DeepSeek Harness, open **Plugins → Add plugin** and enter one of:

- **The package name** — `dsh-chat-process-colors`, or
  `dsh-chat-process-colors@0.1.0` to pin a version. This resolves from the npm registry
  the profile is configured to use.
- **The repository** — `github:zixiany/dsh-chat-process-colors`, or the URL
  `https://github.com/zixiany/dsh-chat-process-colors`. pnpm clones it, so `git` must be
  installed and GitHub reachable; a public repository needs no account.
- **A local directory** — clone or copy this directory to disk, then choose it in the
  same dialog, or call the `install_bundle` tool with its absolute path.

Reload the page once if the labels do not change immediately. No build step and no npm
dependencies.

## Colour model

| Type | Anchor in the Chat flow | Default |
| --- | --- | --- |
| Thinking | `assistant-step` → `[data-variant="think"]` | `#7c5cc4` |
| Context injection | `context` | `#2f8a6a` |
| Tool call (fallback) | `tool-call` | `#b07a24` |
| Command | `command`, `command-input` | `#4f6a8f` |
| Turn summary | `turn-process` (`button[data-turn-process]`) | `#8a7458` |
| Failure / warning | `turn-error`, `turn-max-tokens`, `model-retry` | `#c2504a` |
| Other process | compaction, system prompt, workflow, question reply, unknown | `#6b7280` |
| Tool: read | `tool-call` → `[data-variant="read"]` | `#3d7fa6` |
| Tool: edit / write | `tool-call` → `[data-variant="write"]` / `"edit"` | `#b5563f` |
| Tool: shell | `tool-call` → `[data-variant="bash"]` | `#5a6b7d` |
| Tool: search | `tool-call` → `[data-variant="search"]` | `#2f7f8f` |

## How it works

- Every Chat row wrapper carries `data-chat-flow-kind` and every process label is a
  shared disclosure header marked with `data-disclosure-row`; the label text is the
  header's `:nth-child(2) > :first-child > :first-child`.
- The client half injects one package-owned stylesheet with those selectors and
  regenerates it whenever the palette changes. Nothing outside the stylesheet is
  modified.
- The host half serves one exact Fetch route, `/api/chat-process-colors/palette`, on the
  authenticated channel and rewrites `palette.json` as a whole file. Slot names are
  validated by shape, so a newer client can add families without a host update.

## Data and privacy

- The palette is presentation-only: never logged into a session, never sent to a model
  provider. No network requests, no telemetry.
- The host writes exactly one JSON file and never deletes anything else.

## Limitations

- The stylesheet depends on two host attributes (`data-chat-flow-kind`,
  `data-disclosure-row`) and the recorder's `data-variant`; a DSH release that renames
  them makes the tinting silently stop instead of breaking the view.
- Tool sub-families stop at what the host classifies; a specific tool inside a family
  keeps the family colour.
- Failure rows fall back to colouring the row text, because they do not share the
  disclosure header.
- Chat only. Chat transcript labels, the Trajectory ledger and the composer are three
  separate surfaces.

## Development

```
package.json        bundle manifest (dsh.bundle.patch + dsh.client)
cordis.patch.yml    the row this bundle inserts
index.js            host half: the palette route
client.js           client half: stylesheet generation, palette store, settings page
locale/*.json       Plugin Manager display metadata
docs/DETAIL.md      longer notes (Chinese)
```

No build step and no npm dependencies; `client.js` is plain JavaScript handed to the
DSH module loader.

## License

GPL-3.0-or-later. Copyright (C) 2026 zixiany. See [LICENSE](LICENSE).
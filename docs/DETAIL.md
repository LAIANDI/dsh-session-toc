# Session TOC · implementation notes

Session TOC places an index of the **current conversation** in the DSH **right sidebar**. It is a searchable, sortable navigation card, not a second chat pane, and it does not copy session storage.

## Interface

- Each card shows a turn number, the user's prompt preview, and the final response preview. Both previews come from the host's `turnOutline` projection and inherit its current bounds (50 / 120 characters).
- Newest-first is the default; a toolbar button switches to oldest-first.
- Search matches prompts, responses, turn numbers, `#turn`, and positions in the list. An empty result offers a clear-filters action.
- The page registers through DSH's right-sidebar extension point and is also available from the right-sidebar guide as **Session TOC**.
- Cards update with the host projection. Selecting one marks it as current, scrolls the transcript to it, briefly outlines the located row, and reports success or failure in the footer.
- While the sidebar is open, an 850 ms DOM sync keeps the selected card aligned with the turn visible in the main transcript. The timer and any pending highlight timers are cleared when the pane unmounts.
- Search is case-insensitive and local to the projection previews; it does not read full message bodies or a session database. The visible list uses newest-first order by default and can be reversed independently of the transcript.
- The UI text follows DSH's Chinese/English locale. Other configured locales currently receive the English dictionary.

## Going to a turn

1. Locate the foreground transcript `[data-chat-flow]`, excluding the right panel and nested flows, and its `[data-conversation-scroll]` scrollport.
2. Find the user prompt row marked `[data-chat-turn="N"]`.
3. If that row is not mounted, ask DSH's session binding to page it in with `binding.session.loadThrough(entry.seq)`, polling for the row for up to eight rounds. The directory is built from the full host projection, not just messages currently mounted in the browser.
4. DSH can have a native smooth tail-follow scroll in flight. Before measuring/landing, the plugin dispatches a synthetic `WheelEvent` **reader-intent signal** to the scroll container so DSH's built-in scroll controller interrupts that animation. It does not generate physical wheel input or click product controls. The plugin then assigns the desired `scrollTop`, checks that the prompt row landed near the top of the viewport, and retries if needed.
5. Navigation scrolls only the shared transcript. The directory's own auto-reveal modifies only its list's `scrollTop`. After landing, no forced auto-follow is assumed; subsequent scrolling is handled by DSH.

## Scope and compatibility

- Navigation relies on desktop DSH's DOM hooks (`data-chat-turn`, `data-chat-flow`, `data-conversation-scroll`, and others) and `ctx.sessions.binding()`. It is built against DSH Desktop 2.0.29-next; a DSH upgrade that changes these internals can require updating the locator.
- The bundle uses DSH's right-sidebar, slot, and locale extension APIs. Its CommonJS-style browser exports expose `apply` / `inject`; the package's `dsh.client` manifest lets the host serve it as a web client module.
- No network requests, file writes, cookies, browser storage, session database access, telemetry, build step, or third-party runtime dependencies.
- Whether an older turn can be paged in depends on the host session still having earlier pages. A missing/rejected target is reported as a failure; the plugin never fakes a successful landing.
- Release builds are published as `@laiandi/dsh-session-toc` via GitHub Releases (and npm when available). Developers can link this checkout into a DSH profile for local work; use DSH's plugin manager or package commands to remove that dependency and bundle when uninstalling. See [README](../README.md) for installation, the feature overview, and test commands.

## Files

- `client.js`: browser-side UI, filtering/sorting, live outline tracking, and transcript navigation.
- `index.js`: minimal host entry that lets DSH load the bundle.
- `cordis.patch.yml`: declares the bundle insertion for `@laiandi/dsh-session-toc`.
- `locale/*.json`, `docs/*`, `icon.svg`, `assets/*`: plugin metadata, documentation, icons, and original illustrative artwork.
- `tests/smoke.cjs`: offline check of the module factory, right-sidebar type registration, slot body, and locale binding.

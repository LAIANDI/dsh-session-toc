# Changelog

## 0.2.0 — 2026-12-30

- Refreshed the right-sidebar outline with softly tinted cards, accent rails for the current turn, and plain numeric badges without a visible `#` prefix.
- Tightened row density to keep more turns visible, added the count indicator and sort chip, and gave the footer hint its own quiet surface.
- Improved small-text contrast, selected-badge contrast, and screen-reader row labels, which now include the prompt preview. Search still accepts `#12` as well as `12`.
- Refreshed the original illustrative artwork and extended the offline smoke test to cover rendered turn badges and row labels.
- Folded prompt-less follow-ups beneath the preceding prompt as compact subdirectories. They start collapsed, show their count at the bottom right of the parent card, and expand or collapse from that control without changing the parent's jump action.
- Only top-level prompts are numbered. Follow-up children drop the turn badge under their parent's indentation and use preview-based accessible labels without announcing a turn number. They keep their answer previews, pending state, and navigation. Newest/oldest ordering applies within an expanded group; a child-only search match reveals its parent as dimmed context, and clearing search restores manual expansion.
- Extended the offline smoke test with stateful interaction checks for folding, two-level ordering, search context and count, and expansion persistence.
- Folding or unfolding a follow-up group now keeps the sidebar where you left it. Manual fold state no longer triggers active-card auto-scrolling; the smoke test guards the scroll dependencies as well as the rendered hierarchy.
- Removed the redundant `后续记录` / `Follow-up` caption from expanded child cards. They now show only the answer preview (or pending state), gaining vertical room in the narrow sidebar; fold controls and screen-reader labels keep their descriptive wording.

## 0.1.0 — 2026-12-28

- First public release.
- Native DSH right-sidebar tab and guide entry for the current conversation.
- Full-session `turnOutline` projection with newest-first default and oldest-first toggle.
- Live search across questions, answers, turn numbers, and `#turn` notation.
- Click-to-jump navigation with on-demand history loading, scroll verification, and row highlighting.
- Chinese and English interface strings, following the DSH locale.
- No runtime dependencies, network requests, or browser-storage writes.

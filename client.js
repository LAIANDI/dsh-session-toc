window.__ModuleLoader__.load({
  id: '@laiandi/dsh-session-toc',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dshSessionToc'
    const TAB_ID = '@laiandi/dsh-session-toc/outline'
    const HIT = 'dstoc-transcript-hit'

    const zh = {
      title: '会话目录',
      description: '按轮次速览会话，支持搜索、排序与定位',
      searchPlaceholder: '搜索问题、回答或轮次…',
      searchLabel: '筛选会话目录',
      clearSearch: '清除搜索',
      newest: '最新优先',
      oldest: '最早优先',
      sortLabel: '切换轮次顺序',
      countAll: '共 {count} 轮',
      countMatch: '匹配 {shown} / {total} 轮',
      loading: '正在读取会话目录…',
      empty: '还没有可浏览的轮次',
      noResult: '没有找到匹配的轮次',
      clearFilters: '清除筛选',
      untitled: '（无文字内容）',
      pendingAnswer: '尚未生成最终回答',
      jumpHint: '点击任意条目，跳转到对话中的原始位置',
      locatedPrefix: '已定位到第 ',
      locatedSuffix: ' 轮',
      locatedOne: '已定位到原文',
      failed: '未能定位。请稍后重试，或先在对话中打开对应轮次。',
      rowLabel: '第 {turn} 轮，跳到原文：{prompt}',
      followUpRowLabel: '跳到后续记录：{preview}',
      expandGroup: '展开 {count} 条后续记录',
      collapseGroup: '收起 {count} 条后续记录',
      followUpsLabel: '第 {turn} 轮之后的后续记录',
    }
    const en = {
      title: 'Session TOC',
      description: 'Every turn at a glance. Search, sort, or jump.',
      searchPlaceholder: 'Search questions, answers, or turns…',
      searchLabel: 'Filter session table of contents',
      clearSearch: 'Clear search',
      newest: 'Newest first',
      oldest: 'Oldest first',
      sortLabel: 'Toggle turn order',
      countAll: '{count} turns',
      countMatch: '{shown} of {total} turns',
      loading: 'Reading the session outline…',
      empty: 'No turns to browse yet',
      noResult: 'No matching turns',
      clearFilters: 'Clear filters',
      untitled: '(No text)',
      pendingAnswer: 'No final answer yet',
      jumpHint: 'Select an entry to jump to its original place in the conversation',
      locatedPrefix: 'Located turn ',
      locatedSuffix: '',
      locatedOne: 'Original text located',
      failed: 'Could not locate that turn. Try again, or open it in the conversation first.',
      rowLabel: 'Turn {turn}, jump to original text: {prompt}',
      followUpRowLabel: 'Jump to follow-up: {preview}',
      expandGroup: 'Show {count} follow-ups',
      collapseGroup: 'Hide {count} follow-ups',
      followUpsLabel: 'Follow-ups after turn {turn}',
    }
    const dictionaries = { zh, en, ja: en, es: en, fr: en, de: en, ru: en, pt: en }

    const css = `
.dstoc {
  --dstoc-ink: var(--dsw-alias-label-primary, currentColor);
  --dstoc-soft: var(--dsw-alias-label-secondary, var(--dsw-alias-label-tertiary, #777));
  --dstoc-quiet: var(--dsw-alias-label-tertiary, #888);
  --dstoc-accent: var(--dsw-alias-state-business-primary, #4d7cff);
  --dstoc-tint: var(--dsw-alias-state-business-tertiary, rgba(77, 124, 255, .1));
  --dstoc-line: var(--dsw-alias-border-l3, rgba(127, 127, 127, .22));
  --dstoc-surface: var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, .06));
  --dstoc-hover: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .1));
  --dstoc-card: color-mix(in srgb, var(--dstoc-surface) 78%, transparent);
  --dstoc-ring: color-mix(in srgb, var(--dstoc-accent) 18%, transparent);
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  color: var(--dstoc-ink);
  font: inherit;
  font-size: 13px;
  background: transparent;
}
.dstoc *, .dstoc *::before, .dstoc *::after { box-sizing: border-box; }
.dstoc-header { padding: 18px 16px 13px; }
.dstoc-heading { display: flex; align-items: center; gap: 10px; min-width: 0; }
.dstoc-mark {
  display: grid; place-items: center; flex: none; width: 34px; height: 34px;
  color: var(--dstoc-accent); border-radius: 11px;
  background: linear-gradient(145deg, color-mix(in srgb, var(--dstoc-accent) 20%, transparent), color-mix(in srgb, var(--dstoc-accent) 7%, transparent));
  box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--dstoc-accent) 20%, transparent), 0 3px 9px color-mix(in srgb, var(--dstoc-accent) 13%, transparent);
}
.dstoc-title { margin: 0; font-size: 16px; font-weight: 650; line-height: 1.4; letter-spacing: .01em; }
.dstoc-subtitle { margin: 6px 0 0 44px; color: var(--dstoc-soft); font-size: 11px; line-height: 1.55; letter-spacing: .01em; }
.dstoc-toolbar { display: flex; flex-direction: column; gap: 8px; padding: 0 12px 11px; }
.dstoc-searchWrap { position: relative; display: flex; align-items: center; }
.dstoc-searchIcon { position: absolute; left: 11px; display: flex; color: var(--dstoc-quiet); pointer-events: none; transition: color .15s ease; }
.dstoc-searchWrap:focus-within .dstoc-searchIcon { color: var(--dstoc-accent); }
.dstoc-search {
  width: 100%; height: 38px; margin: 0; padding: 0 34px 0 33px;
  color: var(--dstoc-ink); background: var(--dstoc-card);
  border: .5px solid var(--dstoc-line); border-radius: 12px;
  outline: none; font: inherit; font-size: 12px; line-height: 38px;
  box-shadow: inset 0 1px 2px color-mix(in srgb, var(--dstoc-ink) 3%, transparent);
  transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease;
}
.dstoc-search::placeholder { color: var(--dstoc-soft); opacity: 1; }
.dstoc-search:focus { background: var(--dstoc-surface); border-color: color-mix(in srgb, var(--dstoc-accent) 72%, transparent); box-shadow: 0 0 0 3px var(--dstoc-ring); }
.dstoc-clear {
  position: absolute; right: 5px; display: grid; place-items: center;
  width: 25px; height: 25px; padding: 0; color: var(--dstoc-quiet);
  background: transparent; border: 0; border-radius: 8px; cursor: pointer;
  transition: color .13s ease, background-color .13s ease;
}
.dstoc-clear:hover { color: var(--dstoc-ink); background: var(--dstoc-hover); }
.dstoc-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 27px; padding: 0 3px; }
.dstoc-count { display: inline-flex; align-items: center; gap: 6px; color: var(--dstoc-soft); font-size: 11px; font-weight: 500; letter-spacing: .015em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dstoc-count::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: var(--dstoc-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dstoc-accent) 11%, transparent); }
.dstoc-count:empty::before { display: none; }
.dstoc-sort {
  display: inline-flex; align-items: center; gap: 5px; padding: 4px 8px;
  color: var(--dstoc-soft); font: inherit; font-size: 11px; font-weight: 500; line-height: 1.45;
  background: var(--dstoc-card); border: .5px solid color-mix(in srgb, var(--dstoc-line) 76%, transparent); border-radius: 8px; cursor: pointer; white-space: nowrap;
  transition: color .13s ease, background-color .13s ease, border-color .13s ease;
}
.dstoc-sort:hover { color: var(--dstoc-accent); background: var(--dstoc-tint); border-color: color-mix(in srgb, var(--dstoc-accent) 24%, transparent); }
.dstoc-list {
  position: relative;
  display: flex; flex-direction: column; gap: 5px; flex: 1 1 auto; min-height: 0;
  margin: 0; padding: 1px 10px 14px; overflow-x: hidden; overflow-y: auto;
  list-style: none; overscroll-behavior: contain;
  scrollbar-width: thin; scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, rgba(127,127,127,.3)) transparent;
}
.dstoc-list::-webkit-scrollbar { width: 6px; }
.dstoc-list::-webkit-scrollbar-thumb { background: var(--dsw-alias-scrollbar-bg-l2, rgba(127,127,127,.3)); border-radius: 6px; }
.dstoc-list::-webkit-scrollbar-track { background: transparent; }
.dstoc-item {
  position: relative; display: block; flex: none; width: 100%; margin: 0; padding: 9px 11px;
  color: inherit; font: inherit; text-align: left; appearance: none; cursor: pointer;
  overflow: hidden; background: var(--dstoc-card); border: .5px solid color-mix(in srgb, var(--dstoc-line) 74%, transparent); border-radius: 12px;
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dstoc-ink) 2%, transparent);
  content-visibility: auto; contain-intrinsic-size: auto 74px;
  transition: background-color .16s ease, border-color .16s ease, box-shadow .16s ease, transform .16s ease, opacity .13s ease;
}
.dstoc-item::before {
  content: ''; position: absolute; left: 0; top: 13px; bottom: 13px; width: 3px; border-radius: 0 4px 4px 0;
  background: var(--dstoc-accent); opacity: 0; transform: scaleY(.35); transition: opacity .18s ease, transform .18s ease;
}
.dstoc-item:hover { background: color-mix(in srgb, var(--dstoc-accent) 4%, var(--dstoc-surface)); border-color: color-mix(in srgb, var(--dstoc-accent) 22%, var(--dstoc-line)); transform: translateY(-1px); }
.dstoc-item:focus-visible { outline: 2px solid var(--dstoc-accent); outline-offset: -2px; }
.dstoc-item[aria-current="location"] { background: color-mix(in srgb, var(--dstoc-accent) 8%, var(--dstoc-surface)); border-color: color-mix(in srgb, var(--dstoc-accent) 32%, transparent); box-shadow: 0 3px 10px color-mix(in srgb, var(--dstoc-accent) 11%, transparent); }
.dstoc-item[aria-current="location"]::before { opacity: 1; transform: scaleY(1); }
.dstoc-item[aria-current="location"]:hover { background: color-mix(in srgb, var(--dstoc-accent) 11%, var(--dstoc-surface)); }
.dstoc-itemBusy { opacity: .58; cursor: progress; }
.dstoc-itemContext { opacity: .68; }
.dstoc-itemContext:hover { opacity: 1; }
.dstoc-row { position: relative; }
.dstoc-toggle {
  position: absolute; right: 6px; bottom: 5px; z-index: 1;
  display: inline-flex; align-items: center; gap: 2px; height: 22px; padding: 0 5px 0 6px;
  color: var(--dstoc-soft); font: inherit; font-size: 10px; font-weight: 650; line-height: 1; font-variant-numeric: tabular-nums;
  background: color-mix(in srgb, var(--dstoc-surface) 88%, transparent);
  border: .5px solid color-mix(in srgb, var(--dstoc-line) 82%, transparent); border-radius: 7px; cursor: pointer;
  transition: color .13s ease, background-color .13s ease, border-color .13s ease;
}
.dstoc-toggle:hover, .dstoc-toggle[aria-expanded="true"] { color: var(--dstoc-accent); background: var(--dstoc-tint); border-color: color-mix(in srgb, var(--dstoc-accent) 24%, transparent); }
.dstoc-toggle:focus-visible { outline: 2px solid var(--dstoc-accent); outline-offset: 2px; }
.dstoc-toggle svg { transition: transform .16s ease; }
.dstoc-toggle[aria-expanded="true"] svg { transform: rotate(90deg); }
.dstoc-groupActive > .dstoc-row > .dstoc-toggle { color: var(--dstoc-accent); background: var(--dstoc-tint); border-color: color-mix(in srgb, var(--dstoc-accent) 24%, transparent); }
.dstoc-itemHasChildren .dstoc-answer { padding-right: 38px; }
.dstoc-children {
  display: flex; flex-direction: column; gap: 4px; margin: 5px 0 1px 10px; padding: 1px 0 1px 8px;
  list-style: none; border-left: 1.5px solid color-mix(in srgb, var(--dstoc-accent) 25%, var(--dstoc-line));
  animation: dstoc-reveal .16s ease-out both;
}
.dstoc-children > li { min-width: 0; }
.dstoc-itemChild {
  padding: 7px 8px; border-radius: 10px; background: color-mix(in srgb, var(--dstoc-surface) 52%, transparent);
  border-color: color-mix(in srgb, var(--dstoc-line) 62%, transparent); box-shadow: none;
}
.dstoc-itemChild:hover { background: color-mix(in srgb, var(--dstoc-accent) 4%, var(--dstoc-surface)); transform: none; }
.dstoc-itemChild .dstoc-answer { margin: 0; padding-right: 0; font-size: 11px; line-height: 1.5; }
.dstoc-itemTop { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }
.dstoc-turn {
  display: inline-flex; align-items: center; justify-content: center; flex: none;
  min-width: 26px; height: 23px; margin-top: 0; padding: 0 6px;
  color: var(--dstoc-soft); font-size: 11px; font-weight: 650; line-height: 1; letter-spacing: .01em;
  text-align: center; font-variant-numeric: tabular-nums;
  background: color-mix(in srgb, var(--dstoc-ink) 5%, transparent);
  border: .5px solid color-mix(in srgb, var(--dstoc-line) 84%, transparent); border-radius: 8px;
  transition: color .16s ease, background-color .16s ease, border-color .16s ease;
}
.dstoc-item[aria-current="location"] .dstoc-turn { color: var(--dstoc-ink); font-weight: 700; background: color-mix(in srgb, var(--dstoc-accent) 13%, transparent); border-color: color-mix(in srgb, var(--dstoc-accent) 22%, transparent); }
.dstoc-prompt {
  flex: 1 1 auto; min-width: 0; overflow: hidden; color: var(--dstoc-ink);
  font-size: 13px; font-weight: 600; line-height: 1.55; letter-spacing: .003em; overflow-wrap: anywhere;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
}
.dstoc-answer {
  margin: 2px 0 0 35px; overflow: hidden; color: var(--dstoc-soft);
  font-size: 11.5px; font-weight: 400; line-height: 1.55; overflow-wrap: anywhere;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
}
.dstoc-answerPending { color: var(--dstoc-soft); font-style: italic; opacity: 1; }
.dstoc-empty { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 40px 18px; color: var(--dstoc-soft); text-align: center; font-size: 12px; line-height: 1.7; }
.dstoc-emptyMark { display: grid; place-items: center; width: 54px; height: 54px; color: var(--dstoc-accent); background: var(--dstoc-tint); border-radius: 18px; }
.dstoc-link { padding: 5px 11px; color: var(--dstoc-accent); font: inherit; font-size: 12px; font-weight: 500; background: var(--dstoc-tint); border: 0; border-radius: 8px; cursor: pointer; transition: background-color .13s ease; }
.dstoc-link:hover { background: color-mix(in srgb, var(--dstoc-accent) 16%, transparent); }
.dstoc-footer { flex: none; margin: 0 12px 10px; padding: 8px 10px; color: var(--dstoc-soft); font-size: 10.5px; line-height: 1.5; text-align: center; background: color-mix(in srgb, var(--dstoc-surface) 65%, transparent); border: .5px solid color-mix(in srgb, var(--dstoc-line) 70%, transparent); border-radius: 10px; }
.dstoc-status { color: var(--dstoc-soft); }
.dstoc-statusError { color: var(--dsw-alias-state-error-primary, #d9534f); }
@keyframes dstoc-glow {
  0% { box-shadow: 0 0 0 2px var(--dsw-alias-state-business-primary, #4d7cff), 0 0 22px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cff) 20%, transparent); background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cff) 11%, transparent); }
  55% { box-shadow: 0 0 0 2px var(--dsw-alias-state-business-primary, #4d7cff), 0 0 16px transparent; background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cff) 7%, transparent); }
  100% { box-shadow: 0 0 0 2px transparent, 0 0 0 transparent; background-color: transparent; }
}
@keyframes dstoc-reveal { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
.${HIT} { animation: dstoc-glow 1.65s ease-out both !important; border-radius: 10px; }
@media (prefers-reduced-motion: reduce) {
  .dstoc-search, .dstoc-item, .dstoc-item::before, .dstoc-turn, .dstoc-sort, .dstoc-clear, .dstoc-link, .dstoc-searchIcon, .dstoc-toggle, .dstoc-toggle svg { transition: none; }
  .dstoc-item:hover { transform: none; }
  .dstoc-children { animation: none; }
  .${HIT} { animation-duration: .01ms !important; }
}
`

    function TocIcon(props) {
      return h('svg', {
        viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', 'aria-hidden': true,
        style: { display: 'block', ...(props && props.style) },
      },
      h('path', { d: 'M6 5.5h12M6 12h12M6 18.5h8', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }),
      h('circle', { cx: 3.5, cy: 5.5, r: 1, fill: 'currentColor' }),
      h('circle', { cx: 3.5, cy: 12, r: 1, fill: 'currentColor' }),
      h('circle', { cx: 3.5, cy: 18.5, r: 1, fill: 'currentColor' }))
    }

    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
    const nativeMarks = () => Array.from(document.querySelectorAll('button[data-index][aria-label]')).filter(el => el.closest('nav'))

    /** The foreground transcript, excluding nested process bodies and sidebar chats. */
    function primaryTranscript() {
      const flows = Array.from(document.querySelectorAll('[data-chat-flow]'))
      return flows.find(el => !el.parentElement?.closest('[data-chat-flow]')
        && !el.closest('[data-sidebar-right-panel]')
        && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0) || null
    }

    /** Outermost Node/Group seats of a turn; nested tool and process rows are not separate entries. */
    function turnRows(root, turn) {
      return Array.from(root.querySelectorAll('[data-chat-turn]')).filter(el =>
        el.getAttribute('data-chat-turn') === String(turn) && !el.parentElement?.closest('[data-chat-turn]'))
    }

    function promptRow(root, turn) {
      const rows = turnRows(root, turn)
      return rows.find(el => el.dataset.chatFlowKind === 'user') || rows[0] || null
    }

    function flash(row, timers) {
      if (!row) return
      row.classList.remove(HIT)
      void row.offsetWidth
      row.classList.add(HIT)
      const timer = setTimeout(() => { row.classList.remove(HIT); timers.delete(timer) }, 1750)
      timers.add(timer)
    }

    /**
     * Leave tail-follow before history changes. The reader's own upward scroll is
     * recognized by ChatViewport; a programmatic scroll would otherwise be pulled
     * back to the tail while an older page is loading.
     */
    async function pauseTail(port, alive) {
      // Signal reader intent so DSH cancels its native smooth follow motion.
      // This synthetic event does not scroll or click any product control.
      port.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: -1 }))
      if (!port.querySelector('[data-chat-following-tail]')) return
      if (port.scrollTop > 8) {
        port.scrollTop = Math.max(0, port.scrollTop - Math.max(96, Math.round(port.clientHeight * 0.35)))
        for (let attempt = 0; attempt < 16 && alive.current && port.isConnected; attempt++) {
          await sleep(90)
          if (!port.querySelector('[data-chat-following-tail]')) return
        }
      }
    }

    async function revealTurn(root, turn, port, alive) {
      port.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: -1 }))
      for (let attempt = 0; attempt < 22 && alive.current && root.isConnected; attempt++) {
        const row = promptRow(root, turn)
        if (row === null) return false
        const bounds = port.getBoundingClientRect()
        const rect = row.getBoundingClientRect()
        let written = null
        if (rect.height > 0) {
          const wanted = port.scrollTop + rect.top - bounds.top - 24
          written = Math.max(0, Math.min(wanted, port.scrollHeight - port.clientHeight))
          port.scrollTop = written
          const immediate = port.scrollTop
          await new Promise(resolve => requestAnimationFrame(resolve))
          await sleep(70)
        } else {
          await sleep(90)
        }
        const after = row.getBoundingClientRect()
        const view = port.getBoundingClientRect()
        if (after.height > 0 && after.top >= view.top && after.top <= view.top + Math.min(120, port.clientHeight * 0.6)
          && after.bottom > view.top && after.bottom <= view.bottom + after.height) return true
      }
      return false
    }

    /**
     * Use the session's own history pager, then land in the shared conversation
     * scrollport. This works whether or not DSH's narrow turn rail is visible.
     */
    async function jumpToTurn(entry, runtime, timers, alive) {
      const { ctx, sessionId } = runtime
      const turn = entry.turn
      let root = primaryTranscript()
      if (root === null) return null
      let port = root.closest('[data-conversation-scroll]')
      if (!(port instanceof HTMLElement)) return null
      const binding = ctx.sessions.binding(sessionId)

      if (promptRow(root, turn) === null) {
        if (binding === undefined || !Number.isSafeInteger(entry.seq)) return null
        await pauseTail(port, alive)
        if (!alive.current || ctx.sessions.binding(sessionId) !== binding) return null
        for (let round = 0; round < 8 && alive.current; round++) {
          await binding.session.loadThrough(entry.seq)
          if (!alive.current || ctx.sessions.binding(sessionId) !== binding) return null
          for (let poll = 0; poll < 12; poll++) {
            root = primaryTranscript()
            port = root?.closest('[data-conversation-scroll]')
            if (root && port instanceof HTMLElement && promptRow(root, turn)) break
            await sleep(100)
          }
          root = primaryTranscript()
          if (root === null) return null
          port = root.closest('[data-conversation-scroll]')
          if (port instanceof HTMLElement && promptRow(root, turn)) break
          if (!binding.session.getSnapshot().hasMore) return null
          await sleep(120)
        }
      }

      if (root === null || !(port instanceof HTMLElement) || promptRow(root, turn) === null) return null
      const ok = await revealTurn(root, turn, port, alive)
      if (!ok) return null
      const row = promptRow(root, turn)
      flash(row, timers)
      return row
    }

    const host = { ctx: null }

    const outlineTitle = entry => String(entry.prompt || '').trim()

    function outlineMatches(entry, index, needle) {
      return String(entry.prompt || '').toLocaleLowerCase().includes(needle)
        || String(entry.response || '').toLocaleLowerCase().includes(needle)
        || String(entry.turn).includes(needle)
        || ('#' + entry.turn).includes(needle)
        || (index + 1).toString() === needle
    }

    /**
     * DSH can continue a turn without a new prompt. Keep those follow-ups under
     * the latest preceding prompt in the full outline, before applying search.
     */
    function outlineGroups(list, needle, sort) {
      const byOrder = (a, b) => sort === 'asc' ? a.index - b.index : b.index - a.index
      const tree = []
      let parent = null
      list.forEach((entry, index) => {
        const item = { entry, index }
        if (outlineTitle(entry) !== '') {
          parent = { parent: item, children: [] }
          tree.push(parent)
        } else if (parent !== null) {
          parent.children.push(item)
        } else {
          // A leading prompt-less entry has no earlier conversation to belong to.
          tree.push({ parent: item, children: [] })
        }
      })

      let shown = 0
      const groups = []
      for (const group of tree) {
        let { children } = group
        let parentMatched = true
        if (needle !== '') {
          parentMatched = outlineMatches(group.parent.entry, group.parent.index, needle)
          children = group.children.filter(item => outlineMatches(item.entry, item.index, needle))
          if (!parentMatched && children.length === 0) continue
          shown += Number(parentMatched) + children.length
        }
        groups.push({ parent: group.parent, parentMatched, children: children.slice().sort(byOrder) })
      }
      groups.sort((a, b) => byOrder(a.parent, b.parent))
      return { groups, matched: needle === '' ? list.length : shown }
    }

    function SessionTocBody(props) {
      const outline = props.useProjection('turnOutline')
      const list = Array.isArray(outline) ? outline : []
      const t = props.t || ((key) => zh[key] || key)
      const [query, setQuery] = React.useState('')
      const [sort, setSort] = React.useState('desc')
      const [activeTurn, setActiveTurn] = React.useState(null)
      const [jumping, setJumping] = React.useState(null)
      const [notice, setNotice] = React.useState('')
      const [failed, setFailed] = React.useState(false)
      const [expandedTurns, setExpandedTurns] = React.useState([])
      const listRef = React.useRef(null)
      const outlineRef = React.useRef(list)
      const timers = React.useRef(new Set())
      const alive = React.useRef(true)
      const jumpingRef = React.useRef(null)
      outlineRef.current = list
      jumpingRef.current = jumping

      React.useEffect(() => {
        alive.current = true
        return () => {
          alive.current = false
          for (const timer of timers.current) clearTimeout(timer)
          timers.current.clear()
        }
      }, [])

      // Reflect turns activated with the product's own rail or by scrolling.
      React.useEffect(() => {
        const sync = () => {
          if (jumpingRef.current !== null) return
          const current = nativeMarks().find(el => {
            const value = el.getAttribute('aria-current')
            return value !== null && value !== 'false'
          })
          if (current) {
            const index = Number(current.getAttribute('data-index'))
            const item = outlineRef.current[index]
            if (item) setActiveTurn(item.turn)
            return
          }
          const root = primaryTranscript()
          const port = root?.closest('[data-conversation-scroll]')
          if (root === null || !(port instanceof HTMLElement)) return
          const line = port.getBoundingClientRect().top + Math.min(96, port.clientHeight * 0.2)
          const rows = Array.from(root.querySelectorAll('[data-chat-turn]')).filter(el =>
            !el.parentElement?.closest('[data-chat-turn]'))
          let visible = null
          for (const row of rows) {
            const rect = row.getBoundingClientRect()
            if (rect.height <= 0) continue
            if (rect.top <= line) visible = Number(row.getAttribute('data-chat-turn'))
            else break
          }
          if (Number.isSafeInteger(visible)) setActiveTurn(visible)
        }
        sync()
        const timer = setInterval(sync, 850)
        return () => clearInterval(timer)
      }, [])

      const needle = query.trim().toLocaleLowerCase()
      const listing = React.useMemo(() => outlineGroups(list, needle, sort), [list, needle, sort])
      const toggleGroup = turn => setExpandedTurns(current =>
        current.includes(turn) ? current.filter(value => value !== turn) : current.concat(turn))

      React.useEffect(() => {
        if (activeTurn === null) return
        const listEl = listRef.current
        if (!listEl) return
        let ownerTurn = activeTurn
        const activeIndex = list.findIndex(item => item.turn === activeTurn)
        if (activeIndex >= 0 && outlineTitle(list[activeIndex]) === '') {
          for (let index = activeIndex - 1; index >= 0; index--) {
            if (outlineTitle(list[index]) !== '') { ownerTurn = list[index].turn; break }
          }
        }
        // A folded follow-up is represented by its parent; unfold only on request.
        const el = listEl.querySelector('[data-toc-turn="' + activeTurn + '"]')
          || listEl.querySelector('[data-toc-turn="' + ownerTurn + '"]')
        if (!el) return
        // Scroll only this outline, never shared conversation scrollports.
        const listBounds = listEl.getBoundingClientRect()
        const bounds = el.getBoundingClientRect()
        const top = listEl.scrollTop + bounds.top - listBounds.top
        const bottom = top + bounds.height
        if (top < listEl.scrollTop) listEl.scrollTop = top
        else if (bottom > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = bottom - listEl.clientHeight
      // Folding is a manual change to the sidebar itself. Keep its scrollport
      // where the reader left it; only a real navigation/filter change moves it.
      }, [activeTurn, sort, query, list])

      const jump = async ({ entry, index }) => {
        if (jumpingRef.current !== null) return
        jumpingRef.current = entry.turn
        setJumping(entry.turn)
        setNotice('')
        setFailed(false)
        setActiveTurn(entry.turn)
        let row = null
        try {
          row = await jumpToTurn(entry, { ctx: host.ctx, sessionId: props.sessionId }, timers.current, alive)
        } catch (error) {
          console.warn('[session-toc] navigation failed', error)
        }
        if (!alive.current) return
        if (row !== null) {
          setNotice(t('locatedPrefix') + entry.turn + t('locatedSuffix'))
        } else {
          setFailed(true)
          setNotice(t('failed'))
        }
        jumpingRef.current = null
        setJumping(null)
      }

      const loaded = Array.isArray(outline)
      const countText = query.trim() !== ''
        ? t('countMatch', { shown: listing.matched, total: list.length })
        : t('countAll', { count: list.length })

      return h('div', { className: 'dstoc', 'data-session-toc': '' },
        h('style', null, css),
        h('header', { className: 'dstoc-header' },
          h('div', { className: 'dstoc-heading' },
            h('span', { className: 'dstoc-mark' }, h(TocIcon, { style: { width: '19px', height: '19px' } })),
            h('h1', { className: 'dstoc-title' }, t('title'))),
          h('p', { className: 'dstoc-subtitle' }, t('description'))),
        h('div', { className: 'dstoc-toolbar' },
          h('div', { className: 'dstoc-searchWrap' },
            h('span', { className: 'dstoc-searchIcon' },
              h('svg', { viewBox: '0 0 20 20', width: 15, height: 15, fill: 'none', 'aria-hidden': true },
                h('circle', { cx: 8.5, cy: 8.5, r: 5, stroke: 'currentColor', strokeWidth: 1.5 }),
                h('path', { d: 'm12.4 12.4 4 4', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))),
            h('input', {
              className: 'dstoc-search', type: 'search', value: query,
              placeholder: t('searchPlaceholder'), 'aria-label': t('searchLabel'),
              autoComplete: 'off', spellCheck: false,
              onChange: event => setQuery(event.target.value),
              onKeyDown: event => { if (event.key === 'Escape' && query !== '') { event.preventDefault(); setQuery('') } },
            }),
            query !== '' ? h('button', {
              type: 'button', className: 'dstoc-clear', title: t('clearSearch'), 'aria-label': t('clearSearch'),
              onClick: () => setQuery(''),
            }, h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, fill: 'none', 'aria-hidden': true },
              h('path', { d: 'm4 4 8 8M12 4l-8 8', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))) : null),
          h('div', { className: 'dstoc-meta' },
            h('span', { className: 'dstoc-count', role: 'status' }, loaded ? countText : ''),
            h('button', {
              type: 'button', className: 'dstoc-sort', title: t('sortLabel'), 'aria-label': t('sortLabel') + ': ' + (sort === 'desc' ? t('newest') : t('oldest')),
              onClick: () => setSort(sort === 'desc' ? 'asc' : 'desc'),
            },
            h('span', null, sort === 'desc' ? t('newest') : t('oldest')),
            h('span', { 'aria-hidden': true }, sort === 'desc' ? '↓' : '↑')))),
        renderedList({
          loaded, list, groups: listing.groups, activeTurn, jumping, jump, listRef, t, searching: needle !== '',
          expandedTurns, toggleGroup,
          clearFilters: () => { setQuery(''); setSort('desc') },
        }),
        h('footer', { className: 'dstoc-footer', role: 'status', 'aria-live': 'polite' },
          notice !== ''
            ? h('span', { className: notice !== '' && failed ? 'dstoc-status dstoc-statusError' : 'dstoc-status' }, notice)
            : h('span', null, t('jumpHint'))))
    }

    function renderedList({ loaded, list, groups, activeTurn, jumping, jump, listRef, t, searching, expandedTurns, toggleGroup, clearFilters }) {
      if (!loaded) {
        return h('div', { className: 'dstoc-empty', 'aria-busy': 'true' }, t('loading'))
      }
      if (list.length === 0) {
        return h('div', { className: 'dstoc-empty' },
          h('span', { className: 'dstoc-emptyMark' }, h(TocIcon, { style: { width: '28px', height: '28px' } })),
          h('span', null, t('empty')))
      }
      if (groups.length === 0) {
        return h('div', { className: 'dstoc-empty' },
          h('span', { className: 'dstoc-emptyMark' }, h(TocIcon, { style: { width: '28px', height: '28px' } })),
          h('span', null, t('noResult')),
          h('button', { type: 'button', className: 'dstoc-link', onClick: clearFilters }, t('clearFilters')))
      }
      const renderEntry = (item, child) => {
        const { entry, index } = item
        const rawPrompt = outlineTitle(entry)
        const prompt = rawPrompt || t('untitled')
        const answer = String(entry.response || '').trim()
        const preview = answer || t('pendingAnswer')
        const label = child
          ? t('followUpRowLabel', { preview })
          : t('rowLabel', { turn: entry.turn, prompt })
        const selected = entry.turn === activeTurn
        const busy = entry.turn === jumping
        const itemClass = ['dstoc-item', child ? 'dstoc-itemChild' : '', busy ? 'dstoc-itemBusy' : ''].filter(Boolean).join(' ')
        return h('li', { key: entry.turn },
          h('button', {
            type: 'button', className: itemClass,
            'data-toc-turn': entry.turn, 'aria-current': selected ? 'location' : undefined,
            'aria-busy': busy ? 'true' : undefined, title: child ? undefined : prompt,
            'aria-label': label,
            onClick: () => { void jump({ entry, index }) },
          },
          child ? null : h('span', { className: 'dstoc-itemTop' },
            h('span', { className: 'dstoc-turn' }, String(entry.turn)),
            h('span', { className: 'dstoc-prompt' }, prompt)),
          h('span', { className: answer === '' ? 'dstoc-answer dstoc-answerPending' : 'dstoc-answer' }, preview)))
      }
      return h('ol', { className: 'dstoc-list', ref: listRef, 'aria-label': t('title') },
        groups.map(({ parent, parentMatched, children }) => {
          const { entry, index } = parent
          const prompt = outlineTitle(entry) || t('untitled')
          const answer = String(entry.response || '').trim()
          const selected = entry.turn === activeTurn
          const busy = entry.turn === jumping
          const hasChildren = children.length > 0
          const showToggle = hasChildren && !searching
          const open = hasChildren && (searching || expandedTurns.includes(entry.turn))
          const groupActive = selected || children.some(item => item.entry.turn === activeTurn)
          const childrenId = 'dstoc-followups-' + entry.turn
          const toggleLabel = t(open ? 'collapseGroup' : 'expandGroup', { count: children.length })
          const itemClass = ['dstoc-item', showToggle ? 'dstoc-itemHasChildren' : '',
            searching && !parentMatched ? 'dstoc-itemContext' : '', busy ? 'dstoc-itemBusy' : ''].filter(Boolean).join(' ')
          return h('li', { key: entry.turn, className: groupActive ? 'dstoc-group dstoc-groupActive' : 'dstoc-group' },
            h('div', { className: 'dstoc-row' },
              h('button', {
                type: 'button', className: itemClass,
                'data-toc-turn': entry.turn, 'aria-current': selected ? 'location' : undefined,
                'aria-busy': busy ? 'true' : undefined, title: prompt,
                'aria-label': t('rowLabel', { turn: entry.turn, prompt }),
                onClick: () => { void jump({ entry, index }) },
              },
              h('span', { className: 'dstoc-itemTop' },
                h('span', { className: 'dstoc-turn' }, String(entry.turn)),
                h('span', { className: 'dstoc-prompt' }, prompt)),
              h('span', { className: answer === '' ? 'dstoc-answer dstoc-answerPending' : 'dstoc-answer' }, answer || t('pendingAnswer'))),
              showToggle ? h('button', {
                type: 'button', className: 'dstoc-toggle', 'aria-expanded': open ? 'true' : 'false',
                'aria-controls': childrenId, 'aria-label': toggleLabel, title: toggleLabel,
                onClick: () => toggleGroup(entry.turn),
              },
              h('span', { className: 'dstoc-toggleCount' }, String(children.length)),
              h('svg', { viewBox: '0 0 16 16', width: 10, height: 10, fill: 'none', 'aria-hidden': true },
                h('path', { d: 'M6 3.5 10.5 8 6 12.5', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))) : null),
            open ? h('ol', { id: childrenId, className: 'dstoc-children', 'aria-label': t('followUpsLabel', { turn: entry.turn }) },
              children.map(item => renderEntry(item, true))) : null)
        }))
    }

    // The DSH web loader reads the bundle's CommonJS-style exports directly.
    // Keep the published plugin shape (apply / inject), like compiled built-ins.
    const exports = {}
    exports.inject = ['slots', 'locale', 'sidebarRightTabs', 'sessions']
    exports.apply = function apply(ctx) {
      host.ctx = ctx
      ctx.effect(() => ctx.locale.register(NS, dictionaries), 'session-toc: dictionaries')
      const t = ctx.locale.bind(NS)
      ctx.effect(() => ctx.sidebarRightTabs.register({
        id: TAB_ID,
        kind: 'session-toc',
        priority: 'extension',
        title: () => t('title'),
        guide: [{
          id: 'session-toc',
          order: 700,
          title: () => t('title'),
          description: () => t('description'),
          icon: TocIcon,
        }],
      }), 'session-toc: sidebar type')
      ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab', key: TAB_ID, locale: NS,
      }, SessionTocBody)), 'session-toc: sidebar body')
    }
    return exports
  },
})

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
      description: '按轮次浏览完整会话，支持搜索、倒序和点击定位',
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
      rowLabel: '第 {turn} 轮，跳到原文',
    }
    const en = {
      title: 'Session TOC',
      description: 'Browse every turn, search, reorder, and jump to the original text',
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
      rowLabel: 'Turn {turn}, jump to original text',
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
.dstoc-header { padding: 17px 15px 11px; }
.dstoc-heading { display: flex; align-items: center; gap: 9px; min-width: 0; }
.dstoc-mark {
  display: grid; place-items: center; flex: none; width: 30px; height: 30px;
  color: var(--dstoc-accent); background: var(--dstoc-tint); border-radius: 9px;
}
.dstoc-title { margin: 0; font-size: 15px; font-weight: 650; line-height: 1.4; letter-spacing: .01em; }
.dstoc-subtitle { margin: 8px 0 0 39px; color: var(--dstoc-quiet); font-size: 11px; line-height: 1.5; }
.dstoc-toolbar { display: flex; flex-direction: column; gap: 7px; padding: 0 12px 9px; }
.dstoc-searchWrap { position: relative; display: flex; align-items: center; }
.dstoc-searchIcon { position: absolute; left: 10px; display: flex; color: var(--dstoc-quiet); pointer-events: none; }
.dstoc-search {
  width: 100%; height: 35px; margin: 0; padding: 0 34px 0 32px;
  color: var(--dstoc-ink); background: var(--dstoc-surface);
  border: .5px solid var(--dstoc-line); border-radius: 10px;
  outline: none; font: inherit; font-size: 12px; line-height: 35px;
  transition: border-color .15s ease, box-shadow .15s ease;
}
.dstoc-search::placeholder { color: var(--dstoc-quiet); opacity: .9; }
.dstoc-search:focus { border-color: var(--dstoc-accent); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dstoc-accent) 16%, transparent); }
.dstoc-clear {
  position: absolute; right: 5px; display: grid; place-items: center;
  width: 25px; height: 25px; padding: 0; color: var(--dstoc-quiet);
  background: transparent; border: 0; border-radius: 7px; cursor: pointer;
}
.dstoc-clear:hover { color: var(--dstoc-ink); background: var(--dstoc-hover); }
.dstoc-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 25px; padding: 0 3px; }
.dstoc-count { color: var(--dstoc-soft); font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dstoc-sort {
  display: inline-flex; align-items: center; gap: 4px; padding: 3px 6px;
  color: var(--dstoc-soft); font: inherit; font-size: 11px; line-height: 1.5;
  background: transparent; border: 0; border-radius: 6px; cursor: pointer; white-space: nowrap;
}
.dstoc-sort:hover { color: var(--dstoc-ink); background: var(--dstoc-hover); }
.dstoc-list {
  position: relative;
  display: flex; flex-direction: column; gap: 3px; flex: 1 1 auto; min-height: 0;
  margin: 0; padding: 1px 8px 12px; overflow-x: hidden; overflow-y: auto;
  list-style: none; overscroll-behavior: contain;
  scrollbar-width: thin; scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, rgba(127,127,127,.3)) transparent;
}
.dstoc-list::-webkit-scrollbar { width: 6px; }
.dstoc-list::-webkit-scrollbar-thumb { background: var(--dsw-alias-scrollbar-bg-l2, rgba(127,127,127,.3)); border-radius: 6px; }
.dstoc-list::-webkit-scrollbar-track { background: transparent; }
.dstoc-item {
  display: block; flex: none; width: 100%; margin: 0; padding: 9px 9px 10px;
  color: inherit; font: inherit; text-align: left; appearance: none; cursor: pointer;
  background: transparent; border: .5px solid transparent; border-radius: 10px;
  content-visibility: auto; contain-intrinsic-size: auto 72px;
  transition: background-color .13s ease, border-color .13s ease, opacity .13s ease;
}
.dstoc-item:hover { background: var(--dstoc-hover); }
.dstoc-item:focus-visible { outline: 2px solid var(--dstoc-accent); outline-offset: -2px; }
.dstoc-item[aria-current="location"] { background: var(--dstoc-tint); border-color: color-mix(in srgb, var(--dstoc-accent) 24%, transparent); }
.dstoc-item[aria-current="location"]:hover { background: color-mix(in srgb, var(--dstoc-accent) 14%, transparent); }
.dstoc-itemBusy { opacity: .58; cursor: progress; }
.dstoc-itemTop { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dstoc-turn {
  flex: none; min-width: 31px; margin-top: 1px; padding: 1px 5px;
  color: var(--dstoc-soft); font-size: 10px; font-weight: 650; line-height: 1.55;
  text-align: center; font-variant-numeric: tabular-nums;
  background: var(--dstoc-surface); border: .5px solid var(--dstoc-line); border-radius: 6px;
}
.dstoc-item[aria-current="location"] .dstoc-turn { color: var(--dstoc-accent); border-color: color-mix(in srgb, var(--dstoc-accent) 26%, transparent); }
.dstoc-prompt {
  flex: 1 1 auto; min-width: 0; overflow: hidden; color: var(--dstoc-ink);
  font-size: 12.5px; font-weight: 550; line-height: 1.55; overflow-wrap: anywhere;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
}
.dstoc-answer {
  margin: 4px 0 0 39px; overflow: hidden; color: var(--dstoc-soft);
  font-size: 11.5px; font-weight: 400; line-height: 1.6; overflow-wrap: anywhere;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
}
.dstoc-answerPending { color: var(--dstoc-quiet); font-style: italic; }
.dstoc-empty { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 40px 18px; color: var(--dstoc-quiet); text-align: center; font-size: 12px; line-height: 1.7; }
.dstoc-emptyMark { opacity: .55; }
.dstoc-link { padding: 4px 9px; color: var(--dstoc-accent); font: inherit; font-size: 12px; background: var(--dstoc-tint); border: 0; border-radius: 7px; cursor: pointer; }
.dstoc-footer { flex: none; margin: 0 12px; padding: 8px 2px 10px; color: var(--dstoc-quiet); font-size: 10.5px; line-height: 1.5; border-top: .5px solid var(--dstoc-line); }
.dstoc-status { color: var(--dstoc-soft); }
.dstoc-statusError { color: var(--dsw-alias-state-error-primary, #d9534f); }
@keyframes dstoc-glow {
  0% { box-shadow: 0 0 0 2px var(--dsw-alias-state-business-primary, #4d7cff), 0 0 22px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cff) 20%, transparent); background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cff) 11%, transparent); }
  55% { box-shadow: 0 0 0 2px var(--dsw-alias-state-business-primary, #4d7cff), 0 0 16px transparent; background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cff) 7%, transparent); }
  100% { box-shadow: 0 0 0 2px transparent, 0 0 0 transparent; background-color: transparent; }
}
.${HIT} { animation: dstoc-glow 1.65s ease-out both !important; border-radius: 10px; }
@media (prefers-reduced-motion: reduce) {
  .dstoc-search, .dstoc-item { transition: none; }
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

      const entries = React.useMemo(() => {
        const needle = query.trim().toLocaleLowerCase()
        return list.map((entry, index) => ({ entry, index })).filter(({ entry, index }) => {
          if (needle === '') return true
          return String(entry.prompt || '').toLocaleLowerCase().includes(needle)
            || String(entry.response || '').toLocaleLowerCase().includes(needle)
            || String(entry.turn).includes(needle)
            || ('#' + entry.turn).includes(needle)
            || (index + 1).toString() === needle
        }).sort((a, b) => sort === 'asc' ? a.index - b.index : b.index - a.index)
      }, [list, query, sort])

      React.useEffect(() => {
        if (activeTurn === null) return
        const listEl = listRef.current
        if (!listEl) return
        const el = listEl.querySelector('[data-toc-turn="' + activeTurn + '"]')
        if (!el) return
        // Scroll only this outline, never shared conversation scrollports.
        const top = el.offsetTop
        const bottom = top + el.offsetHeight
        if (top < listEl.scrollTop) listEl.scrollTop = top
        else if (bottom > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = bottom - listEl.clientHeight
      }, [activeTurn, sort, query, list.length])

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
        ? t('countMatch', { shown: entries.length, total: list.length })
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
          loaded, list, entries, activeTurn, jumping, jump, listRef, t, query,
          clearFilters: () => { setQuery(''); setSort('desc') },
        }),
        h('footer', { className: 'dstoc-footer', role: 'status', 'aria-live': 'polite' },
          notice !== ''
            ? h('span', { className: notice !== '' && failed ? 'dstoc-status dstoc-statusError' : 'dstoc-status' }, notice)
            : h('span', null, t('jumpHint'))))
    }

    function renderedList({ loaded, list, entries, activeTurn, jumping, jump, listRef, t, query, clearFilters }) {
      if (!loaded) {
        return h('div', { className: 'dstoc-empty', 'aria-busy': 'true' }, t('loading'))
      }
      if (list.length === 0) {
        return h('div', { className: 'dstoc-empty' },
          h('span', { className: 'dstoc-emptyMark' }, h(TocIcon, { style: { width: '28px', height: '28px' } })),
          h('span', null, t('empty')))
      }
      if (entries.length === 0) {
        return h('div', { className: 'dstoc-empty' },
          h('span', { className: 'dstoc-emptyMark' }, h(TocIcon, { style: { width: '28px', height: '28px' } })),
          h('span', null, t('noResult')),
          h('button', { type: 'button', className: 'dstoc-link', onClick: clearFilters }, t('clearFilters')))
      }
      return h('ol', { className: 'dstoc-list', ref: listRef, 'aria-label': t('title') },
        entries.map(({ entry, index }) => {
          const prompt = String(entry.prompt || '').trim()
          const answer = String(entry.response || '').trim()
          const selected = entry.turn === activeTurn
          const busy = entry.turn === jumping
          return h('li', { key: entry.turn },
            h('button', {
              type: 'button', className: busy ? 'dstoc-item dstoc-itemBusy' : 'dstoc-item',
              'data-toc-turn': entry.turn, 'aria-current': selected ? 'location' : undefined,
              'aria-busy': busy ? 'true' : undefined, title: prompt || t('untitled'),
              'aria-label': t('rowLabel', { turn: entry.turn }),
              onClick: () => { void jump({ entry, index }) },
            },
            h('span', { className: 'dstoc-itemTop' },
              h('span', { className: 'dstoc-turn' }, '#' + entry.turn),
              h('span', { className: 'dstoc-prompt' }, prompt || t('untitled'))),
            h('span', { className: answer === '' ? 'dstoc-answer dstoc-answerPending' : 'dstoc-answer' }, answer || t('pendingAnswer'))))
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

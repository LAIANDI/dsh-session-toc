// Offline contract/render smoke test. Run with DSH's bundled Node/Electron runtime.
// This does not replace the live sidebar navigation check.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { createRequire } = require('node:module')
const vm = require('node:vm')

const installDir = process.env.DSH_INSTALL_DIR || process.argv[2]
if (!installDir) {
  throw new Error('Set DSH_INSTALL_DIR to the DSH app directory, or pass it as the first argument.')
}
const appRequire = createRequire(path.join(installDir, 'package.json'))
void appRequire('react') // Resolve the host runtime; rendering below uses inert hooks.
const hookState = []
let hookCursor = 0
let effectDependencies = []
const React = {
  createElement(type, props, ...children) { return { type, props: props || {}, children } },
  useState(initial) {
    const index = hookCursor++
    if (!(index in hookState)) hookState[index] = typeof initial === 'function' ? initial() : initial
    return [hookState[index], update => {
      hookState[index] = typeof update === 'function' ? update(hookState[index]) : update
    }]
  },
  useRef(initial) {
    const index = hookCursor++
    if (!(index in hookState)) hookState[index] = { current: initial }
    return hookState[index]
  },
  useEffect(effect, dependencies) { hookCursor++; effectDependencies.push(dependencies) },
  useMemo(factory) { hookCursor++; return factory() },
}
const source = fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8')
let loaded
const sandbox = {
  window: { __ModuleLoader__: { load(module) { loaded = module } } },
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
}
vm.runInNewContext(source, sandbox, { filename: 'client.js' })
assert.equal(loaded.id, '@laiandi/dsh-session-toc')
const pluginExports = loaded.factory(name => {
  assert.equal(name, 'react')
  return React
})
assert.equal(typeof pluginExports.apply, 'function')
assert.ok(Array.isArray(pluginExports.inject))
assert.ok(pluginExports.inject.includes('sidebarRightTabs'))

let tab
let slot
const registeredLocales = []
const fake = {
  effect(body) { return body() },
  locale: {
    register(ns, dictionaries) { registeredLocales.push([ns, dictionaries]); return () => {} },
    bind(ns) {
      assert.equal(ns, registeredLocales[0][0])
      return (key, vars) => dictionaries()[key].replace(/\{(\w+)\}/g, (_, name) => vars[name])
    },
  },
  sidebarRightTabs: { register(definition) { tab = definition; return () => {} } },
  slots: {
    inject(name, body) { assert.equal(name, 'sidebar.right.pane.tab'); return body() },
    register(meta, Component) { slot = { meta, Component }; return () => {} },
  },
}
function dictionaries() { return registeredLocales[0][1].zh }
pluginExports.apply(fake)
assert.equal(tab.kind, 'session-toc')
assert.equal(tab.priority, 'extension')
assert.equal(tab.id, slot.meta.key)
assert.equal(tab.guide[0].title(), '会话目录')
assert.equal(typeof tab.guide[0].icon, 'function')
assert.equal(typeof slot.Component, 'function')
assert.equal(slot.Component.name, 'SessionTocBody')

// Render with a loaded projection. State/ref hooks are small offline stand-ins
// so clicking the expander can be tested; DOM effects and navigation stay live-only.
const mockOutline = [
  { turn: 1, seq: 1, prompt: '', response: '开头没有新提问的后续。' },
  { turn: 3, seq: 3, prompt: '等待回答', response: '' },
  { turn: 7, seq: 7, prompt: '保留搜索吗？', response: '保留，输入 #12 仍然可以找到第 12 轮。' },
  { turn: 8, seq: 8, prompt: '', response: '第一次自动续写。' },
  { turn: 9, seq: 9, prompt: '   ', response: '第二次自动续写，包含复核关键字。' },
  { turn: 12, seq: 12, prompt: '检查视觉效果', response: '已改为圆角编号徽标。' },
  { turn: 13, seq: 13, prompt: null, response: '已改为可展开的后续子目录。' },
  { turn: 14, seq: 14, prompt: '', response: '' },
]
function renderView() {
  hookCursor = 0
  effectDependencies = []
  return slot.Component({ useProjection: () => mockOutline, t: (key, vars) => {
    const template = dictionaries()[key]
    assert.equal(typeof template, 'string', 'missing locale key: ' + key)
    return template.replace(/\{(\w+)\}/g, (_, name) => vars[name])
  } })
}
function collect(view) {
  const nodes = []
  function visit(node, seen) {
    if (Array.isArray(node)) { node.forEach(child => visit(child, seen)); return }
    if (node === null || node === undefined || typeof node !== 'object') return
    seen.push(node)
    visit(node.children, seen)
  }
  visit(view, nodes)
  return nodes
}
function text(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(text).join('')
  if (node === null || node === undefined || typeof node !== 'object') return ''
  if (typeof node.type === 'function') return ''
  return text(node.children || [])
}
const zhKeys = Object.keys(registeredLocales[0][1].zh).sort()
assert.deepEqual(Object.keys(registeredLocales[0][1].en).sort(), zhKeys, 'English dictionary mirrors all Chinese keys')

let view = renderView()
assert.equal(view.type, 'div')
assert.equal(view.props.className, 'dstoc')
function badgeTurns(nodes) {
  return nodes.filter(node => node.props.className === 'dstoc-turn').map(text)
}
function rowButtons(nodes) {
  return nodes.filter(node => node.type === 'button' && String(node.props.className).split(/\s+/).includes('dstoc-item'))
}
function toggleButtons(nodes) {
  return nodes.filter(node => node.type === 'button' && node.props.className === 'dstoc-toggle')
}
function control(nodes, className) {
  return nodes.find(node => node.props && node.props.className === className)
}
let nodes = collect(view)
assert.deepEqual(badgeTurns(nodes), ['12', '7', '3', '1'], 'follow-ups are folded by default; a leading orphan stays visible')
assert.ok(badgeTurns(nodes).every(value => /^\d+$/.test(value)), 'turn badges are plain numbers without a hash prefix')
assert.equal(control(nodes, 'dstoc-count').children.join(''), '共 8 轮', 'the count still includes folded follow-ups')
assert.equal(rowButtons(nodes)[0].props['aria-label'], '第 12 轮，跳到原文：检查视觉效果', 'turn labels retain the prompt for screen readers')
assert.equal(rowButtons(nodes)[2].props['aria-label'], '第 3 轮，跳到原文：等待回答')
assert.equal(rowButtons(nodes)[3].props['aria-label'], '第 1 轮，跳到原文：（无文字内容）', 'a leading orphan keeps the neutral empty label')
assert.ok(nodes.some(node => node.type === 'span' && node.props.className === 'dstoc-answer dstoc-answerPending' && text(node) === dictionaries().pendingAnswer), 'pending responses keep their dedicated state')
assert.ok(rowButtons(nodes).every(node => !String(node.props.className).includes('dstoc-itemChild')), 'no child cards render before expanding')
let toggles = toggleButtons(nodes)
assert.equal(toggles.length, 2, 'only prompts with hidden follow-ups get expanders')
const scrollBeforeExpand = effectDependencies.find(deps => Array.isArray(deps) && deps.includes('desc'))
assert.equal(scrollBeforeExpand?.length, 4, 'active-card scrolling depends on the transcript/filter/order, not the fold state')
assert.deepEqual(toggles.map(node => text(node)), ['2', '2'], 'expanders show the number of hidden follow-ups')
assert.deepEqual(toggles.map(node => node.props['aria-expanded']), ['false', 'false'])
assert.equal(toggles[0].props['aria-label'], '展开 2 条后续记录')
assert.equal(toggles[0].props['aria-controls'], 'dstoc-followups-12')

// Expand the newest prompt, check hierarchy and ordering, then fold it again.
toggles[0].props.onClick()
nodes = collect(renderView())
const scrollAfterExpand = effectDependencies.find(deps => Array.isArray(deps) && deps.includes('desc'))
assert.deepEqual(scrollAfterExpand, scrollBeforeExpand, 'expanding a group does not re-run the sidebar auto-scroll')
assert.deepEqual(badgeTurns(nodes), ['12', '7', '3', '1'], 'expanded follow-ups add no extra turn badges; only top-level prompts are numbered')
const children = nodes.filter(node => node.props.className === 'dstoc-item dstoc-itemChild')
assert.deepEqual(children.map(node => node.props['data-toc-turn']), [14, 13])
assert.deepEqual(children.map(text), [dictionaries().pendingAnswer, '已改为可展开的后续子目录。'], 'children show only their answer preview, with no follow-up heading or empty-text headline')
assert.ok(children.every(node => { const visible = node.children.filter(Boolean); return visible.length === 1 && visible[0].props.className.includes('dstoc-answer') }), 'child cards omit the heading row entirely')
assert.ok(children.every(node => node.props.title === undefined), 'child cards do not add a redundant tooltip heading')
assert.equal(children[0].props['aria-label'], '跳到后续记录：尚未生成最终回答', 'follow-up labels use their preview instead of repeating a turn number')
assert.ok(children.every(node => !/第\s*\d+\s*轮/.test(node.props['aria-label'])), 'children are never announced as numbered turns')
assert.ok(nodes.some(node => node.type === 'span' && node.props.className === 'dstoc-answer dstoc-answerPending' && text(node) === dictionaries().pendingAnswer), 'a follow-up without an answer keeps the pending state')
assert.deepEqual(toggleButtons(nodes).map(node => node.props['aria-expanded']), ['true', 'false'])
assert.equal(toggleButtons(nodes)[0].props['aria-label'], '收起 2 条后续记录')
const childrenList = nodes.find(node => node.type === 'ol' && node.props.className === 'dstoc-children')
assert.equal(childrenList.props.id, 'dstoc-followups-12')
assert.equal(childrenList.props['aria-label'], '第 12 轮之后的后续记录')
toggleButtons(nodes)[0].props.onClick()
nodes = collect(renderView())
const scrollAfterCollapse = effectDependencies.find(deps => Array.isArray(deps) && deps.includes('desc'))
assert.deepEqual(scrollAfterCollapse, scrollBeforeExpand, 'collapsing a group does not re-run the sidebar auto-scroll')
assert.deepEqual(badgeTurns(nodes), ['12', '7', '3', '1'], 'clicking again folds the children')

// Sort applies to top-level prompts and to siblings inside an expanded group.
control(nodes, 'dstoc-sort').props.onClick()
nodes = collect(renderView())
assert.deepEqual(badgeTurns(nodes), ['1', '3', '7', '12'], 'oldest-first sorts prompt groups by their own turn position')
toggleButtons(nodes)[0].props.onClick()
nodes = collect(renderView())
assert.deepEqual(badgeTurns(nodes), ['1', '3', '7', '12'], 'the oldest-first top-level numbering does not include follow-ups')
assert.deepEqual(nodes.filter(node => node.type === 'button' && String(node.props.className).includes('dstoc-itemChild')).map(node => node.props['data-toc-turn']), [8, 9], 'oldest-first also sorts an expanded group chronologically')

// A child-only match brings its parent as context and opens the group for the search.
control(nodes, 'dstoc-search').props.onChange({ target: { value: '复核' } })
nodes = collect(renderView())
assert.deepEqual(badgeTurns(nodes), ['7'], 'search keeps the parent numbered and its matching follow-up unnumbered')
assert.deepEqual(nodes.filter(node => node.type === 'button' && String(node.props.className).includes('dstoc-itemChild')).map(node => node.props['data-toc-turn']), [9], 'search shows only the matching child under its context parent')
assert.equal(control(nodes, 'dstoc-count').children.join(''), '匹配 1 / 8 轮', 'a context parent is not counted as a matching turn')
assert.ok(rowButtons(nodes)[0].props.className.includes('dstoc-itemContext'), 'the non-matching parent is marked as search context')
assert.equal(toggleButtons(nodes).length, 0, 'search reveals its matching children without a manual expander')
assert.equal(rowButtons(nodes)[1].props['aria-label'], '跳到后续记录：第二次自动续写，包含复核关键字。')
assert.ok(text(rowButtons(nodes)[1]).includes('第二次自动续写，包含复核关键字。'))
control(nodes, 'dstoc-clear').props.onClick()
nodes = collect(renderView())
assert.deepEqual(badgeTurns(nodes), ['1', '3', '7', '12'], 'clearing search restores the earlier manual expansion without numbering its children')
assert.deepEqual(nodes.filter(node => node.type === 'button' && String(node.props.className).includes('dstoc-itemChild')).map(node => node.props['data-toc-turn']), [8, 9])
assert.deepEqual(toggleButtons(nodes).map(node => node.props['aria-expanded']), ['true', 'false'])

// Existing turn-number search remains compatible with the # prefix.
control(nodes, 'dstoc-search').props.onChange({ target: { value: '#12' } })
nodes = collect(renderView())
assert.deepEqual(badgeTurns(nodes), ['7', '12'], '#12 matches both the literal response text and the turn badge')
assert.equal(control(nodes, 'dstoc-count').children.join(''), '匹配 2 / 8 轮')
control(nodes, 'dstoc-clear').props.onClick()
control(nodes, 'dstoc-search').props.onChange({ target: { value: '没有这个关键词' } })
nodes = collect(renderView())
assert.equal(control(nodes, 'dstoc-link').children.join(''), '清除筛选')

console.log('PASS: exports, locale, top-level badges, unnumbered follow-ups, collapsible tree, sorting, and search context')
console.log('guide order:', tab.guide[0].order, '| tab kind:', tab.kind, '| body:', slot.Component.name)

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
const React = appRequire('react')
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
console.log('PASS: client factory exports, right-sidebar registration, locale binding')
console.log('guide order:', tab.guide[0].order, '| tab kind:', tab.kind, '| body:', slot.Component.name)

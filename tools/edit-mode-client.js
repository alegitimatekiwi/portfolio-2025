// The Edit button and click-to-edit for the local preview. See edit-mode.js.
const clean = (s) => s.replace(/\s+/g, ' ').trim()
let on = false
let texts = {}
let editing = null
let textNode = null
let holdScrollUntil = 0

const style = document.createElement('style')
style.textContent = `
  #edit-bar { position: fixed; left: 16px; bottom: 16px; z-index: 10000; display: flex; gap: 8px; align-items: center; font: 500 14px/1.2 system-ui, sans-serif; cursor: auto; }
  #edit-bar button { background: #f5f2ea; color: #121414; border: 0; border-radius: 999px; padding: 10px 16px; font: inherit; cursor: pointer; box-shadow: 0 2px 12px rgb(0 0 0 / .4); }
  #edit-bar button:focus-visible { outline: 3px solid #60a5fa; outline-offset: 2px; }
  #edit-bar button[hidden], #edit-bar span:empty { display: none; }
  #edit-bar span { background: #1c1f1f; color: #fff; border: 1px solid #52525b; border-radius: 12px; padding: 9px 14px; max-width: min(60vw, 420px); }
  [data-can-edit] { outline: 1px dashed rgb(96 165 250 / .65) !important; outline-offset: 4px; cursor: text !important; }
  [data-can-edit]:hover { outline-color: #60a5fa !important; background: rgb(96 165 250 / .12); }
  [data-editing] { outline: 2px solid #60a5fa !important; }
`
const bar = document.createElement('div')
bar.id = 'edit-bar'
bar.innerHTML = '<button type="button" data-toggle>Edit text</button><button type="button" data-undo hidden>Undo</button><span role="status"></span>'
document.head.append(style)
document.body.append(bar)
const toggle = bar.querySelector('[data-toggle]')
const undo = bar.querySelector('[data-undo]')
const note = bar.querySelector('span')

const HELP = 'Click any outlined text. Enter saves, Esc cancels.'
let noteTimer
function say(text) {
  note.textContent = text
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => { note.textContent = on ? HELP : '' }, 4000)
}

async function call(name, data = {}) {
  const response = await fetch(`/__edit/${name}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  const result = await response.json()
  if (!response.ok) throw new Error(result.error)
  return result
}

// Pages scroll to the top when they load, and a save reloads part of the page.
const realScrollTo = window.scrollTo.bind(window)
window.scrollTo = (...args) => { if (Date.now() > holdScrollUntil) realScrollTo(...args) }

const plain = (el) => el.childNodes.length === 1 && el.firstChild.nodeType === Node.TEXT_NODE

// Which file this element's words are saved in. When the same words are in several
// files, the one that draws this part of the page wins.
function fileOf(el) {
  const text = clean(el.textContent)
  const uses = Object.hasOwn(texts, text) ? texts[text] : null
  if (!uses || !plain(el)) return null
  const files = Object.keys(uses)
  if (files.length === 1) return uses[files[0]] === 1 ? files[0] : null
  let fiber = el[Object.keys(el).find((k) => k.startsWith('__reactFiber$'))]
  for (; fiber; fiber = fiber.return) {
    const name = files.find((f) => f.replace(/\.jsx?$/, '') === fiber.type?.name)
    if (name) return uses[name] === 1 ? name : null
  }
  return null
}

function mark() {
  for (const el of document.querySelectorAll('#root *')) {
    if (el === editing) continue
    const can = on && fileOf(el) !== null
    if (can !== el.hasAttribute('data-can-edit')) el.toggleAttribute('data-can-edit', can)
  }
}
let markTimer
const markSoon = () => { clearTimeout(markTimer); markTimer = setTimeout(mark, 120) }
new MutationObserver(markSoon).observe(document.getElementById('root'), { childList: true, subtree: true, characterData: true })

async function refresh() {
  const result = await call('texts')
  texts = result.texts
  undo.hidden = !on || !result.canUndo
  mark()
}

function start(el) {
  editing = el
  textNode = el.firstChild
  el.dataset.file = fileOf(el)
  el.dataset.before = el.textContent
  el.toggleAttribute('data-editing', true)
  el.contentEditable = 'plaintext-only'
  el.focus()
}

// React keeps track of its own text node, so give that one back unchanged.
function restore(el, text) {
  textNode.data = text
  el.replaceChildren(textNode)
}

async function finish(save) {
  const el = editing
  if (!el) return
  editing = null
  const { before, file } = el.dataset
  const after = clean(el.textContent)
  el.removeAttribute('contenteditable')
  el.removeAttribute('data-editing')
  delete el.dataset.before
  delete el.dataset.file
  if (!save || after === clean(before)) { restore(el, before); return }
  try {
    holdScrollUntil = Date.now() + 1500
    restore(el, before)
    const { others } = await call('save', { from: before, to: after, file })
    say(others.length ? `Saved here. The same words are also on ${others.some((f) => /Project|Internship/.test(f)) ? 'another page' : 'the home page'}, so change them there too.` : 'Saved')
    await refresh()
  } catch (error) { say(error.message) }
}

toggle.addEventListener('click', async () => {
  await finish(true)
  on = !on
  toggle.textContent = on ? 'Done editing' : 'Edit text'
  note.textContent = on ? HELP : ''
  try { await refresh() } catch (error) { say(error.message) }
})
undo.addEventListener('click', async () => {
  try {
    holdScrollUntil = Date.now() + 1500
    const { file } = await call('undo')
    say(`Undid the last change in ${file}`)
    await refresh()
  } catch (error) { say(error.message) }
})

// While editing, a click picks text instead of following links.
document.addEventListener('click', (event) => {
  if (!on || bar.contains(event.target)) return
  event.preventDefault()
  event.stopPropagation()
  if (editing?.contains(event.target)) return
  finish(true)
  const el = event.target.closest('[data-can-edit]')
  if (el) start(el)
  else if (event.target.nodeType === 1 && clean(event.target.textContent) && event.target.textContent.length < 600) {
    say(Object.hasOwn(texts, clean(event.target.textContent)) ? 'This text is used in more than one place. Ask Claude to change it.' : "This part can't be edited here. Ask Claude to change it.")
  }
}, true)
document.addEventListener('focusout', (event) => { if (event.target === editing) finish(true) }, true)
document.addEventListener('keydown', (event) => {
  if (!editing) return
  event.stopPropagation()
  if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); finish(true) }
  if (event.key === 'Escape') { event.preventDefault(); finish(false) }
}, true)

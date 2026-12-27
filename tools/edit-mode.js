/*
  EDIT MODE (local preview only)
  Lets Elaine click a sentence in the preview, retype it, and save it to the
  source file. "apply: serve" keeps all of this out of the published site.
*/
import fs from 'node:fs'
import path from 'node:path'
import { parse } from '@babel/parser'

const SKIP_KEYS = new Set(['id', 'link', 'href', 'to', 'src', 'image', 'className', 'position', 'hover', 'type', 'key', 'path', 'target', 'rel', 'style'])
const clean = (s) => s.replace(/\s+/g, ' ').trim()

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => {
    const full = path.join(dir, f.name)
    return f.isDirectory() ? sourceFiles(full) : /\.jsx?$/.test(f.name) ? [full] : []
  })
}

// Every piece of visible text in one file, with its place in the code.
export function findTexts(code) {
  const found = []
  const add = (node, kind) => {
    const text = clean(node.value)
    if (/[\p{L}\p{N}]/u.test(text)) found.push({ text, kind, start: node.start, end: node.end })
  }
  const visit = (node, parent, key) => {
    if (!node || typeof node.type !== 'string') return
    if (node.type === 'JSXText') add(node, 'jsx')
    if (node.type === 'StringLiteral') {
      const property = parent.type === 'ObjectProperty' && key === 'value' && !SKIP_KEYS.has(parent.key.name ?? parent.key.value)
      const attribute = parent.type === 'JSXAttribute' && ['title', 'caption', 'label'].includes(parent.name.name)
      if (attribute) add(node, 'attribute')
      else if (property || parent.type === 'ArrayExpression' || parent.type === 'JSXExpressionContainer') add(node, 'string')
    }
    for (const k of Object.keys(node)) {
      if (k === 'loc' || k.endsWith('Comments')) continue
      const child = node[k]
      if (Array.isArray(child)) child.forEach((c) => visit(c, node, k))
      else if (child && typeof child === 'object') visit(child, node, k)
    }
  }
  visit(parse(code, { sourceType: 'module', plugins: ['jsx'] }).program, null, null)
  return found
}

function wrap(text, indent) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const last = lines.length - 1
    if (lines[last] && (indent + lines[last] + ' ' + word).length > 120) lines.push(word)
    else lines[last] += (lines[last] ? ' ' : '') + word
  }
  return lines.join('\n' + indent)
}

// The code with one piece of text swapped, written so the code still works.
export function replaceText(code, spot, next) {
  const raw = code.slice(spot.start, spot.end)
  let out
  if (spot.kind === 'jsx') {
    const before = raw.match(/^\s*/)[0]
    const after = raw.match(/\s*$/)[0]
    const names = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;', "'": '&rsquo;', '’': '&rsquo;' }
    const safe = next.replace(/[&<>{}'’]/g, (c) => names[c])
    out = before + (before.includes('\n') ? wrap(safe, before.slice(before.lastIndexOf('\n') + 1)) : safe) + after
  } else if (spot.kind === 'attribute') {
    out = '"' + next.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"'
  } else {
    out = JSON.stringify(next)
  }
  const result = code.slice(0, spot.start) + out + code.slice(spot.end)
  if (!findTexts(result).some((t) => t.start === spot.start && t.text.replace(/’/g, "'") === next.replace(/’/g, "'"))) throw new Error('That text could not be saved safely, so nothing changed.')
  return result
}

export default function editMode() {
  const history = []
  let src
  const allTexts = () => sourceFiles(src).flatMap((file) => findTexts(fs.readFileSync(file, 'utf8')).map((t) => ({ ...t, file })))

  const actions = {
    texts() {
      // text -> { file name: times used }
      const texts = {}
      for (const { text, file } of allTexts()) {
        const uses = (texts[text] ??= {})
        const name = path.basename(file)
        uses[name] = (uses[name] ?? 0) + 1
      }
      return { texts, canUndo: history.length > 0 }
    },
    save({ from, to, file: name }) {
      const next = clean(String(to ?? ''))
      if (!next) throw new Error("Empty text isn't saved. Ask Claude to remove a whole piece.")
      const same = allTexts().filter((t) => t.text === clean(String(from ?? '')))
      const spots = same.filter((t) => path.basename(t.file) === name)
      if (spots.length !== 1) throw new Error(spots.length ? 'This text is used in more than one place. Ask Claude to change it.' : "I couldn't find this text in your files. Refresh and try again.")
      const { file } = spots[0]
      const before = fs.readFileSync(file, 'utf8')
      const after = replaceText(before, spots[0], next)
      fs.writeFileSync(file, after)
      history.push({ file, before, after })
      return { file: name, others: [...new Set(same.map((t) => path.basename(t.file)))].filter((f) => f !== name) }
    },
    undo() {
      const last = history.at(-1)
      if (!last) throw new Error('Nothing to undo.')
      if (fs.readFileSync(last.file, 'utf8') !== last.after) throw new Error('That file changed since your edit, so I left it alone.')
      fs.writeFileSync(last.file, last.before)
      history.pop()
      return { file: path.basename(last.file), canUndo: history.length > 0 }
    },
  }

  return {
    name: 'edit-mode',
    apply: 'serve',
    configResolved(config) { src = path.join(config.root, 'src') },
    transformIndexHtml: () => [{ tag: 'script', attrs: { type: 'module', src: '/tools/edit-mode-client.js' }, injectTo: 'body' }],
    configureServer(server) {
      server.middlewares.use('/__edit', (req, res) => {
        const reply = (status, data) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)) }
        const name = req.url.replace(/^\/|\?.*$/g, '')
        // Only this preview's own pages, on this computer, may use it.
        const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host ?? '')
        const own = req.headers.origin === `http://${req.headers.host}` && req.headers['content-type'] === 'application/json'
        if (!local || !own || req.method !== 'POST' || !Object.hasOwn(actions, name)) return reply(403, { error: 'Not allowed.' })
        let body = ''
        req.on('data', (chunk) => { body += chunk; if (body.length > 1e5) req.destroy() })
        req.on('end', () => {
          try { reply(200, actions[name](JSON.parse(body || '{}'))) } catch (error) { reply(400, { error: error.message }) }
        })
      })
    },
  }
}

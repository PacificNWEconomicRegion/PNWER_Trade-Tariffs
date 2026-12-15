// PNWER asked for no em dashes anywhere: site text, data, docs and pipeline output. This scans the repo so CI fails if one appears.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

const EM = String.fromCharCode(0x2014)
const ESCAPED = '\\' + 'u2014'
const ROOT = join(import.meta.dirname, '..', '..')
const PLACES = ['prototype/src', 'prototype/public', 'prototype/scripts', 'prototype/tests', 'prototype/index.html', 'prototype/README.md', 'pipeline', 'docs', 'README.md', '.github']
const SKIP = new Set(['node_modules', '.cache', '__pycache__', 'dist', '.git'])
const TEXT = new Set(['.ts', '.tsx', '.js', '.json', '.css', '.html', '.md', '.py', '.yml', '.yaml', '.sh', '.csv', '.txt', '.svg'])

function files(path: string): string[] {
  let st
  try {
    st = statSync(path)
  } catch {
    return []
  }
  if (st.isFile()) return TEXT.has(extname(path)) ? [path] : []
  return readdirSync(path).filter((n) => !SKIP.has(n)).flatMap((n) => files(join(path, n)))
}

test('no em dashes anywhere in the site, data, docs or pipeline', () => {
  const found = PLACES.flatMap((p) => files(join(ROOT, p)))
    .filter((f) => {
      const text = readFileSync(f, 'utf8')
      return text.includes(EM) || text.toLowerCase().includes(ESCAPED)
    })
    .map((f) => relative(ROOT, f))
  assert.deepEqual(found, [], `Em dashes found in: ${found.join(', ')}. Use a comma, a colon or "n/a" instead.`)
})

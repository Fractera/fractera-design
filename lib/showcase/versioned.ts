// @local — a stylesheet of public/ under its content hash (core task «optimization» e, 2026-12-12): the home's how.css and home.css and
// the shell's shell.css are cached a day, so a changed file must be a new address.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// The element's folder: the standalone server moves into `.next/standalone`, ELEMENT_DIR names the real one (lib/page-tree.ts).
const PUBLIC = join(process.env.ELEMENT_DIR?.trim() || process.cwd(), 'public')

const versions = new Map<string, string>()
/** `/home/how.css` → `/home/how.css?v=<8 chars of its content hash>`: a changed file is a new address, so a day's cache never holds it. */
export function versioned(path: string): string {
  let v = versions.get(path)
  if (v === undefined) {
    try { v = createHash('sha1').update(readFileSync(join(PUBLIC, path))).digest('hex').slice(0, 8) } catch { v = '' }
    versions.set(path, v)
  }
  return v ? `${path}?v=${v}` : path
}

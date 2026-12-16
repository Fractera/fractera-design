// node scripts/public-face.test.mjs — core step 925 (Roma, Telegram 4442, 4443, 2026-12-07): a native element's public page has no
// header, no sign-in and no project footer — only the Fractera mark; the protected and guest layers keep the full shell.
// Read as text (layouts are server files of Next); a negative control for each rule.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const read = (p) => readFileSync(join(ROOT, p), 'utf8')
const code = (s) => s.replace(/\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
let n = 0
const t = (name, fn) => { fn(); n++; console.log(`  ✓ ${name}`) }

const root = code(read('app/[lang]/layout.tsx'))
const pub = code(read('app/[lang]/(publicLayer)/layout.tsx'))
const prot = code(read('app/[lang]/(protectedLayer)/layout.tsx'))
const guest = code(read('app/[lang]/(guestLayer)/guest/layout.tsx'))
const footer = code(read('components/shell/project-footer.tsx'))

t('the language layout draws neither the header nor the footer', () => {
  assert.doesNotMatch(root, /<TopMenu\b/)
  assert.doesNotMatch(root, /<FooterMenu\b/)
})
// Step 3-11 of this showcase (the core's task for Roma's approved home, 2026-12-12): the public layer draws the template's header and
// footer from `lib/showcase/shell.ts` — fractera.ai's links, Sign in to fractera.ai's own sign-in. What 925 guards stays guarded: no
// account of this element (no AccountButton, `account: null`), no project menu (`TopMenu`), the full footer ends with the Fractera mark.
const shell = read('lib/showcase/shell.ts')
t('the public layer: no account of this element; a header only as the showcase\'s, with fractera.ai\'s sign-in', () => {
  assert.doesNotMatch(pub, /<TopMenu\b|AccountButton/)
  if (/ProjectHeader/.test(pub)) {
    assert.match(pub, /<ProjectHeader\s+data=\{data\}/)
    assert.match(pub, /const data = showcaseShell\(lang\)/)
    assert.match(shell, /account: null/)
    assert.doesNotMatch(pub, /rightSlot|SIGN_IN|\/login/) // 3-22: no sign-in button in the header
    assert.doesNotMatch(shell, /SIGN_IN|\/login/)
    assert.match(shell, /PROJECT = "https:\/\/fractera\.ai"/)
    assert.match(pub, /<ProjectFooter data=\{data\}/)
  } else assert.match(pub, /<FooterMenu lang=\{lang\} bare \/>/)
})
t('negative: a header with this element\'s account is refused', () => {
  const bad = pub.replace('<ProjectHeader data={data} />', '<ProjectHeader data={data} rightSlot={<AccountButton />} />')
  assert.throws(() => assert.doesNotMatch(bad, /<TopMenu\b|AccountButton/))
  const signIn = pub.replace('<ProjectHeader data={data} />', '<ProjectHeader data={data} rightSlot={<a href="/login">Sign in</a>} />')
  assert.throws(() => assert.doesNotMatch(signIn, /rightSlot|SIGN_IN|\/login/))
  const own = shell.replace('account: null', 'account: base.account')
  assert.throws(() => assert.match(own, /account: null/))
})
t('the protected layer and the guest branch keep the full header and footer', () => {
  for (const [name, s] of [['protected', prot], ['guest', guest]]) {
    assert.match(s, /<TopMenu lang=\{lang\} \/>/, name)
    assert.match(s, /<FooterMenu lang=\{lang\} \/>/, name)
  }
})
t('the bare footer is the mark alone; the full footer ends with the same mark', () => {
  assert.match(footer, /if \(bare\) return <footer[^>]*>\{fracteraMark\}<\/footer>/)
  assert.match(footer, /\{fracteraMark\}\n\s*<\/footer>/)
  assert.equal((footer.match(/Powered by Fractera/g) ?? []).length, 1, 'one copy of the mark')
})
console.log(`public-face: ${n} passed`)

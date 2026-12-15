import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { pilots } from '../src/data/pilots.js'
import { BRAND_DARK, BRAND_ORANGE } from '../src/constants/brandColors.js'
import tailwindConfig from '../tailwind.config.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (path) => readFileSync(join(root, path), 'utf8')
const es = JSON.parse(read('src/locales/es.json'))
const en = JSON.parse(read('src/locales/en.json'))

function compareTranslations(left, right, path = '') {
  assert.equal(typeof left, typeof right, `Translation type mismatch: ${path}`)
  assert.equal(Array.isArray(left), Array.isArray(right), `Translation shape mismatch: ${path}`)
  if (typeof left === 'string') {
    const placeholders = (text) => [...text.matchAll(/\{\{(\w+)\}\}/g)].map((match) => match[1]).sort()
    assert.deepEqual(placeholders(left), placeholders(right), `Placeholder mismatch: ${path}`)
    assert.ok(left.trim() && right.trim(), `Empty translation: ${path}`)
    return
  }
  assert.deepEqual(Object.keys(left).sort(), Object.keys(right).sort(), `Translation keys mismatch: ${path}`)
  for (const key of Object.keys(left)) compareTranslations(left[key], right[key], `${path}.${key}`)
}

compareTranslations(es, en)
assert.deepEqual(es.catalog.games.map((game) => game.title), en.catalog.games.map((game) => game.title))
const catalogEntries = [...read('src/components/Catalog.jsx').matchAll(/\{\s*index:\s*(\d+),\s*image:\s*'([^']+)'([^}]*)\}/g)]
assert.equal(catalogEntries.length, es.catalog.games.length, 'Every translated game must have a catalog card')
assert.equal(new Set(catalogEntries.map((entry) => entry[1])).size, catalogEntries.length, 'Catalog indexes must be unique')
for (const [, index, , options] of catalogEntries) {
  const game = es.catalog.games[Number(index)]
  assert.ok(game, `Invalid catalog index: ${index}`)
  if (/previewType:\s*null/.test(options)) {
    assert.equal(game.title, 'IMPOSTOR', 'Only IMPOSTOR currently lacks a public demo')
  } else {
    assert.equal(options.match(/previewType:\s*'([^']+)'/)?.[1], game.title, `Wrong preview for ${game.title}`)
  }
}
assert.ok(es.catalog.games.some((game) => game.title === 'BASKET'), 'BASKET must be available in the catalog')
for (const title of ['DRIVE', 'IMPOSTOR']) {
  assert.ok(es.catalog.games.some((game) => game.title === title), `${title} must be available in the catalog`)
}
const heroColumns = JSON.parse(read('src/components/Hero.jsx').match(/const GAME_COLUMNS = (\[[\s\S]*?\n\])/)[1]
  .replaceAll("'", '"').replace(/,\s*([\]}])/g, '$1'))
assert.deepEqual([...new Set(heroColumns.flat())].sort(), ['ruleta', 'drive', 'basket', 't1mer', 'empareja2', 'stack'].sort())
for (const name of new Set(heroColumns.flat())) {
  assert.ok(existsSync(join(root, 'public/images/games', `${name}.webp`)), `Missing hero screenshot: ${name}`)
}
assert.equal(es.howItWorks.activation.options.length, 4)
assert.ok(!read('src/components/HowItWorks.jsx').includes('copy.steps'), 'The three-step introduction must remain hidden')
assert.deepEqual(Object.keys(es.dataValue.features).sort(), ['registration', 'crm', 'questionnaire', 'analytics', 'rewards'].sort())
const appSource = read('src/App.jsx')
assert.ok(appSource.indexOf('<HowItWorks />') < appSource.indexOf('<Catalog />'))
assert.ok(appSource.indexOf('<Catalog />') < appSource.indexOf('<DataValue />'))
assert.ok(appSource.indexOf('<DataValue />') < appSource.indexOf('<Contact />'))
assert.ok(!appSource.includes('<ClientLogos />'), 'The pilot section must remain hidden for now')
const catalogSource = read('src/components/Catalog.jsx')
assert.ok(catalogSource.includes('GAMES.map(') && !catalogSource.includes('GAMES.filter('), 'All games must appear in one rail')
assert.ok(catalogSource.includes('overflow-x-auto') && catalogSource.includes('shrink-0'), 'Catalog must scroll horizontally')

for (const pilot of pilots) {
  for (const asset of [pilot.logo, ...pilot.photos.map((photo) => `/clients/${pilot.id}/${photo}`)]) {
    assert.ok(existsSync(join(root, 'public', asset.slice(1))), `Missing pilot asset: ${asset}`)
  }
  assert.ok(es.clientLogos.pilots[pilot.id] && en.clientLogos.pilots[pilot.id])
}

const components = readdirSync(join(root, 'src/components')).filter((name) => name.endsWith('.jsx'))
for (const component of components) {
  const source = read(`src/components/${component}`)
  for (const [, asset] of source.matchAll(/['"](\/(?:images|clients)\/[^'"`]+)['"]/g)) {
    assert.ok(existsSync(join(root, 'public', asset.slice(1))), `Missing asset in ${component}: ${asset}`)
  }
  for (const [, image, extension = 'webp'] of source.matchAll(/image: '([^']+)'(?:,\s*extension:\s*'([^']+)')?/g)) {
    assert.ok(existsSync(join(root, 'public/images', `${image}.${extension}`)), `Missing game image: ${image}.${extension}`)
  }
  for (const [, key] of source.matchAll(/\bt\('([a-zA-Z]+\.[a-zA-Z.]+)'/g)) {
    assert.equal(typeof key.split('.').reduce((value, part) => value?.[part], es), 'string', `Missing translation in ${component}: ${key}`)
  }
}

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map((part) => {
    const value = parseInt(part, 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (light + 0.05) / (dark + 0.05)
}

assert.ok(contrast(BRAND_DARK, BRAND_ORANGE) >= 4.5, 'CTA contrast must meet WCAG AA')
const palette = tailwindConfig.theme.extend.colors.brand
for (const background of [palette.paper, palette.surface, palette.raised]) {
  for (const foreground of [palette.ink, palette.muted, palette.accent]) {
    assert.ok(contrast(foreground, background) >= 4.5, `Insufficient light theme contrast: ${foreground} on ${background}`)
  }
}
console.log('Website checks passed: translations, placeholders, content shape, assets and palette contrast.')

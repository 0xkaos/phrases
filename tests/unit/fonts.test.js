import assert from 'node:assert/strict'
import test from 'node:test'
import { DEFAULT_HEBREW_FONT, getHebrewFont, HEBREW_FONTS } from '../../src/fonts.js'

test('the Verbs study fonts are available with a sans default', () => {
  assert.deepEqual(HEBREW_FONTS.map(font => font.name), [
    'Noto Serif', 'Noto Sans', 'Dorian', 'Dana Yad', 'Gveret Levin',
  ])
  assert.equal(getHebrewFont(DEFAULT_HEBREW_FONT).id, 'NotoSans')
  for (const font of HEBREW_FONTS) assert.equal(getHebrewFont(font.id), font)
})

test('existing reader preferences migrate within the same style', () => {
  assert.equal(getHebrewFont('sans').id, 'NotoSans')
  assert.equal(getHebrewFont('serif').id, 'NotoSerif')
  assert.equal(getHebrewFont('script').id, 'DanaYad')
})

test('invalid or stale saved font choices safely use the default', () => {
  for (const value of [null, undefined, '', 'old-font', 'constructor', 'serif; color: red', {}]) {
    assert.equal(getHebrewFont(value).id, DEFAULT_HEBREW_FONT)
  }
})

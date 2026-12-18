import assert from 'node:assert/strict'
import test from 'node:test'
import game from './load-game.js'

test('classic setup offers a different set of fabrics for each body', () => {
  const { run } = game.loadGame()
  assert.match(run("lookTab = 'outfit'; lookPicker()"), /Aso Oke/)
  assert.match(run('lookPicker()'), /Woven one-shoulder cut/)
  assert.match(run('lookPicker()'), /Outfit colour/)
  assert.doesNotMatch(run('lookPicker()'), /Adire/)
  const male = run("setup.av.body = 'm'; lookPicker()")
  assert.match(male, /Linen/)
  assert.match(male, /Adire/)
  assert.match(male, /Indigo-dyed tunic/)
  assert.doesNotMatch(male, /Satin/)
})

test('classic weekly game restores a tailored look from the existing save', () => {
  const { run, store } = game.loadGame()
  run("S = newState('Ada', 'enugu', 'hustler', AV_SKINS[2], 'custom'); S.av = { ...AV_DEFAULT, outfit: 'satin' }; save()")
  const { run: restored } = game.loadGame({ store })
  assert.equal(restored('avOf(S).outfit'), 'satin')
  assert.match(restored('playerFace()'), /<linearGradient id="a\d+t"/)
  assert.match(restored('wardrobeOpen = true; board()'), /id="weekly-wardrobe"/)
  assert.match(restored('board()'), /data-act="wear" data-k="outfit" data-v="satin" aria-pressed="true"/)
})

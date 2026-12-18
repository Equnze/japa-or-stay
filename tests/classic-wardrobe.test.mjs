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

test('weekly status uses the active city and recalculates both checklists', () => {
  const { run } = game.loadGame()
  const first = run("S = newState('Ada', 'enugu', 'hustler', AV_SKINS[2], 'custom'); board()")
  assert.match(first, /Ada in Enugu/)
  assert.match(first, /japa\/enugu\.webp/)
  assert.match(first, /₦200,000/)
  assert.match(first, /aria-label="Energy" aria-valuenow="80"/)
  assert.match(first, /0\/4 done/)
  const progressed = run('S.passport = true; S.community = 65; board()')
  assert.equal((progressed.match(/1\/4 done/g) || []).length, 2)
  assert.match(progressed, /International passport — complete/)
  assert.match(progressed, /Community 60\+ — complete/)
})

test('classic planner displays all 21 blocks and reflects the selected cards', () => {
  const { run } = game.loadGame()
  const open = run("S = newState('Ada', 'enugu', 'hustler', AV_SKINS[2], 'custom'); S.hand = []; planView()")
  assert.match(open, /<strong>21<\/strong> time blocks left/)
  assert.match(open, /0 \/ 21 used/)
  assert.equal((open.match(/<i class="">/g) || []).length, 21)
  const picked = run("const key = Object.keys(CARDS).find(k => CARDS[k].blocks === 4); S.hand = [key]; S.picked = [key]; planView()")
  assert.match(picked, /<strong>17<\/strong> time blocks left/)
  assert.match(picked, /4 \/ 21 used/)
  assert.equal((picked.match(/<i class="used">/g) || []).length, 4)
})

test('Life happens shows choice effects, then the actual outcome and journal record', () => {
  const { run } = game.loadGame()
  const event = run("S = newState('Ada', 'enugu', 'hustler', AV_SKINS[2], 'custom'); S.phase = 'life'; S.queue = [{ id: 'y_giving', p: { amt: 9000 } }]; lifeView()")
  assert.match(event, /Harvest and giving season/)
  assert.match(event, /What will you do\?/)
  assert.match(event, /\+10 community, \+5 mood/)
  const outcome = run('choose(0); lifeView()')
  assert.match(outcome, /What your choice did/)
  assert.match(outcome, /Your name was read out with thanks/)
  assert.match(outcome, /Go to settle up/)
  assert.equal(run('S.money'), 191000)
  assert.match(run('logView()'), /Harvest and giving season/)
  assert.match(run("for (let i = 0; i < 5; i++) log('Played an action'); logView()"), /Earlier entries \(2\)/)
})

test('settle-up reconciles its receipt totals and labels the next step', () => {
  const { run } = game.loadGame()
  const receipt = run("S = newState('Ada', 'enugu', 'hustler', AV_SKINS[2], 'custom'); S.phase = 'settle'; S.ledger = { lines: [['Pay', 20000], ['Rent', -10800], ['Food', -9000], ['Transport', -4500]], inf: .38, fxUp: false }; settleView()")
  assert.match(receipt, /Money in<\/dt><dd[^>]*>₦20,000/)
  assert.match(receipt, /Costs & deductions<\/dt><dd[^>]*>₦24,300/)
  assert.match(receipt, /Net this settle-up<\/dt><dd[^>]*>[-−]₦4,300/)
  assert.match(receipt, /Start Week 2/)
  assert.match(run('S.week = lastWeek(); settleView()'), /See your ending/)
  assert.match(run("S.abroad = {}; S.ledger = { lines: [['Rent', -40]], abroad: true, inf: .1, fxUp: true }; settleView()"), /Net this settle-up<\/dt><dd[^>]*>[-−]\$40/)
})

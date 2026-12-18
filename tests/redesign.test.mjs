import assert from 'node:assert/strict'
import test from 'node:test'
import { avatarName, defaultPlayer, endGame, eventFor, fabrics, finishWeek, hairs, newGame, timeOfDay, transaction, upgradeTimeBudget, useAction, visa, WEEKLY_BLOCKS } from '../src/game.ts'
import { existsSync } from 'node:fs'
import { womenswear, womenswearHair } from '../src/game.ts'

test('all three womenswear outfits save and render with any of the three new hairstyles', () => {
  const sprites = new Set()
  for (const look of womenswear) for (const hair of womenswearHair.keys()) {
    const { player } = JSON.parse(JSON.stringify(newGame({ ...defaultPlayer, gender: 'Female', womenswear: look.id, womenswearHair: hair })))
    const sprite = avatarName(player)
    sprites.add(sprite)
    assert.ok(existsSync(new URL(`../public/japa/${sprite}.webp`, import.meta.url)))
    assert.equal(avatarName({ ...player, gender: 'Male' }), 'avatar-0')
  }
  assert.equal(sprites.size, 9)
})

test('the opening preview and a new run have distinct starting states', () => {
  const demo = newGame(defaultPlayer, true)
  assert.equal(demo.week, 37)
  assert.equal(demo.cash, 1240000)
  assert.equal(demo.stats[1], 62)
  assert.equal(newGame().week, 1)
  assert.equal(demo.blocks, 21)
  assert.equal(newGame().blocks, 21)
})

test('both avatar choices support every hairstyle and older saves keep their original look', () => {
  for (const gender of ['Male', 'Female', undefined]) {
    for (const hair of hairs.keys()) {
      const game = newGame({ ...defaultPlayer, gender, hair })
      const player = JSON.parse(JSON.stringify(game)).player
      const sprite = avatarName(player)
      assert.equal(sprite, gender === 'Female' ? `avatar-female-${hair}` : `avatar-${hair}`)
      assert.ok(existsSync(new URL(`../public/japa/${sprite}.webp`, import.meta.url)))
    }
  }
})

test('actions spend time and affect the shared ledger; Enugu gets a hustle bonus', () => {
  const game = newGame({ ...defaultPlayer, city: 2 })
  const next = useAction(game, 1)
  assert.equal(next.cash - game.cash, 42000)
  assert.equal(next.blocks, 20)
  assert.deepEqual(next.ledger.at(-1), { week: 1, label: 'Hustle', amount: 42000 })
  assert.equal(useAction({ ...next, blocks: 0 }, 0).cash, next.cash)
})

test('tailored fabrics persist with the player and have distinct artwork', () => {
  const sprites = new Set()
  for (const [gender, choices] of Object.entries(fabrics)) {
    for (const fabric of choices) {
      const { player } = JSON.parse(JSON.stringify(newGame({ ...defaultPlayer, gender, fabric: fabric.id })))
      const sprite = avatarName(player)
      assert.equal(sprite, fabric.sprite)
      assert.ok(existsSync(new URL(`../public/japa/${sprite}.webp`, import.meta.url)))
      sprites.add(sprite)
    }
  }
  assert.equal(sprites.size, 6)
  assert.equal(avatarName({ ...defaultPlayer, gender: 'Female', fabric: 'linen' }), 'avatar-female-0')
})

test('homepage traits change actions and events in the new run', () => {
  const player = trait => newGame({ ...defaultPlayer, trait })
  const hustler = player('hustler')
  assert.equal(useAction(hustler, 1).cash - hustler.cash, 40000)
  const book = player('book')
  assert.equal(useAction(book, 2).pull - book.pull, 4.5)
  const family = player('family')
  assert.equal(useAction(family, 3).stats[3] - family.stats[3], 18)
  const talker = player('talk')
  assert.equal(finishWeek({ ...talker, event: 'rent' }, 0).ledger[0].amount, -10000)
  const owambe = player('owambe')
  assert.equal(finishWeek({ ...owambe, event: 'owambe' }, 1).stats[4] - owambe.stats[4], 18)
  const cruise = player('cruise')
  assert.equal(finishWeek({ ...cruise, event: 'audition' }, 1).stats[4] - cruise.stats[4], 14)
})

test('visa steps consume cash and time once and stop after approval', () => {
  const start = newGame()
  let game = { ...start, cash: 500000 }
  for (const step of visa) {
    const next = useAction({ ...game, blocks: WEEKLY_BLOCKS }, 5)
    assert.equal(game.cash - next.cash, step.cost)
    assert.equal(next.blocks, 19)
    game = next
  }
  assert.equal(game.visa, 4)
  assert.equal(useAction(game, 5), game)
})

test('weekly bills, repayments, stats and memories reconcile before advancing', () => {
  const opening = newGame()
  const game = transaction({ ...opening, rentDue: 1, debt: 50000, payment: 15000 }, 45000, 'Loans')
  assert.equal(eventFor(game), 'rent')
  const next = finishWeek({ ...game, event: 'rent' }, 1)
  assert.equal(next.debt, 35000)
  assert.equal(next.week, 2)
  assert.equal(next.blocks, 21)
  assert.equal(next.rentDue, 14)
  assert.equal(next.history.at(-1).cash, next.cash)
  assert.equal(next.memories[0].week, 1)
  assert.equal(next.cash, opening.cash + next.ledger.reduce((sum, entry) => sum + entry.amount, 0))
})

test('older saves keep time already spent and the skyline follows the new budget', () => {
  const legacy = { ...newGame(), blocks: 4 }
  delete legacy.blockLimit
  const upgraded = upgradeTimeBudget(legacy)
  assert.equal(upgraded.blocks, 19)
  assert.equal(upgradeTimeBudget(upgraded).blocks, 19)
  assert.deepEqual([21, 10, 3, 0].map(timeOfDay), ['Day', 'Evening', 'Night', 'Night'])
})

test('a full run resolves exactly 104 weeks before the final decision', () => {
  let game = newGame()
  for (let week = 1; week <= 104; week++) {
    assert.equal(game.week, week)
    game = useAction(useAction(game, 0), 4)
    game = finishWeek({ ...game, event: eventFor(game) }, 1)
    assert.ok(game.stats.every(score => score >= 0 && score <= 100))
  }
  assert.equal(game.history.length, 104)
  assert.equal(game.phase, 'settle')
  const result = endGame(game, 'Stay')
  assert.equal(result.phase, 'end')
  assert.equal(result.history.length, 104)
})

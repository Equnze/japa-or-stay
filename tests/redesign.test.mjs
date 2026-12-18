import assert from 'node:assert/strict'
import test from 'node:test'
import { defaultPlayer, endGame, eventFor, finishWeek, newGame, transaction, useAction, visa } from '../src/game.ts'

test('the opening preview and a new run have distinct starting states', () => {
  const demo = newGame(defaultPlayer, true)
  assert.equal(demo.week, 37)
  assert.equal(demo.cash, 1240000)
  assert.equal(demo.stats[1], 62)
  assert.equal(newGame().week, 1)
})

test('actions spend time and affect the shared ledger; Enugu gets a hustle bonus', () => {
  const game = newGame({ ...defaultPlayer, city: 2 })
  const next = useAction(game, 1)
  assert.equal(next.cash - game.cash, 42000)
  assert.equal(next.blocks, 5)
  assert.deepEqual(next.ledger.at(-1), { week: 1, label: 'Hustle', amount: 42000 })
  assert.equal(useAction({ ...next, blocks: 0 }, 0).cash, next.cash)
})

test('visa steps consume cash and time once and stop after approval', () => {
  const start = newGame()
  let game = { ...start, cash: 500000 }
  for (const step of visa) {
    const next = useAction({ ...game, blocks: 6 }, 5)
    assert.equal(game.cash - next.cash, step.cost)
    assert.equal(next.blocks, 4)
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
  assert.equal(next.rentDue, 14)
  assert.equal(next.history.at(-1).cash, next.cash)
  assert.equal(next.memories[0].week, 1)
  assert.equal(next.cash, opening.cash + next.ledger.reduce((sum, entry) => sum + entry.amount, 0))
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

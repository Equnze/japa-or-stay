export const cities = [
  { id: 'lagos', name: 'Lagos', friend: 'Bisi', face: 1, weather: 'Golden hour', pg: 'Lagos no dey carry last.', line: 'Life in Lagos', detail: 'Danfo bells, lagoon breeze, and a market that never sleeps.', cost: 18200 },
  { id: 'kano', name: 'Kano', friend: 'Musa', face: 2, weather: 'Harmattan', pg: 'Small small, we go reach.', line: 'Life in Kano', detail: 'Red-earth gates, indigo dye pits, and Kurmi market.', cost: 12400 },
  { id: 'enugu', name: 'Enugu', friend: 'Amaka', face: 3, weather: 'Hill mist', pg: 'Coal City, we dey here.', line: 'Life in Enugu', detail: 'Green hills, old railway tracks, and a Nollywood audition bonus.', cost: 14200 },
  { id: 'ph', name: 'Port Harcourt', friend: 'Tari', face: 4, weather: 'Light rain', pg: 'Garden City still dey shine.', line: 'Life in Port Harcourt', detail: 'Creeks, canoes, and refinery lights. Watch out for flooding.', cost: 16700 },
  { id: 'north', name: 'Northland', friend: 'Tunde', face: 9, weather: 'Snow flurries', pg: 'This cold no be beans.', line: 'Life in Northland', detail: 'Trams, snowy terraces, and one warm African shop on the corner.', cost: 0 },
] as const
export const stats = [
  { name: 'Energy', pg: 'Strength', icon: 'bolt', color: '#F3B53A' },
  { name: 'Mood', pg: 'Joy', icon: 'smile', color: '#4BD891' },
  { name: 'Health', pg: 'Body', icon: 'heart', color: '#FF7A8D' },
  { name: 'Family', pg: 'Family', icon: 'users', color: '#A69EFF' },
  { name: 'Community', pg: 'Your people', icon: 'globe', color: '#67CFE0' },
] as const
export const sources = ['Salary', 'Hustle', 'Business', 'Rent', 'Food', 'Black tax', 'Loans', 'Savings', 'Visa'] as const
export type Source = typeof sources[number]
export type Entry = { week: number; label: Source; amount: number }
export type Scores = number[]
export const genders = ['Male', 'Female'] as const
export const fabrics = {
  Male: [
    { id: 'ankara', name: 'Ankara', detail: 'Fitted wax-print shirt', pg: 'Fitted wax-print shirt', sprite: 'look-0', swatch: 'repeating-linear-gradient(45deg,#194e38 0 5px,#e4a747 5px 7px,#194e38 7px 11px)' },
    { id: 'linen', name: 'Linen', detail: 'Breezy band-collar shirt', pg: 'Light shirt with short collar', sprite: 'look-1', swatch: 'repeating-linear-gradient(90deg,#eadbc0 0 3px,#c5b18f 3px 4px)' },
    { id: 'adire', name: 'Adire', detail: 'Tailored indigo tunic', pg: 'Fitted indigo tunic', sprite: 'look-2', swatch: 'repeating-linear-gradient(135deg,#24477d 0 5px,#8ca9d4 5px 6px,#142d5a 6px 9px)' },
  ],
  Female: [
    { id: 'ankara', name: 'Ankara', detail: 'Sweetheart midi with a side slit', pg: 'Fitted sweetheart dress with side slit', sprite: 'look-3', swatch: 'repeating-linear-gradient(45deg,#a64625 0 5px,#f4a743 5px 7px,#255843 7px 11px)' },
    { id: 'satin', name: 'Satin', detail: 'Draped burgundy slip dress', pg: 'Burgundy dress wey drape', sprite: 'look-4', swatch: 'linear-gradient(135deg,#4e1428,#be5266 41%,#741e37 58%,#a03150)' },
    { id: 'aso-oke', name: 'Aso Oke', detail: 'Fitted one-shoulder dress', pg: 'Fitted dress with one shoulder', sprite: 'look-5', swatch: 'repeating-linear-gradient(135deg,#195d41 0 5px,#c7a650 5px 7px,#164331 7px 10px)' },
  ],
} as const
type Fabric = (typeof fabrics)[keyof typeof fabrics][number]['id']
export const womenswear = [
  { id: 'mini-skirt', name: 'Short skirt', detail: 'High-waisted Ankara mini and ivory blouse', pg: 'Ankara mini with ivory blouse', swatch: 'repeating-linear-gradient(45deg,#883a20 0 5px,#dc9b41 5px 7px,#385340 7px 10px)' },
  { id: 'bum-shorts', name: 'Bum shorts', detail: 'Fitted cuffed denim shorts and a sage tee', pg: 'Fitted denim shorts with sage tee', swatch: 'repeating-linear-gradient(135deg,#253d57 0 4px,#56728a 4px 5px)' },
  { id: 'sleeveless', name: 'Sleeveless dress', detail: 'Teal square-neck dress with gold trim', pg: 'Teal square-neck dress with gold edge', swatch: 'linear-gradient(105deg,#13606a 0 65%,#deb45f 65% 70%,#176b73 70%)' },
] as const
export const womenswearHair = ['Knotless braids', 'Afro puff', 'Loc bob'] as const
export type Player = { name: string; city: number; path: number; skin: number; hair: number; outfit: number; trait?: string; gender?: typeof genders[number]; fabric?: Fabric; womenswear?: typeof womenswear[number]['id']; womenswearHair?: number }
export const tailoredLook = (player: Player) => fabrics[player.gender ?? 'Male'].find(fabric => fabric.id === player.fabric)
export const womenswearLook = (player: Player) => player.gender === 'Female' ? womenswear.find(look => look.id === player.womenswear) : undefined
export const womenswearHairIndex = (player: Player) => womenswearHair[player.womenswearHair ?? 0] ? player.womenswearHair ?? 0 : 0
export function avatarName(player: Player) {
  const look = womenswearLook(player)
  if (look) return `womenswear-${womenswear.indexOf(look) * womenswearHair.length + womenswearHairIndex(player)}`
  return tailoredLook(player)?.sprite ?? `avatar-${player.gender === 'Female' ? 'female-' : ''}${player.hair}`
}
export type Memory = { week: number; title: string; text: string }
export type Result = { player: Player; ending: 'Stay' | 'Japa'; week: number; cash: number }
export type Game = {
  player: Player; week: number; blocks: number; blockLimit: number; cash: number; stats: Scores; pull: number;
  visa: number; savings: number; debt: number; payment: number; rentDue: number;
  ledger: Entry[]; history: { week: number; cash: number; stats: Scores }[]; memories: Memory[];
  event: string | null; lastEvent: string | null; phase: 'life' | 'settle' | 'end'; ending: Result['ending'] | null;
}
export const outfits = ['#7B8055', '#B84A2C', '#8495FF', '#D8942D', '#217A5D', '#6B4C81']
export const skins = ['#45281A', '#623E29', '#835235', '#A87249', '#C99362']
export const hairs = ['Low cut', 'Afro', 'Braids', 'Cornrows', 'Kufi', 'Gele']
export const paths = ['Keep options open', 'Build at home', 'Passport ready']
export const traits = [
  { id: 'hustler', name: 'Hustler', en: 'Hustles and business pay 25% more.', pg: 'Hustle and business pay 25% extra.' },
  { id: 'book', name: 'Book Sense', en: 'Studying pulls you 50% further toward Japa.', pg: 'Reading dey push you 50% nearer to Japa.' },
  { id: 'talk', name: 'Smooth Talker', en: 'Negotiating a rent extension costs half as much.', pg: 'If you beg for more rent time, na half price.' },
  { id: 'family', name: 'Family First', en: 'Positive Family gains increase by 50%.', pg: 'Family bond dey grow 50% faster.' },
  { id: 'owambe', name: 'Owambe Spirit', en: 'Parties give double Community gains.', pg: 'Party dey give you double Community points.' },
  { id: 'cruise', name: 'Cruise Master', en: 'Auditions give 50% more Mood and Community.', pg: 'Audition dey give you 50% more Joy and Community.' },
] as const
export const milestones = [
  { week: 1, title: 'NYSC', text: 'The first chapter. Your service year is behind you and the road is wide open.' },
  { week: 14, title: 'First job', text: 'The first steady paycheck hits different.' },
  { week: 48, title: 'Visa test', text: 'A chance to gather your documents and prepare for the language test.' },
  { week: 79, title: 'Interview', text: 'If the earlier steps are done, now is a good time to book your interview.' },
  { week: 104, title: 'Decision day', text: 'Will you put down roots or take the flight?' },
]
export const actions = [
  { name: 'Go to work', pg: 'Go work', desc: 'Earn a salary', pgDesc: 'Collect salary', blocks: 2, art: 0, cash: 65000, stat: [-16, -2, 0, 0, 0], pull: -2, source: 'Salary', color: '#23493a' },
  { name: 'Side hustle', pg: 'Find hustle', desc: 'Make extra cash', pgDesc: 'Make extra money', blocks: 1, art: 1, cash: 32000, stat: [-9, 2, 0, 0, 4], pull: -2, source: 'Hustle', color: '#523b25' },
  { name: 'Study', pg: 'Read book', desc: 'Build your skills', pgDesc: 'Sharpen your skill', blocks: 1, art: 2, cash: -8500, stat: [-7, 4, 0, 0, 0], pull: 3, source: 'Visa', color: '#39304c' },
  { name: 'See family', pg: 'Check family', desc: 'Show up for yours', pgDesc: 'Show your face', blocks: 1, art: 3, cash: -12000, stat: [-3, 7, 0, 12, 2], pull: -5, source: 'Black tax', color: '#4a392a' },
  { name: 'Rest up', pg: 'Rest small', desc: 'Recharge energy', pgDesc: 'Get strength back', blocks: 1, art: 4, cash: 0, stat: [22, 8, 6, 0, 0], pull: 0, source: 'Food', color: '#45324d' },
  { name: 'Visa prep', pg: 'Arrange visa', desc: 'Work on your japa plan', pgDesc: 'Arrange your japa plan', blocks: 2, art: 5, cash: 0, stat: [-6, -1, 0, 0, 0], pull: 7, source: 'Visa', color: '#263b54' },
  { name: 'Run business', pg: 'Open shop', desc: 'Grow your business', pgDesc: 'Grow your shop', blocks: 2, art: 7, cash: 84000, stat: [-20, 4, -2, 0, 6], pull: -5, source: 'Business', color: '#263f3d' },
] satisfies { name: string; pg: string; desc: string; pgDesc: string; blocks: number; art: number; cash: number; stat: Scores; pull: number; source: Source; color: string }[]
export const visa = [
  { title: 'Documents', pg: 'Arrange papers', description: 'Gather your passport, transcripts, and proof of funds.', cost: 35000 },
  { title: 'Language test', pg: 'Language exam', description: 'Book a test and show what all that studying was for.', cost: 85000 },
  { title: 'Interview', pg: 'Face interview', description: 'Tell the officer why Northland is your next chapter.', cost: 50000 },
  { title: 'Decision', pg: 'Final answer', description: 'Pay the application fee and collect your visa.', cost: 120000 },
]
type Choice = { en: string; pg: string; cash: number; stats: Scores; pull: number; source: Source }
export type LifeEvent = { title: string; pg: string; role: string; face: number; en: string; quote: string; choices: [Choice, Choice] }
export const events: Record<string, LifeEvent> = {
  owambe: { title: 'Owambe on Saturday', pg: 'Owambe don land', role: 'friend', face: 1, en: 'My cousin’s wedding is this Saturday. Come early before the good jollof finishes!', quote: 'My cousin dey marry Saturday. Show early before better jollof finish!', choices: [{ en: 'Stay in and rest', pg: 'Rest for house', cash: 0, stats: [13, -2, 3, 0, 0], pull: 0, source: 'Food' }, { en: 'Show up for the jollof', pg: 'Show face chop jollof', cash: -18000, stats: [-8, 13, 0, 3, 9], pull: -5, source: 'Food' }] },
  mum: { title: 'A call from Mum', pg: 'Mama dey call', role: 'Mum', face: 6, en: 'Your little brother’s school books cost more than I planned. Can you help?', quote: 'Your junior brother book money don rise. You fit help?', choices: [{ en: 'Call and explain', pg: 'Call explain', cash: 0, stats: [0, -4, 0, -6, 0], pull: 0, source: 'Black tax' }, { en: 'Send something home', pg: 'Send something go house', cash: -30000, stats: [0, 4, 0, 12, 0], pull: -4, source: 'Black tax' }] },
  boss: { title: 'Friday, 4:58 pm', pg: 'Friday, 4:58 pm', role: 'Your boss', face: 8, en: 'One small thing before you go. Actually, can you finish it this weekend?', quote: 'One small thing before you comot. Abi you fit finish am this weekend?', choices: [{ en: 'Protect your weekend', pg: 'Keep your weekend', cash: 0, stats: [8, 7, 0, 0, 0], pull: 0, source: 'Salary' }, { en: 'Take the overtime', pg: 'Collect overtime', cash: 42000, stats: [-18, -5, 0, 0, 0], pull: -2, source: 'Salary' }] },
  rent: { title: 'Rent has entered the chat', pg: 'Landlord don show', role: 'Landlord', face: 7, en: 'Just a friendly reminder about the rent. Yes, I said friendly.', quote: 'Na small reminder about rent. No vex o.', choices: [{ en: 'Negotiate an extension', pg: 'Beg for more time', cash: -20000, stats: [0, -8, 0, 0, -4], pull: 4, source: 'Rent' }, { en: 'Pay the rent', pg: 'Pay the rent', cash: -85000, stats: [0, 7, 0, 0, 2], pull: -4, source: 'Rent' }] },
  flood: { title: 'Water at the doorstep', pg: 'Water don reach door', role: 'friend', face: 4, en: 'The creek is up. We’re moving the neighbours’ things before it gets worse.', quote: 'Water don rise. Make we carry people load before e worse.', choices: [{ en: 'Get to higher ground', pg: 'Comot go high ground', cash: -9000, stats: [-3, -4, 0, 0, 0], pull: 4, source: 'Food' }, { en: 'Help the neighbours', pg: 'Help neighbours', cash: -14000, stats: [-10, 6, -4, 0, 14], pull: -5, source: 'Food' }] },
  audition: { title: 'Lights, camera… you?', pg: 'Camera dey find you', role: 'friend', face: 3, en: 'The crew needs one more person. Five lines and lunch. Are you in?', quote: 'Dem need one more person. Five lines plus food. You dey come?', choices: [{ en: 'Pass this time', pg: 'Leave am this time', cash: 0, stats: [6, 0, 0, 0, 0], pull: 0, source: 'Hustle' }, { en: 'Go to the audition', pg: 'Go act film', cash: 55000, stats: [-8, 15, 0, 0, 9], pull: -6, source: 'Hustle' }] },
  dad: { title: 'Dad has a contact', pg: 'Papa get connect', role: 'Dad', face: 10, en: 'My old friend needs help with his shop this weekend. It could be good experience.', quote: 'My old padi need help for shop this weekend. You fit learn something.', choices: [{ en: 'Make time for yourself', pg: 'Rest your body', cash: 0, stats: [10, 3, 0, -2, 0], pull: 0, source: 'Business' }, { en: 'Help at the shop', pg: 'Go help for shop', cash: 24000, stats: [-8, 2, 0, 7, 7], pull: -5, source: 'Business' }] },
}
export const money = (n: number) => `${n < 0 ? '−' : ''}₦${Math.abs(Math.round(n)).toLocaleString('en-NG')}`
export const clamp = (n: number) => Math.min(100, Math.max(0, n))
export const WEEKLY_BLOCKS = 21
export function upgradeTimeBudget(game: Omit<Game, 'blockLimit'> & { blockLimit?: number }): Game {
  if (game.blockLimit === WEEKLY_BLOCKS) return { ...game, blockLimit: WEEKLY_BLOCKS }
  const used = Math.max(0, (game.blockLimit ?? 6) - game.blocks)
  return { ...game, blockLimit: WEEKLY_BLOCKS, blocks: Math.max(0, WEEKLY_BLOCKS - used) }
}
export const timeOfDay = (blocks: number) => blocks <= WEEKLY_BLOCKS / 6 ? 'Night' : blocks <= WEEKLY_BLOCKS / 2 ? 'Evening' : 'Day'
export const asset = (name: string) => `${import.meta.env.BASE_URL}japa/${name}.webp`
export const defaultPlayer: Player = { name: 'Tobi', city: 0, path: 0, skin: 2, hair: 0, outfit: 0, gender: 'Male' }
const opening = [74, 68, 81, 60, 53]
export function newGame(player = defaultPlayer, demo = false): Game {
  const week = demo ? 37 : 1, cash = demo ? 1240000 : 180000
  return {
    player, week, cash, blocks: WEEKLY_BLOCKS, blockLimit: WEEKLY_BLOCKS, stats: demo ? [68, 62, 78, 55, 46] : opening,
    visa: demo ? 1 : 0, pull: demo ? 44 : [50, 29, 71][player.path], savings: demo ? 115000 : 0, debt: 0, payment: 0, rentDue: demo ? 39 : 4,
    ledger: demo ? [
      { week, label: 'Salary', amount: 120000 }, { week, label: 'Hustle', amount: 45000 }, { week, label: 'Business', amount: 20000 },
      { week, label: 'Rent', amount: -30000 }, { week, label: 'Food', amount: -17500 }, { week, label: 'Black tax', amount: -12000 }, { week, label: 'Savings', amount: -15500 },
    ] : [],
    history: demo ? Array.from({ length: 36 }, (_, i) => ({ week: i + 1, cash: 180000 + i * 27200 + Math.round(48000 * Math.sin(i / 2)), stats: opening.map((v, j) => clamp(Math.round(v - i / 5 + 8 * Math.sin(i / (3 + j) + j)))) })) : [],
    memories: demo ? [{ week: 31, title: 'The first big order', text: 'One customer brought three more. Word travels fast.' }, { week: 24, title: 'Owambe on Saturday', text: 'You showed up for Bisi. And for the jollof.' }, milestones[1], milestones[0]] : [milestones[0]],
    event: null, lastEvent: null, phase: 'life', ending: null,
  }
}
export function transaction(game: Game, amount: number, source: Source): Game {
  return amount ? { ...game, cash: game.cash + amount, ledger: [...game.ledger, { week: game.week, label: source, amount }] } : game
}
export function useAction(game: Game, i: number): Game {
  const action = actions[i], step = visa[game.visa]
  if (game.blocks < action.blocks || game.phase !== 'life' || game.event || (i === 5 && (!step || game.cash < step.cost))) return game
  const { trait } = game.player
  const base = i === 5 ? -step.cost : action.cash + (i === 1 && game.player.city === 2 ? 10000 : 0)
  const cash = Math.round(base * (trait === 'hustler' && (i === 1 || i === 6) ? 1.25 : 1))
  return transaction({
    ...game, blocks: game.blocks - action.blocks, stats: game.stats.map((v, j) => clamp(v + action.stat[j] * (j === 3 && action.stat[j] > 0 && trait === 'family' ? 1.5 : 1))),
    pull: clamp(game.pull + action.pull * (i === 2 && trait === 'book' ? 1.5 : 1)), visa: game.visa + (i === 5 ? 1 : 0),
    memories: i === 5 ? [{ week: game.week, title: step.title, text: step.description }, ...game.memories] : game.memories,
  }, cash, action.source)
}
export function eventFor(g: Game) {
  if (g.week >= g.rentDue) return 'rent'
  const pool = ['mum', 'boss', 'owambe', 'dad', g.player.city === 3 ? 'flood' : g.player.city === 2 ? 'audition' : 'owambe'].filter(e => e !== g.lastEvent)
  return pool[Math.floor(Math.random() * pool.length)]
}
export function finishWeek(game: Game, i: number): Game {
  if (!game.event) return game
  const event = events[game.event], choice = event.choices[i]
  const { trait } = game.player
  const repayment = Math.min(game.debt, game.payment)
  const cash = choice.cash * (game.event === 'rent' && i === 0 && trait === 'talk' ? .5 : 1)
  const updated = transaction(transaction(transaction(game, cash, choice.source), -cities[game.player.city].cost, 'Food'), -repayment, 'Loans')
  const stats = game.stats.map((v, j) => {
    const bonus = choice.stats[j] <= 0 ? 1 : trait === 'owambe' && game.event === 'owambe' && j === 4 ? 2 : (trait === 'family' && j === 3) || (trait === 'cruise' && game.event === 'audition' && (j === 1 || j === 4)) ? 1.5 : 1
    return clamp(v + Math.round(choice.stats[j] * bonus) + (j === 0 ? 12 : j === 2 && game.stats[0] < 20 ? -5 : 0))
  })
  const next = game.week === 104 ? 104 : game.week + 1
  return {
    ...updated, stats, week: next, blocks: WEEKLY_BLOCKS, blockLimit: WEEKLY_BLOCKS, event: null, lastEvent: game.event, debt: game.debt - repayment,
    rentDue: game.event === 'rent' ? game.week + (i === 1 ? 13 : 2) : game.rentDue,
    phase: game.week === 104 ? 'settle' : 'life', pull: clamp(game.pull + choice.pull),
    history: [...game.history, { week: game.week, cash: updated.cash, stats }],
    memories: [{ week: game.week, title: event.title, text: choice.en }, ...game.memories],
  }
}
export function endGame(g: Game, ending: Result['ending']): Game {
  const exists = g.history.at(-1)?.week === g.week
  return { ...g, phase: 'end', ending, history: exists ? g.history : [...g.history, { week: g.week, cash: g.cash, stats: g.stats }] }
}
export const dailyNumber = (now = new Date()) => Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 86400000)
export const dailyEvent = (day: number) => Object.values(events)[day % Object.keys(events).length]
export function readStore<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem('japa-v2-' + key) || 'null') ?? fallback } catch { return fallback }
}
export function writeStore<T>(key: string, value: T) {
  try { localStorage.setItem('japa-v2-' + key, JSON.stringify(value)) } catch { /* session-only fallback */ }
}

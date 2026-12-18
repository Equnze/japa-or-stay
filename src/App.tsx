import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { actions, asset, avatarName, cities, clamp, dailyEvent, dailyNumber, defaultPlayer, endGame, eventFor, events, fabrics, finishWeek, genders, hairs, milestones, money, newGame, outfits, paths, readStore, skins, sources, stats, tailoredLook, timeOfDay, traits, transaction, upgradeTimeBudget, useAction, visa, WEEKLY_BLOCKS, writeStore, type Game, type LifeEvent, type Memory, type Player, type Result } from './game'
import './style.css'
import { womenswear, womenswearHair, womenswearHairIndex, womenswearLook } from './game'

const icons: Record<string, string> = {
  home: 'M3 10l9-7 9 7v10H3z M9 20v-6h6v6', city: 'M3 21V8h6v13 M9 21V3h7v18 M16 21V11h5v10 M5 12h1m-1 4h1m6-9h1m-1 4h1m-1 4h1m5 0h1', bank: 'M3 9l9-6 9 6H3zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18', passport:'M5 3h12a2 2 0 012 2v16H6a2 2 0 01-2-2V5a2 2 0 012-2zm0 15h14 M9 9h6m-3-3v6m3-3a3 3 0 11-6 0 3 3 0 016 0z', clock:'M22 12a10 10 0 11-20 0 10 10 0 0120 0z M12 6v6l4 3', calendar:'M4 5h16v16H4z M4 10h16 M8 3v4m8-4v4m-7 9l2 2 4-4', trophy:'M8 3h8v7a4 4 0 01-8 0V3z M8 5H4v2a4 4 0 004 4m8-6h4v2a4 4 0 01-4 4m-4 3v6m-4 1h8', book:'M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4z M12 6v15', help:'M22 12a10 10 0 11-20 0 10 10 0 0120 0z M9 9a3 3 0 016 0c0 2-3 2-3 4m0 4h.01', sun:'M16 12a4 4 0 11-8 0 4 4 0 018 0z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2', moon:'M20.7 14a9 9 0 01-10.7-10.7A9 9 0 1020.7 14z', arrow:'M4 12h15m-6-6 6 6-6 6', chevron:'M9 5l7 7-7 7', left:'M15 5l-7 7 7 7', down:'M6 9l6 6 6-6', pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0zm-5 0a3 3 0 11-6 0 3 3 0 016 0z', bolt:'M13 2L4 14h7l-1 8 10-12h-7z', smile:'M22 12a10 10 0 11-20 0 10 10 0 0120 0zM8 14s1 3 4 3 4-3 4-3M8 9h.01m8 0h.01', heart:'M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-4 4 2 10 8 15 6-5 12-11 8-15z', users:'M15 7a3 3 0 11-6 0 3 3 0 016 0z M5 20v-2a5 5 0 015-5h4a5 5 0 015 5v2 M19 5a3 3 0 010 6M5 5a3 3 0 000 6', globe:'M22 12a10 10 0 11-20 0 10 10 0 0120 0z M2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20z', plane:'M22 2l-7 20-4-9-9-4 20-7z M11 13L22 2', plus:'M12 5v14M5 12h14', close:'M6 6l12 12M6 18 18 6', menu:'M4 6h16M4 12h16M4 18h16', check:'M4 12l5 5L20 6', chart:'M3 4v16h18M7 15l4-5 4 2 5-7', flame:'M12 2c1 6-6 7-6 13a6 6 0 0012 0c0-3-1-5-3-7 .1 4-3 4-3 4 2-4 0-10 0-10z', audio:'M3 9v6h4l5 4V5L7 9H3zm12-1a6 6 0 010 8m3-11a10 10 0 010 14', mute:'M3 9v6h4l5 4V5L7 9H3zm13 0 5 6m-5 0 5-6', lock:'M5 11h14v10H5z M8 11V7a4 4 0 118 0v4', share:'M12 15V3m-4 4 4-4 4 4M6 10H4v11h16V10h-2', flag:'M5 22V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0', spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z', wallet:'M3 5h16v14H3z M21 9h-7v6h7z M16 12h1', map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6zm6-3v15m6-12v15',
}
const Icon = ({ name, size = 20 }: { name: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={icons[name] || icons.spark} /></svg>
const css = (values: Record<string, string | number>) => values as CSSProperties
const label = 'eyebrow'
const Btn = ({ children, onClick, kind = 'plain', disabled = false }: { children: ReactNode; onClick: () => void; kind?: string; disabled?: boolean }) => <button type="button" disabled={disabled} className={`button ${kind}`} onClick={onClick}>{children}</button>
function Art({ name, className = '', alt = '', style }: { name: string; className?: string; alt?: string; style?: CSSProperties }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [name])
  return failed ? <span className={`art-fallback ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}><Icon name="city" /></span> : <img className={className} style={style} src={asset(name)} alt={alt} draggable={false} onError={() => setFailed(true)} />
}
function Face({ who, name, className = '' }: { who: number; name: string; className?: string }) { return <Art name={`person-${who}`} alt={name} className={`face ${className}`} /> }
function Avatar({ player, scores, className = '' }: { player: Player; scores?: number[]; className?: string }) {
  const low = scores && scores[0] < 30
  const sprite = avatarName(player)
  const fashion = womenswearLook(player)
  const look = fashion ?? tailoredLook(player)
  const appearance = fashion ? `wearing a ${fashion.name.toLowerCase()} with ${womenswearHair[womenswearHairIndex(player)].toLowerCase()}` : look ? `wearing ${look.name}` : `${player.gender ?? 'Male'} character with ${hairs[player.hair].toLowerCase()}`
  return <div className={`figure ${low ? 'tired' : ''} ${className}`} title={scores ? scores[2] < 35 ? 'Feeling under the weather' : low ? 'Low on energy' : scores[1] > 72 ? 'In good spirits' : 'Taking it one day at a time' : undefined}>
    <Art name={sprite} alt={`${player.name}, ${appearance}`} style={{ filter: `brightness(${[.76, .88, 1, 1.10, 1.22][player.skin]})` }} className="figure-image" />
    {!look && player.outfit > 0 && <span className="outfit" style={{ background: outfits[player.outfit], maskImage: `url(${asset(sprite)})` }} />}
    {scores && (scores[2] < 35 || scores[1] > 72) && <span className="figure-mood"><Icon name={scores[2] < 35 ? 'heart' : 'smile'} size={15} /></span>}
  </div>
}
function Scene({ city, blocks = WEEKLY_BLOCKS, player, scores, children, className = '', flight = false }: { city: number; blocks?: number; player?: Player; scores?: number[]; children?: ReactNode; className?: string; flight?: boolean }) {
  const place = cities[city], ref = useRef<HTMLDivElement>(null), light = timeOfDay(blocks)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const tilt = (e: DeviceOrientationEvent) => {
      if (motion.matches || e.gamma === null || !matchMedia('(pointer: coarse)').matches) return
      ref.current?.style.setProperty('--px', `${Math.max(-15, Math.min(15, e.gamma)) / 2}px`)
    }
    const scroll = () => {
      if (motion.matches || !ref.current) return
      ref.current.style.setProperty('--sy', `${Math.max(-12, Math.min(12, ref.current.getBoundingClientRect().top / 30))}px`)
    }
    window.addEventListener('deviceorientation', tilt)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => { window.removeEventListener('deviceorientation', tilt); window.removeEventListener('scroll', scroll) }
  }, [])
  return <div ref={ref} className={`scene ${className} scene-${place.id}`} onPointerMove={e => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', `${((e.clientX - r.left) / r.width - .5) * 23}px`)
    e.currentTarget.style.setProperty('--py', `${((e.clientY - r.top) / r.height - .5) * 15}px`)
  }} onPointerLeave={e => { e.currentTarget.style.removeProperty('--px'); e.currentTarget.style.removeProperty('--py') }}>
    <Art name={place.id} className="scene-image" alt={place.detail} />
    <div className="scene-night" style={{ opacity: light === 'Night' ? .4 : light === 'Evening' ? .18 : 0 }} />
    <svg className="scene-life" viewBox="0 0 800 340" preserveAspectRatio="none" aria-hidden="true">
      {city === 0 && <><path id="bridge-driving" d="M346 117 Q522 153 708 284" fill="none" /><g fill="#ffd777"><rect x="-5" y="-3" width="10" height="5" rx="1.8" /><animateMotion dur="13s" rotate="auto" repeatCount="indefinite"><mpath href="#bridge-driving" /></animateMotion></g></>}
      {city === 0 || city === 2 ? <g className="birds" fill="none" stroke="#f9dfad" strokeWidth="1.4"><path d="M0 4q4-5 8 0 4-5 8 0m12 7q3-4 6 0 3-4 6 0m-3-10q3-4 6 0 3-4 6 0" /></g> : null}
      {light !== 'Day' && [0, 1, 2, 3, 4].map(i => <circle key={i} className="city-light" cx={545 + i * 49} cy={115 + (i % 3) * 32} r={2 + i % 2} fill="#ffd777" style={{ animationDelay: `${i / 3}s` }} />)}
    </svg>
    {[1, 3, 4].includes(city) && <div className="weather" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={css({ '--x': `${i * 17 % 100}%`, '--delay': `${-i * .34}s`, '--dur': `${city === 3 ? .8 + i % 4 * .15 : 4 + i % 5}s` })} />)}</div>}
    <div className="scene-shade" />
    {player && <Avatar player={player} scores={scores} className="scene-player" />}
    {flight && <span className="flight"><Icon name="plane" size={42} /></span>}
    {children}
  </div>
}
function Modal({ title, close, children, className = '' }: { title: string; close?: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const d = ref.current; d?.showModal(); return () => { d?.close() } }, [])
  return <dialog ref={ref} className={`dialog ${className}`} aria-label={title} onCancel={e => { e.preventDefault(); close?.() }}>
    <div className="flex items-center justify-between gap-3 mb-4"><h2 className="text-2xl">{title}</h2>{close && <button className="icon-button" aria-label="Close dialog" onClick={close}><Icon name="close" /></button>}</div>{children}
  </dialog>
}
type Translate = (en: string, pg: string) => string
type View = 'home' | 'life' | 'creator' | 'city' | 'bank' | 'embassy' | 'clock' | 'daily' | 'arena' | 'hall' | 'help' | 'settle' | 'end'
type Popup = 'flow' | 'timeline' | 'memory' | 'event' | null
const nav = [
  { title: 'THE GAME', items: [['home', 'home', 'Home', 'House'], ['life', 'city', 'Weekly Life', 'Life This Week'], ['bank', 'bank', 'Banker', 'Banker'], ['embassy', 'passport', 'Embassy', 'Embassy'], ['clock', 'clock', 'Wahala Clock', 'Wahala Clock']] },
  { title: 'PLAY MORE', items: [['daily', 'calendar', 'Daily Challenge', 'Daily Challenge'], ['arena', 'trophy', 'Challenge Arena', 'Challenge Arena'], ['hall', 'book', 'Hall of Lives', 'Lives We Don Live']] },
  { title: 'GOOD TO KNOW', items: [['help', 'help', 'How to play', 'How to play']] },
] as const
function Brand({ go }: { go: () => void }) { return <button className="brand" onClick={go} aria-label="Japa or Stay home"><span className="brand-icon"><Icon name="plane" size={21} /></span><span>Japa <i>or</i> Stay<small>A NAIJA LIFE SIM</small></span></button> }
function PageTitle({ kicker, title, subtitle, children }: { kicker?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return <div className="page-title"><div>{kicker && <p className={label}><span className="gold">✦</span> {kicker}</p>}<h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{children}</div>
}
function Wallet({ game, t, open, diff, deltas = [] }: { game: Game; t: Translate; open: () => void; diff: number; deltas?: number[] }) {
  const total = game.ledger.filter(e => e.week === game.week && e.amount > 0 && e.label !== 'Loans' && e.label !== 'Savings').reduce((a, b) => a + b.amount, 0)
  return <section className="panel balance">
    <div className="panel-heading"><h2>{t('Your stats', 'How you dey')}</h2><span className="badge live"><i /> {t('LIVE', 'LIVE')}</span></div>
    <button onClick={open} className="wallet" aria-label={t('Open income and spending breakdown', 'See money wey enter and comot')}>
      <div className="min-w-0"><span className={label}>{t('AVAILABLE CASH', 'MONEY WEY DEY')}</span><strong>{money(game.cash)}</strong><span className="wallet-income"><Icon name="chart" size={14} /> +{money(total)} {t('this week', 'this week')}</span></div>
      <Art name="prop-6" className="cash-art" style={{ transform: `scale(${Math.min(1.16, .76 + Math.max(0, game.cash) / 5000000)})` }} />
      <Icon name="chevron" size={15} />
      {diff !== 0 && <span className={`float-delta ${diff > 0 ? 'good' : 'bad'}`} key={game.cash}>{diff > 0 ? '+' : ''}{money(diff)}</span>}
    </button>
    <div className="stat-list">
      {stats.map((stat, i) => <div key={stat.name} className="stat-row" style={css({ '--meter': stat.color })}>
        <span className="stat-icon"><Icon name={stat.icon} size={16} /></span><span>{t(stat.name, stat.pg)}</span>
        <div className={`stat-track ${deltas[i] ? (deltas[i] > 0 ? 'gain' : 'loss') : ''}`} role="progressbar" aria-label={t(stat.name, stat.pg)} aria-valuenow={game.stats[i]} aria-valuemax={100}><i style={{ width: `${game.stats[i]}%` }} /></div><strong>{game.stats[i]}</strong>
        {!!deltas[i] && <span className={`stat-delta ${deltas[i] > 0 ? 'good' : 'bad'}`} key={game.stats[i]}>{deltas[i] > 0 ? '+' : '−'}{Math.abs(deltas[i])}</span>}
      </div>)}
    </div>
  </section>
}
function Tug({ pull, t, go }: { pull: number; t: Translate; go: () => void }) {
  return <section className="panel tug">
    <div className="panel-heading"><h2>Japa vs. Stay</h2><button className="icon-button" onClick={go} aria-label="View the decision"><Icon name="chevron" size={16} /></button></div>
    <p className="muted">{t('Every choice pulls you a little closer.', 'Every choice dey pull you small small.')}</p>
    <div className="tug-meter" role="meter" aria-label="Leaning toward Japa" aria-valuenow={pull} aria-valuemax={100} style={{ rotate: `${(pull - 50) / 8}deg` }}><b style={{ left: `${clamp(pull * .88 + 6)}%` }}><Icon name="spark" size={13} /></b></div>
    <div className="flex justify-between gap-3 font-bold"><span className="good">▰ Stay <span className="mono">{100 - pull}%</span></span><span className="blue"><Icon name="plane" size={14} /> Japa <span className="mono">{pull}%</span></span></div>
  </section>
}
function Road({ game, t, open, select, full = false }: { game: Game; t: Translate; open: () => void; select: (m: Memory) => void; full?: boolean }) {
  return <section className={`panel road ${full ? 'road-full' : ''}`}>
    <div className="panel-heading"><div className="flex items-center gap-2"><Icon name="map" size={18} /><h2>{t('Your journey', 'Your journey')}</h2></div>{!full && <button className="text-button" onClick={open}>{t('View timeline', 'See journey')} <Icon name="chevron" size={15} /></button>}</div>
    <div className="road-line"><i style={{ width: `${game.week / 104 * 100}%` }} /><span className="road-marker" style={{ left: `${game.week / 104 * 100}%` }}><Icon name="users" size={13} /></span>
      {milestones.map(m => <button key={m.week} title={m.title} aria-label={`${m.title}, week ${m.week}`} className={m.week <= game.week ? 'reached' : ''} style={{ left: `${2 + (m.week - 1) / 103 * 96}%` }} onClick={() => select(m)}><i /></button>)}
    </div>
    <div className="road-labels">{milestones.map(m => <span key={m.week}>{m.title}</span>)}</div>
    {full && <div className="list mt-5">{game.memories.map((m, index) => <button key={`${m.week}-${index}`} onClick={() => select(m)}><span className="mono gold">W{m.week}</span><strong>{m.title}</strong><Icon name="chevron" size={16} /></button>)}</div>}
  </section>
}
function ClockFace({ count, className = '' }: { count: number; className?: string }) {
  return <div className={`clock-face ${count <= 1 ? 'urgent' : ''} ${className}`} aria-hidden="true"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#a25334" stroke="#ffba72" strokeWidth="2"/><circle cx="40" cy="40" r="29" fill="#f4c887" stroke="#643f29" strokeWidth="2"/>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M40 15v4" stroke="#613a2d" strokeWidth={i % 3 === 0 ? 2.5 : 1} transform={`rotate(${i * 30} 40 40)`} />)}<path d="M40 29v11l13 5" fill="none" stroke="#472b21" strokeWidth="4" strokeLinecap="round"/><g className="clock-hand"><path d="M40 40l-17 12" stroke="#ae3a28" strokeWidth="2"/><circle cx="40" cy="40" r="3" fill="#ae3a28"/></g></svg></div>
}
function WahalaCard({ game, t, go }: { game: Game; t: Translate; go: () => void }) {
  const count = Math.max(0, game.rentDue - game.week)
  return <button className="panel wahala-card" onClick={go}><ClockFace count={count} /><span className="grow"><strong>Wahala Clock</strong><span>{t('Next up: rent reminder', 'Next wahala: house rent')}</span></span><span className={`badge ${count < 2 ? 'bad' : 'gold'}`}>{count}W</span><Icon name="chevron" size={16} /></button>
}
function ActionPanel({ game, t, act, end }: { game: Game; t: Translate; act: (i: number) => void; end: () => void }) {
  return <section className="panel actions-panel">
    <div className="panel-heading action-heading"><div><h2>{t('Make your moves', 'Make your moves')}</h2><p className="muted">{t('Tap an action or drag a time block onto it.', 'Tap wetin you wan do or drag time put am.')}</p></div>
    </div>
    <div className="blocks">
      <div className="block-tokens" style={css({ '--block-total': WEEKLY_BLOCKS })} aria-hidden="true">{Array.from({ length: WEEKLY_BLOCKS }, (_, i) => <i key={i} className={i < game.blocks ? 'available' : ''} draggable={i < game.blocks} onDragStart={e => e.dataTransfer.setData('text/plain', 'time-block')} />)}</div>
      <div className="flex flex-wrap justify-between gap-x-3" aria-live="polite"><span><b>{game.blocks}</b> {t(game.blocks === 1 ? 'time block left' : 'time blocks left', 'time blocks remain')}</span><span>{WEEKLY_BLOCKS - game.blocks} / {WEEKLY_BLOCKS} {t('used', 'don use')}</span></div>
    </div>
    <div className="action-grid">
      {actions.map((a, i) => {
        const locked = i === 5 && (!visa[game.visa] || game.cash < visa[game.visa].cost)
        return <button className="action-tile" key={a.name} disabled={game.blocks < a.blocks || locked} style={css({ '--tile-color': a.color })} onClick={() => act(i)} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); if (e.dataTransfer.getData('text/plain') === 'time-block') act(i) }}>
          <div className="action-art"><span className="cost badge"><Icon name={locked ? 'lock' : 'clock'} size={13} />{a.blocks}</span><Art name={`prop-${a.art}`} /></div>
          <strong>{t(a.name, a.pg)}</strong><span className="muted">{t(a.desc, a.pgDesc)}</span>
        </button>
      })}
    </div>
    <div className="flex flex-wrap gap-3 items-center justify-between mt-4"><p className="muted">{game.blocks ? t('Unused blocks don’t roll over.', 'Time wey you no use no dey carry over.') : t('That’s a full week!', 'Week don full!')}</p><Btn kind="primary" onClick={end}>{t('End week', 'Close week')} <Icon name="arrow" size={17} /></Btn></div>
  </section>
}
function EventCard({ event, game, t, choose }: { event: LifeEvent; game: Game; t: Translate; choose: (i: number) => void }) {
  const x = useRef<number | null>(null), [tilt, setTilt] = useState(0)
  const place = cities[game.player.city], speaker = event.role === 'friend' ? place.friend : event.role
  return <div className="event-wrap" style={{ transform: `rotate(${tilt}deg)` }} onPointerDown={e => { if (!(e.target as HTMLElement).closest('button')) { e.currentTarget.setPointerCapture(e.pointerId); x.current = e.clientX } }} onPointerMove={e => { if (x.current !== null) setTilt(Math.max(-12, Math.min(12, (e.clientX - x.current) / 9))) }} onPointerCancel={() => { x.current = null; setTilt(0) }} onPointerUp={e => {
    if (x.current === null) return
    const delta = e.clientX - x.current
    x.current = null; setTilt(0)
    if (Math.abs(delta) > 62) choose(delta > 0 ? 1 : 0)
  }}>
    <div className="event-speaker"><Face who={event.role === 'friend' ? place.face : event.face} name={speaker} /><div><p className={label}>{speaker}</p><blockquote>“{t(event.en, event.quote)}”</blockquote></div></div>
    <p className="muted my-4">{t('Swipe the card, or pick an option below.', 'Swipe the card or choose for here.')}</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {event.choices.map((choice, i) => <button key={choice.en} className={`choice ${i ? 'choice-positive' : ''}`} onClick={() => choose(i)}><strong>{t(choice.en, choice.pg)}</strong><span className="muted">{choice.cash ? money(choice.cash) : t('No cash cost', 'No money comot')} · {stats.filter((_, j) => choice.stats[j] !== 0).map(s => t(s.name, s.pg)).slice(0, 2).join(', ')}</span></button>)}
    </div>
  </div>
}
function Flow({ game, t }: { game: Game; t: Translate }) {
  const [period, setPeriod] = useState('week')
  const entries = game.ledger.filter(e => period === 'all' || e.week === game.week)
  const data = sources.map(s => ({ label: s, incoming: entries.filter(e => e.label === s && e.amount > 0).reduce((a, e) => a + e.amount, 0), outgoing: -entries.filter(e => e.label === s && e.amount < 0).reduce((a, e) => a + e.amount, 0) }))
  const incoming = data.filter(d => d.incoming > 0), outgoing = data.filter(d => d.outgoing > 0), sum = Math.max(1, ...data.flatMap(d => [d.incoming, d.outgoing]))
  return <><div className="flex flex-wrap gap-2 mb-3">{[['week', t('This week', 'This week')], ['all', t('All time', 'From start')]].map(([id, name]) => <button key={id} className="button plain" aria-pressed={period === id} onClick={() => setPeriod(id)}>{name}</button>)}</div>
    <svg viewBox="0 0 420 230" className="w-full flow-graph" role="img" aria-label="Income flows into your wallet and out to expenses">
      {incoming.map((d, i) => <g key={d.label}><path d={`M91 ${29 + i * 190 / Math.max(1, incoming.length - 1)} C142 ${29 + i * 190 / Math.max(1, incoming.length - 1)} 144 114 208 114`} fill="none" stroke="#4bd891" strokeWidth={2 + d.incoming / sum * 23} /><text x="8" y={33 + i * 190 / Math.max(1, incoming.length - 1)}>{d.label}</text></g>)}
      {outgoing.map((d, i) => <g key={d.label}><path d={`M213 114 C257 114 266 ${25 + i * 188 / Math.max(1, outgoing.length - 1)} 321 ${25 + i * 188 / Math.max(1, outgoing.length - 1)}`} fill="none" stroke="#f3b53a" strokeWidth={2 + d.outgoing / sum * 23} /><text x="336" y={29 + i * 188 / Math.max(1, outgoing.length - 1)}>{d.label}</text></g>)}
      <rect x="206" y="92" width="9" height="44" rx="4" fill="#8495ff" /><text x="210" textAnchor="middle" y="80">Wallet</text>
    </svg>
    {!entries.length && <p className="muted">{t('No transactions for this period.', 'Money never move for this period.')}</p>}
    <div className="list">{data.filter(d => d.incoming || d.outgoing).map(d => <div key={d.label}><strong>{d.label}</strong>{d.incoming > 0 && <span className="good mono">+{money(d.incoming)}</span>}{d.outgoing > 0 && <span className="bad mono">{money(-d.outgoing)}</span>}</div>)}</div>
  </>
}
function Banker({ game, t, change, open, notify }: { game: Game; t: Translate; change: (g: Game) => void; open: () => void; notify: (s: string) => void }) {
  const [loan, setLoan] = useState(120000)
  const total = Math.round(loan * 1.12), weekly = Math.ceil(total / 8)
  const savings = (amount: number) => {
    change(transaction({ ...game, savings: game.savings + amount }, -amount, 'Savings'))
    notify(amount > 0 ? t('Savings tucked away.', 'Savings don enter.') : t('Savings withdrawn.', 'Savings don comot.'))
  }
  return <><PageTitle kicker="MONEY MATTERS" title="Banker" subtitle={t('Make your naira work as hard as you do.', 'Make your naira hustle like you.')} />
    <div className="interior-grid">
      <section className="panel feature-panel"><div className="feature-person"><Face who={5} name="Ms. Ada" /><div><p className={label}>MS. ADA · BANKER</p><h2>{t('Let’s talk money.', 'Make we talk money.')}</h2></div></div>
        <label className="range-label" htmlFor="loan">{t('Loan amount', 'Loan money')} <strong className="mono gold">{money(loan)}</strong></label><input id="loan" type="range" min={20000} max={400000} step={10000} value={loan} onChange={e => setLoan(+e.target.value)} />
        <svg className="loan-chart" viewBox="0 0 420 155" role="img" aria-label={`Outstanding principal falls from ${money(total)} to zero in eight weekly repayments`}><path d="M28 12v115h374" fill="none" stroke="currentColor" opacity=".4"/><path d={`M28 ${124 - total / 4500} Q185 ${114 - total / 9900} 400 124 L400 125H28Z`} fill="#4bd891" opacity=".16" /><path d={`M28 ${124 - total / 4500} Q185 ${114 - total / 9900} 400 124`} fill="none" stroke="#4bd891" strokeWidth="3"/><text x="29" y="149">Week 0</text><text x="340" y="149">Week 8</text></svg>
        <div className="info-row"><span>{t('Weekly repayment', 'Weekly payment')}</span><strong className="mono">{money(weekly)}</strong></div>
        <div className="info-row"><span>{t('Total to repay · 12% flat interest', 'Everything to pay · 12% interest')}</span><strong className="mono">{money(total)}</strong></div>
        <Btn kind="primary" disabled={game.debt > 0 || game.phase !== 'life'} onClick={() => { change(transaction({ ...game, debt: total, payment: weekly }, loan, 'Loans')); notify(t('Loan credited to your wallet.', 'Loan don enter your wallet.')) }}>{game.debt > 0 ? t('Loan already active', 'Loan still dey') : t('Take loan', 'Collect loan')} <Icon name="arrow" size={17} /></Btn>
      </section>
      <div className="space-stack"><Wallet game={game} t={t} open={open} diff={0} /><section className="panel feature-panel"><h2>{t('Savings & bills', 'Savings and bills')}</h2><div className="info-row"><span>{t('Savings', 'Savings')}</span><strong className="mono">{money(game.savings)}</strong></div><div className="info-row"><span>{t('Outstanding debt', 'Money you owe')}</span><strong className="mono">{money(game.debt)}</strong></div><div className="info-row"><span>{t('Rent due', 'Rent deadline')}</span><strong>Week {game.rentDue}</strong></div><div className="flex flex-wrap gap-2"><Btn disabled={game.cash < 10000 || game.phase !== 'life'} onClick={() => savings(10000)}>+ Save ₦10,000</Btn><Btn disabled={game.savings === 0 || game.phase !== 'life'} onClick={() => savings(-Math.min(10000, game.savings))}>Withdraw</Btn></div></section></div>
    </div></>
}
function Embassy({ game, t, act }: { game: Game; t: Translate; act: () => void }) {
  const step = visa[game.visa]
  return <><PageTitle kicker="THE NORTHLAND ROUTE" title="Embassy" subtitle={t('One stamp at a time.', 'One stamp at a time, no rush.')} /><div className="interior-grid">
    <section className="panel feature-panel"><div className="feature-person"><Face who={11} name="Embassy officer" /><div><p className={label}>{t('NORTHLAND EMBASSY', 'NORTHLAND EMBASSY')}</p><h2>{t('Visa progress', 'Visa progress')}</h2></div></div>
      <ol className="visa-steps">{visa.map((v, i) => <li key={v.title} className={i < game.visa ? 'done' : i === game.visa ? 'current' : 'locked'}><span><Icon name={i < game.visa ? 'check' : i === game.visa ? 'passport' : 'lock'} size={20} /></span><div><h3>{t(v.title, v.pg)}</h3><p className="muted">{v.description}</p></div><strong className="mono">{i < game.visa ? 'Done' : money(v.cost)}</strong></li>)}</ol>
      <Btn kind="primary" disabled={!step || game.blocks < 2 || game.cash < step.cost || game.phase !== 'life'} onClick={act}>{step ? `${t('Complete', 'Finish')} ${t(step.title, step.pg)} · 2 ${t('blocks', 'blocks')}` : t('Visa approved', 'Visa don ready')} <Icon name={step ? 'arrow' : 'check'} size={16} /></Btn>
      {step && (game.blocks < 2 || game.cash < step.cost) && <p className="muted">{t('You need two time blocks and enough cash for this step.', 'You need two blocks and enough money.')}</p>}
    </section><Scene city={4} className="mini-scene"><div className="scene-content"><span className="scene-badge"><Icon name="pin" size={15} /> Northland</span><h2>{t('A colder kind of hustle.', 'Different cold, same hustle.')}</h2></div></Scene>
  </div></>
}
type SetupProps = { player: Player; set: (p: Player) => void; t: Translate }
function Appearance({ player, set, t }: SetupProps) {
  const random = (size: number) => Math.floor(Math.random() * size)
  const choices = fabrics[player.gender ?? 'Male']
  const look = tailoredLook(player)
  const fashion = womenswearLook(player)
  const isFemale = player.gender === 'Female'
  const wardrobe = [
    { id: 'cotton', name: 'Everyday cotton', detail: 'Casual jacket and trousers', pg: 'Casual jacket and trousers', swatch: 'repeating-linear-gradient(135deg,#55583b 0 4px,#8f9163 4px 6px)', change: { fabric: undefined, womenswear: undefined } },
    ...choices.map(choice => ({ ...choice, change: { fabric: choice.id, womenswear: undefined } })),
    ...(isFemale ? womenswear.map(choice => ({ ...choice, change: { fabric: undefined, womenswear: choice.id } })) : []),
  ]
  const selected = fashion?.id ?? look?.id ?? 'cotton'
  return <>
    <label className="field">{t('Your name', 'Your name')}<input value={player.name} onChange={e => set({ ...player, name: e.target.value })} required maxLength={24} /></label>
    <fieldset><legend>{t('Gender', 'Gender')}</legend><div className="flex flex-wrap gap-2">{genders.map(gender => <button key={gender} type="button" className="button plain" aria-pressed={(player.gender ?? 'Male') === gender} onClick={() => set({ ...player, gender, womenswear: gender === 'Female' ? player.womenswear : undefined, fabric: fabrics[gender].some(f => f.id === player.fabric) ? player.fabric : undefined })}>{gender}</button>)}</div></fieldset>
    <fieldset><legend>{t('Skin tone', 'Skin colour')}</legend><div className="flex gap-2 flex-wrap">{skins.map((c, i) => <button key={c} type="button" className="swatch" aria-label={`Skin tone ${i + 1}`} aria-pressed={player.skin === i} style={{ background: c }} onClick={() => set({ ...player, skin: i })} />)}</div></fieldset>
    <fieldset><legend>{t('Outfits & fabrics', 'Clothes and materials')}</legend><div className="grid grid-cols-2 gap-2">
      {wardrobe.map(choice => <button type="button" className="choice home-trait" key={choice.id} aria-pressed={selected === choice.id} onClick={() => set({ ...player, ...choice.change })}><span aria-hidden="true" className="block h-3 w-full rounded-sm" style={{ background: choice.swatch }} /><strong>{choice.name}</strong><span className="muted">{t(choice.detail, choice.pg)}</span></button>)}
    </div></fieldset>
    {fashion ? <fieldset><legend>{t('Hairstyle', 'Hair style')}</legend><div className="flex gap-2 flex-wrap">{womenswearHair.map((hair, i) => <button type="button" key={hair} className="button plain" aria-pressed={womenswearHairIndex(player) === i} onClick={() => set({ ...player, womenswearHair: i })}>{hair}</button>)}</div></fieldset> : look ? <p className="muted">{t('This look comes styled. Choose Everyday cotton for hair and colour controls.', 'This look don come styled. Pick Everyday cotton to change hair and colour.')}</p> : <>
    <fieldset><legend>{t('Hairstyle & headwear', 'Hair and headwear')}</legend><div className="flex gap-2 flex-wrap">{hairs.map((h, i) => <button type="button" key={h} className="button plain" aria-pressed={player.hair === i} onClick={() => set({ ...player, hair: i })}>{h}</button>)}</div></fieldset>
    <fieldset><legend>{t('Outfit colour', 'Cloth colour')}</legend><div className="flex gap-2 flex-wrap">{outfits.map((c, i) => <button key={c} type="button" className="swatch" aria-label={`Outfit colour ${i + 1}`} aria-pressed={player.outfit === i} style={{ background: c }} onClick={() => set({ ...player, outfit: i })} />)}</div></fieldset>
    </>}
    <div><Btn onClick={() => { const other = wardrobe.filter(choice => choice.id !== selected); set({ ...player, ...other[random(other.length)].change, skin: random(skins.length), hair: (player.hair + 1 + random(hairs.length - 1)) % hairs.length, womenswearHair: random(womenswearHair.length), outfit: random(outfits.length) }) }}><Icon name="spark" size={16} /> {t('Surprise me', 'Surprise me')}</Btn></div>
  </>
}
function CityCards({ player, set, t }: SetupProps) {
  const notes = [
    t('Lagoon life and a busy market', 'Lagoon breeze and market hustle'),
    t('Lower living costs', 'Life no too cost'),
    t('Nollywood audition bonus', 'Nollywood audition bonus'),
    t('Waterfront life, flood risk', 'Waterfront life, water fit rise'),
  ]
  return <div className="city-grid">{cities.slice(0, 4).map((c, i) => <button type="button" key={c.id} className="panel city-card" aria-pressed={player.city === i} onClick={() => set({ ...player, city: i })}><Art name={c.id} className="city-card-art" /><div><h2>{c.name}</h2><p className="muted">{notes[i]}</p><span className="friend"><Face who={c.face} name={c.friend} /> {t('Meet', 'Meet')} {c.friend}</span></div></button>)}</div>
}
function Traits({ player, set, t }: SetupProps) {
  return <fieldset><legend>{t('Choose a trait', 'Choose your trait')}</legend><div className="grid grid-cols-2 lg:grid-cols-3 gap-2">{traits.map(trait => <button type="button" className="choice home-trait" key={trait.id} aria-pressed={player.trait === trait.id} onClick={() => set({ ...player, trait: player.trait === trait.id ? undefined : trait.id })}><strong>{trait.name}</strong><span className="muted">{t(trait.en, trait.pg)}</span></button>)}</div></fieldset>
}
function Creator({ player, set, t, next }: SetupProps & { next: () => void }) {
  return <><PageTitle kicker="01 / PLAN" title={t('Create your character', 'Set yourself up')} subtitle={t('Fresh out of school. The world is waiting.', 'School don finish. The world dey wait.')} /><div className="interior-grid">
    <form className="panel feature-panel" onSubmit={e => { e.preventDefault(); if (player.name.trim()) next() }}>
      <Appearance player={player} set={set} t={t} />
      <Traits player={player} set={set} t={t} />
      <label className="field">{t('Your starting mindset', 'Wetin dey your mind?')}<select value={player.path} onChange={e => set({ ...player, path: +e.target.value })}>{paths.map((p, i) => <option key={p} value={i}>{t(p, ['I never decide', 'I wan build here', 'My passport ready'][i])}</option>)}</select></label>
      <button className="button primary" disabled={!player.name.trim()}>{t('Choose a city', 'Pick your city')} <Icon name="arrow" size={17} /></button>
    </form>
    <Scene city={player.city} player={player} className="creator-scene"><div className="scene-content"><span className="scene-badge">{t('CHARACTER PREVIEW', 'SEE YOURSELF')}</span><h2>{player.name || 'New graduate'}</h2></div></Scene>
  </div></>
}
function CityPick({ player, set, t, start, back }: { player: Player; set: (p: Player) => void; t: Translate; start: () => void; back: () => void }) {
  return <><PageTitle kicker="01 / PLAN" title={t('Where’s home?', 'Where be home?')} subtitle={t('Four cities, four very different starts. Northland comes later.', 'Four cities, four different starts. Northland go come later.')} />
    <CityCards player={player} set={set} t={t} />
    <div className="flex flex-wrap gap-3 mt-5"><Btn onClick={back}><Icon name="left" size={17} /> {t('Edit character', 'Change your look')}</Btn><Btn kind="primary" onClick={start}>{t('Start in', 'Start for')} {cities[player.city].name} <Icon name="arrow" size={17} /></Btn></div>
  </>
}
function Home({ t, player, set, game, demo, start, resume, go, share, live }: SetupProps & { game: Game; demo: boolean; start: () => void; resume: () => void; go: (v: View) => void; share: () => void; live: boolean }) {
  const [index, setIndex] = useState(0)
  const setup = useRef<HTMLFormElement>(null)
  const day = dailyNumber(), challenge = dailyEvent(day)
  const answered = readStore<number | null>(`daily-${day}`, null) !== null
  return <><PageTitle kicker="THE NAIJA LIFE SIM" title="Japa or Stay" subtitle={t('Two years. Two roads. One life that’s yours to live.', 'Two years. Two roads. Na your life to live.')} />
    <div className="flex flex-wrap items-center gap-x-2 gap-y-3 mb-4">
      {live ? <a className="button primary" href={`${import.meta.env.BASE_URL}japa-or-stay.html#arena`}><Icon name="trophy" size={18} /> {t('Multiplayer Arena', 'Multiplayer Arena')}</a> : <Btn kind="primary" onClick={() => go('arena')}><Icon name="trophy" size={18} /> {t('Multiplayer Arena', 'Multiplayer Arena')}</Btn>}
      <Btn onClick={() => go('daily')}><Icon name="flame" size={17} /> Daily Wahala</Btn>
      <Btn onClick={() => go('help')}><Icon name="help" size={17} /> {t('How to play', 'How to play')}</Btn>
      <Btn onClick={share}><Icon name="share" size={16} /> {t('Share', 'Share')}</Btn>
    </div>
    <Scene city={index} className="home-scene"><div className="scene-content"><span className="scene-badge"><Icon name="pin" size={15} /> {cities[index].name} <span>·</span> {cities[index].weather}</span><h2>{t('Leave or build at home?', 'You go japa or you go stay?')}</h2><p>{cities[index].detail}</p><div className="flex flex-wrap gap-2 mt-5"><Btn kind="primary" onClick={() => { setup.current?.scrollIntoView({ block: 'start' }); setup.current?.focus({ preventScroll: true }) }}>{t('Start a new life', 'Start new life')} <Icon name="arrow" size={17} /></Btn><Btn kind="glass" onClick={resume}>{demo ? t('Play the demo', 'Try the demo') : t('Continue your life', 'Continue your life')} · W{game.week}</Btn></div></div></Scene>
    <div className="carousel"><button className="icon-button" aria-label="Previous skyline" onClick={() => setIndex(i => (i + 4) % 5)}><Icon name="left" /></button><div>{cities.map((c, i) => <button key={c.id} className="button plain" aria-pressed={index === i} onClick={() => setIndex(i)}>{c.name}</button>)}</div><button className="icon-button" aria-label="Next skyline" onClick={() => setIndex(i => (i + 1) % 5)}><Icon name="chevron" /></button></div>
    <section className="panel feature-panel home-daily mt-5 sm:flex-row sm:justify-between sm:items-center"><div><p className="eyebrow gold">{t('DAILY NAIJA WAHALA', 'DAILY NAIJA WAHALA')}</p><h2 className="mt-1.5">{t(challenge.title, challenge.pg)}</h2><p className="muted mt-1">{t('One dilemma, one choice. Same for everybody today.', 'One wahala, one choice. Same one for everybody today.')}</p></div><Btn kind="primary" onClick={() => go('daily')}>{answered ? t('See today’s result', 'See today result') : t('Face today’s wahala', 'Face today wahala')} <Icon name="arrow" size={16} /></Btn></section>
    <form ref={setup} tabIndex={-1} className="panel feature-panel mt-4 scroll-mt-4" onSubmit={e => { e.preventDefault(); start() }} aria-labelledby="homepage-setup">
      <div><p className="eyebrow gold">{t('START YOUR LIFE', 'START YOUR LIFE')}</p><h2 id="homepage-setup" className="text-3xl mt-1.5">{t('A fresh graduate. Two years. One question.', 'Fresh graduate. Two years. One question.')}</h2><p className="muted mt-2">{t('Your degree is ready, NEPA has taken light, and your cousin in Northland says “come.” Set up your life and see what happens next.', 'Your degree don ready, NEPA don take light, and your cousin for Northland say “come.” Set your life up make we see wetin go happen.')}</p></div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"><div className="grid gap-4 min-w-0"><Appearance player={player} set={set} t={t} /></div><Scene city={player.city} player={player} className="home-look-scene"><div className="scene-content"><span className="scene-badge">{t('YOUR LOOK', 'YOUR LOOK')}</span><h2>{player.name || t('New graduate', 'New graduate')}</h2></div></Scene></div>
      <fieldset><legend>{t('Home city', 'Home city')}</legend><CityCards player={player} set={set} t={t} /></fieldset>
      <Traits player={player} set={set} t={t} />
      <label className="field max-w-sm">{t('Your starting mindset', 'Wetin dey your mind?')}<select value={player.path} onChange={e => set({ ...player, path: +e.target.value })}>{paths.map((p, i) => <option key={p} value={i}>{t(p, ['I never decide', 'I wan build here', 'My passport ready'][i])}</option>)}</select></label>
      <div className="grid gap-3 sm:flex sm:flex-wrap"><button className="button primary" disabled={!player.name.trim()}>{t('Start my life', 'Start my life')} <Icon name="arrow" size={17} /></button><Btn onClick={share}><Icon name="share" size={17} /> {t('Share Japa or Stay with a friend', 'Share Japa or Stay with your padi')}</Btn></div>
    </form>
  </>
}
function ClockView({ game, t, pay, go }: { game: Game; t: Translate; pay: () => void; go: () => void }) {
  const count = Math.max(0, game.rentDue - game.week)
  return <><PageTitle kicker="E NO DEY SLEEP" title="Wahala Clock" subtitle={t('The deadlines that won’t wait for you.', 'These deadlines no go wait for you.')} />
    <div className="interior-grid"><section className={`panel feature-panel clock-view ${count <= 1 ? 'warning-panel' : ''}`}><ClockFace count={count} /><span className="eyebrow">{t('RENT REMINDER', 'RENT REMINDER')}</span><h2>{count ? `${count} ${count === 1 ? 'week' : 'weeks'} ${t('left', 'remain')}` : t('Due this week', 'Na this week')}</h2><p className="muted">{t('Pay before your landlord pays you a visit.', 'Pay before landlord come knock.')}</p><Btn kind="primary" disabled={game.cash < 85000 || game.phase !== 'life'} onClick={pay}>{t('Pay rent now', 'Pay rent now')} · ₦85,000</Btn></section>
      <section className="panel feature-panel"><h2>{t('On the calendar', 'Wetin dey calendar')}</h2><div className="list"><div><Icon name="home" /><strong>{t('Next rent', 'Next rent')}</strong><span>Week {game.rentDue}</span></div><div><Icon name="bank" /><strong>{t('Loan repayment', 'Loan payment')}</strong><span>{game.debt ? `${money(Math.min(game.payment, game.debt))} ${t('this week', 'this week')}` : '—'}</span></div><div><Icon name="flag" /><strong>{t('Decision day', 'Decision day')}</strong><span>Week 104</span></div></div><Btn onClick={go}>{t('Back to Weekly Life', 'Back to your week')} <Icon name="arrow" size={17} /></Btn></section>
    </div>
  </>
}
function Daily({ game, t }: { game: Game; t: Translate }) {
  const [now, setNow] = useState(() => new Date())
  const day = dailyNumber(now), key = `daily-${day}`, [answer, setAnswer] = useState<{ day: number; value: number } | null>(null)
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 30000); return () => clearInterval(timer) }, [])
  const event = dailyEvent(day)
  const pick = answer?.day === day ? answer.value : readStore<number | null>(key, null)
  const hours = Math.ceil(((day + 1) * 86400000 - now.getTime()) / 3600000)
  return <><PageTitle kicker="DAILY WAHALA" title={t('Daily Challenge', 'Daily Challenge')} subtitle={t('A fresh dilemma every day. Your main life stays untouched.', 'New wahala every day. E no go touch your main game.')} />
    <section className="panel feature-panel max-w-2xl"><div className="panel-heading"><h2>{t(event.title, event.pg)}</h2><span className="badge gold">{t('Next in', 'Next in')} {hours}h</span></div>
      {pick === null ? <EventCard event={event} game={game} t={t} choose={i => { writeStore(key, i); setAnswer({ day, value: i }) }} /> : <div className="daily-result"><Icon name="check" size={28} /><h3>{t('Today’s wahala handled.', 'You don handle today wahala.')}</h3><p>{t(event.choices[pick].en, event.choices[pick].pg)}</p><p className="muted">{t('Come back tomorrow for another round.', 'Come back tomorrow for another one.')}</p></div>}
    </section>
  </>
}
const arenaFaces = [{ name: 'Bisi', face: 1, cash: 1450000, stats: [64, 84, 63, 58, 68] }, { name: 'Musa', face: 2, cash: 1155000, stats: [83, 74, 87, 69, 51] }, { name: 'Amaka', face: 3, cash: 972000, stats: [71, 81, 72, 79, 92] }]
function Arena({ game, t, notify, share, live }: { game: Game; t: Translate; notify: (s: string) => void; share: (text: string) => Promise<void>; live: boolean }) {
  const [mode, setMode] = useState('lobby'), [metric, setMetric] = useState(-1)
  const participants = [{ name: game.player.name, face: 0, cash: game.cash - game.debt, stats: game.stats }, ...arenaFaces]
  const value = (p: typeof participants[number], i = metric) => i < 0 ? p.cash : p.stats[i]
  const ranked = [...participants].sort((a, b) => value(b) - value(a))
  const champs = [-1, 0, 1, 2, 3, 4].map(i => ({ label: i < 0 ? t('Money', 'Money') : t(stats[i].name, stats[i].pg), person: [...participants].sort((a, b) => value(b, i) - value(a, i))[0], icon: i < 0 ? 'wallet' : stats[i].icon }))
  const invite = async () => { const url = new URL(location.href); url.hash = 'arena'; try { await share(url.toString()); notify(t('Arena preview link ready.', 'Arena link don ready.')) } catch { /* share dismissed */ } }
  return <><PageTitle kicker="BRAGGING RIGHTS" title="Challenge Arena" subtitle={t('Who’s got the deepest pockets this week?', 'Who get money pass this week?')}><span className="badge gold">{t('PRACTICE LOBBY', 'PRACTICE LOBBY')}</span></PageTitle>
    <div className="flex gap-2 flex-wrap mb-4"><button className="button plain" aria-pressed={mode === 'lobby'} onClick={() => setMode('lobby')}>{t('Lobby', 'Lobby')}</button><button className="button plain" aria-pressed={mode === 'board'} onClick={() => setMode('board')}>{t('Leaderboard', 'Leaderboard')}</button>{live && <a className="button primary" href={`${import.meta.env.BASE_URL}japa-or-stay.html#arena`}>{t('Open live Arena', 'Open live Arena')} <Icon name="arrow" size={17} /></a>}</div>
    {mode === 'lobby' ? <div className="interior-grid"><section className="panel feature-panel"><div className="panel-heading"><h2>Odogwu of the Week</h2><span className="badge">W{game.week}</span></div><div className="podiums">{[arenaFaces[1], arenaFaces[0], arenaFaces[2]].map((p, i) => <div key={p.name}><Face who={p.face} name={p.name} /><strong>{p.name}</strong><div style={{ height: i === 1 ? 78 : i === 0 ? 57 : 44 }}>{[2, 1, 3][i]}</div></div>)}</div><Btn kind="primary" onClick={() => setMode('board')}>{t('See leaderboard', 'See who dey lead')} <Icon name="arrow" size={17} /></Btn></section>
      <section className="panel feature-panel"><span className="gold"><Icon name="users" size={27} /></span><h2>{t('Invite your people', 'Call your people')}</h2><p className="muted">{t('This preview uses sample rivals and updates with your run. Share the preview link to let friends try it on their own devices.', 'This preview get sample players and e dey follow your game. Share am make your people try.')}</p><Btn onClick={invite}><Icon name="share" size={17} /> {t('Share preview link', 'Share preview link')}</Btn>{!live && <p className="muted">{t('Live rooms require the deployed Arena server.', 'Live rooms need Arena server.')}</p>}</section></div>
      : <div className="interior-grid"><section className="panel feature-panel"><div className="panel-heading"><h2>{t('Weekly leaderboard', 'Weekly leaderboard')}</h2><span className="badge">W{game.week}</span></div><label className="field">{t('Rank by', 'Rank by')}<select value={metric} onChange={e => setMetric(+e.target.value)}><option value={-1}>{t('Money', 'Money')}</option>{stats.map((s, i) => <option key={s.name} value={i}>{t(s.name, s.pg)}</option>)}</select></label><div className="ranking">{ranked.map((p, i) => <div key={`${p.name}-${p.face}`}><span className="mono gold">#{i + 1}</span><Face who={p.face} name={p.name} /><strong>{p.name}</strong><div className="stat-track"><i key={metric} style={{ width: `${clamp(value(p) / Math.max(1, value(ranked[0])) * 100)}%` }} /></div><span className="mono">{metric < 0 ? money(p.cash) : value(p)}</span></div>)}</div></section><section className="panel feature-panel"><h2>{t('Stat champions', 'Stat champions')}</h2><div className="list">{champs.map(c => <div key={c.label}><Icon name={c.icon} size={17} /><strong>{c.label}</strong><span>{c.person.name}</span><Icon name="trophy" size={16} /></div>)}</div></section></div>}
  </>
}
function StoryChart({ game, t }: { game: Game; t: Translate }) {
  const names = [{ name: t('Money', 'Money'), color: '#f3b53a' }, ...stats.map(s => ({ name: t(s.name, s.pg), color: s.name === 'Energy' ? '#f19566' : s.color }))]
  const [visible, setVisible] = useState(names.map(() => true))
  const max = Math.max(1, ...game.history.map(w => Math.abs(w.cash)))
  const points = (index: number) => {
    const p = game.history.map(w => [35 + (w.week - 1) / 103 * 580, 170 - (index === 0 ? w.cash / max * 75 + 75 : w.stats[index - 1] * 1.5)])
    return p.map((v, i) => i === 0 ? `M${v.join(' ')}` : `C${(v[0] + p[i - 1][0]) / 2} ${p[i - 1][1]} ${(v[0] + p[i - 1][0]) / 2} ${v[1]} ${v.join(' ')}`).join(' ')
  }
  return <section className="panel feature-panel"><h2>{t('Your life in numbers', 'Your life for numbers')}</h2><p className="muted">{t('Cash is scaled to your peak balance. Tap a stat to show or hide its line.', 'Money line follow your highest balance. Tap any stat to show or hide am.')}</p>
    <svg viewBox="0 0 650 210" className="story-chart" role="img" aria-label="Six life stats plotted across the run">{[20, 70, 120, 170].map(y => <path key={y} d={`M35 ${y}H615`} stroke="currentColor" opacity=".16" />)}{names.map((s, i) => visible[i] && <path key={s.name} pathLength="1" className="story-line" d={points(i)} fill="none" stroke={s.color} strokeWidth="2.5" />)}<text x="35" y="196">W1</text><text x="298" y="196">W52</text><text x="580" y="196">W104</text></svg>
    <div className="flex gap-2 flex-wrap">{names.map((s, i) => <button key={s.name} className="button plain stat-chip" aria-pressed={visible[i]} onClick={() => setVisible(v => v.map((x, j) => i === j ? !x : x))}><span style={{ background: s.color }} /> {s.name}</button>)}</div>
  </section>
}
function Settlement({ game, t, decide, returnToLife, fast }: { game: Game; t: Translate; decide: (end: Result['ending']) => void; returnToLife: () => void; fast?: () => void }) {
  const ready = game.phase === 'settle', japa = game.visa === 4
  return <><PageTitle kicker="03 / SETTLE" title={t('The big decision', 'The big choice')} subtitle={ready ? t('Two years down. What comes next is yours to choose.', 'Two years don pass. Na you go choose wetin next.') : t('Decision day comes after you finish Week 104.', 'You go choose after Week 104 finish.')} />
    <div className="city-grid ending-grid">{([{ name: 'Stay', city: game.player.city, en: 'Put down roots and build a life at home.', pg: 'Stay house build your life.' }, { name: 'Japa', city: 4, en: 'Take the flight and start a new chapter in Northland.', pg: 'Enter plane go start again for Northland.' }] as const).map(o => <section key={o.name} className="panel feature-panel"><Scene city={o.city} className="decision-scene" /><h2>{o.name}</h2><p className="muted">{t(o.en, o.pg)}</p><Btn kind={o.name === 'Japa' ? 'plain' : 'primary'} disabled={!ready || (o.name === 'Japa' && !japa)} onClick={() => decide(o.name)}>{o.name === 'Japa' && !japa ? t('Visa required', 'You need visa') : o.name} <Icon name={o.name === 'Japa' && !japa ? 'lock' : 'arrow'} size={17} /></Btn></section>)}</div>
    {!ready && <div className="flex flex-wrap gap-3 mt-5"><Btn onClick={returnToLife}>{t('Back to life', 'Back to your week')}</Btn>{fast && <Btn onClick={fast}>{t('Simulate demo to Week 104', 'Fast-forward demo to Week 104')} <Icon name="arrow" size={17} /></Btn>}</div>}
  </>
}
function End({ game, t, fresh, share, notify }: { game: Game; t: Translate; fresh: () => void; share: (text: string) => Promise<void>; notify: (s: string) => void }) {
  const japa = game.ending === 'Japa', place = cities[japa ? 4 : game.player.city]
  const summary = `${game.player.name} chose ${game.ending} in Japa or Stay. Week ${game.week}/104 · ${place.name} · ${money(game.cash)}`
  function poster() {
    const canvas = document.createElement('canvas'); canvas.width = 900; canvas.height = 1125
    const ctx = canvas.getContext('2d'); if (!ctx) return
    const img = new Image()
    const draw = () => {
      ctx.fillStyle = '#07130e'; ctx.fillRect(0, 0, 900, 1125)
      if (img.complete && img.naturalWidth) ctx.drawImage(img, 0, 0, 900, 530)
      const gradient = ctx.createLinearGradient(0, 260, 0, 590); gradient.addColorStop(0, '#07130e00'); gradient.addColorStop(1, '#07130e'); ctx.fillStyle = gradient; ctx.fillRect(0, 260, 900, 330)
      ctx.fillStyle = '#ffd777'; ctx.font = 'bold 26px sans-serif'; ctx.fillText('JAPA OR STAY  /  A NAIJA LIFE SIM', 62, 588)
      ctx.fillStyle = '#f7f3e8'; ctx.font = 'bold 65px sans-serif'; ctx.fillText(`${game.player.name} chose ${game.ending}.`, 62, 686, 776)
      ctx.font = '32px sans-serif'; ctx.fillText(`${place.name}  ·  Week ${game.week} of 104`, 62, 758)
      ctx.font = 'bold 55px monospace'; ctx.fillStyle = '#ffd777'; ctx.fillText(money(game.cash), 62, 865)
      ctx.font = '25px sans-serif'; ctx.fillStyle = '#f7f3e8'; stats.forEach((s, i) => ctx.fillText(`${s.name} ${game.stats[i]}`, 62 + i % 3 * 263, 955 + Math.floor(i / 3) * 62, 238))
      const a = document.createElement('a'); a.download = 'japa-or-stay-life.png'; a.href = canvas.toDataURL('image/png'); a.click()
    }
    img.onload = draw; img.onerror = draw; img.src = asset(place.id)
  }
  return <><PageTitle kicker="04 / END" title={t('A life well played', 'You play this life well')} subtitle={t('Not a perfect life. Your life.', 'E no perfect. Na your own.')}/><Scene city={japa ? 4 : game.player.city} player={game.player} scores={game.stats} flight={japa} className="home-scene ending-hero"><div className="scene-content"><span className="scene-badge"><Icon name="flag" size={14} /> {place.name} · W{game.week}</span><h2>{game.player.name} {t('chose', 'choose')} {game.ending}.</h2><p className="mono">{money(game.cash)} {t('in the wallet', 'for wallet')}</p><div className="flex flex-wrap gap-2 mt-5"><Btn kind="primary" onClick={poster}><Icon name="share" size={17} /> {t('Download life card', 'Save life card')}</Btn><Btn kind="glass" onClick={() => { void share(summary).then(() => notify(t('Story ready to share.', 'Story ready to share.'))).catch(() => {}) }}>{t('Share summary', 'Share your gist')}</Btn></div></div></Scene><div className="mt-4"><StoryChart game={game} t={t} /></div><div className="mt-4"><Btn onClick={fresh}>{t('Start another life', 'Start another life')} <Icon name="arrow" size={17} /></Btn></div></>
}
function Help({ t, start }: { t: Translate; start: () => void }) {
  const tips = [['Plan your start', 'Pick where you’ll live, how you look, and what you’re leaning toward.', 'Plan your start', 'Pick where you wan live, your look, and wetin dey your mind.'], ['Play the week', `Spend ${WEEKLY_BLOCKS} time blocks on actions. Tap a tile or drag a gold block onto it. Rest when energy drops.`, 'Play the week', `Use ${WEEKLY_BLOCKS} blocks do your work. Tap tile or drag gold block put am. Rest when strength low.`], ['Expect wahala', 'End the week, then swipe or tap to answer the event. Food, rent, and debt can change your balance.', 'Wahala go come', 'Close week, then swipe or tap choose. Food, rent and gbese fit change your balance.'], ['Choose your road', 'After the Week 104 event, choose Stay or unlock Japa by finishing the four Embassy steps.', 'Choose your road', 'After Week 104, choose Stay or finish four Embassy steps make you fit Japa.']]
  return <><PageTitle kicker="THE PLAYBOOK" title={t('How to play', 'How to play')} subtitle={t('A little planning. A lot of improvising.', 'Plan small. Improvise plenty.')} /><section className="panel feature-panel max-w-3xl"><ol className="help-steps">{tips.map(([title, desc, pg, pd], i) => <li key={title}><span>0{i + 1}</span><div><h2>{t(title, pg)}</h2><p className="muted">{t(desc, pd)}</p></div></li>)}</ol><p className="muted">{t('Solo runs are saved on this device. Northland is fictional; this is not immigration or financial advice.', 'Solo game dey save for this device. Northland na fiction; no be immigration or money advice.')}</p><Btn kind="primary" onClick={start}>{t('Start a new life', 'Start new life')} <Icon name="arrow" size={17} /></Btn><a className="text-button" href={`${import.meta.env.BASE_URL}japa-or-stay.html`}>{t('Play the original game', 'Play the original game')} <Icon name="chevron" size={15} /></a></section></>
}
async function shareText(text: string) {
  if (navigator.share) { await navigator.share({ title: 'Japa or Stay', text }); return }
  if (navigator.clipboard) { await navigator.clipboard.writeText(text); return }
  const input = document.createElement('textarea'); input.value = text
  document.body.append(input); input.select(); const success = document.execCommand('copy'); input.remove()
  if (!success) throw new Error('Clipboard is unavailable')
}
function App() {
  const [game, setGame] = useState(() => upgradeTimeBudget(readStore('run', newGame(defaultPlayer, true))))
  const [demo, setDemo] = useState(() => readStore('demo', true))
  const [view, setView] = useState<View>(() => location.hash === '#arena' ? 'arena' : 'home')
  const [pg, setPg] = useState(() => readStore('pidgin', false))
  const [light, setLight] = useState(() => readStore('light', false))
  const [sound, setSound] = useState(() => readStore('sound', false))
  const [liveArena, setLiveArena] = useState(false)
  const [draft, setDraft] = useState<Player>(defaultPlayer)
  const [menu, setMenu] = useState(false), [popup, setPopup] = useState<Popup>(() => game.event && view === 'life' ? 'event' : null)
  const [memory, setMemory] = useState<Memory | null>(null), [msg, setMsg] = useState('')
  const [hall, setHall] = useState(() => readStore<Result[]>('hall', []))
  const [diff, setDiff] = useState(0), [deltas, setDeltas] = useState<number[]>([]), [celebrate, setCelebrate] = useState(false)
  const msgTimer = useRef<number | undefined>(undefined), effectTimer = useRef<number | undefined>(undefined), audio = useRef<AudioContext | null>(null)
  const main = useRef<HTMLElement>(null), moved = useRef(false)
  const t: Translate = (en, pidgin) => pg ? pidgin : en
  const city = cities[game.player.city], year = game.week <= 52 ? 1 : 2, pct = Math.round(game.week / 104 * 100)
  const daylight = timeOfDay(game.blocks)
  useEffect(() => { writeStore('run', game) }, [game])
  useEffect(() => { writeStore('demo', demo) }, [demo])
  useEffect(() => { writeStore('hall', hall) }, [hall])
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark'; writeStore('light', light) }, [light])
  useEffect(() => { document.documentElement.lang = pg ? 'pcm' : 'en'; writeStore('pidgin', pg) }, [pg])
  useEffect(() => { writeStore('sound', sound) }, [sound])
  useEffect(() => {
    const abort = new AbortController()
    fetch('/api/health', { signal: abort.signal, cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(d => setLiveArena(d?.ok === true)).catch(() => {})
    return () => abort.abort()
  }, [])
  useEffect(() => { if (moved.current && !popup) main.current?.focus({ preventScroll: true }) }, [view, popup])
  function notify(text: string) {
    window.clearTimeout(msgTimer.current); setMsg(text)
    msgTimer.current = window.setTimeout(() => setMsg(''), 2800)
  }
  function feedback(good: boolean, enabled = sound) {
    navigator.vibrate?.(good ? 15 : [14, 35, 16])
    if (!enabled || !('AudioContext' in window)) return
    try {
      const ctx = audio.current ??= new AudioContext()
      if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
      const osc = ctx.createOscillator(), gain = ctx.createGain(), time = ctx.currentTime
      osc.type = 'sine'; osc.frequency.setValueAtTime(good ? 575 : 180, time); osc.frequency.exponentialRampToValueAtTime(good ? 950 : 110, time + .14)
      gain.gain.setValueAtTime(.11, time); gain.gain.exponentialRampToValueAtTime(.001, time + .18)
      osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(time + .2)
    } catch { /* Audio may be blocked by the browser. */ }
  }
  function navigate(to: View) {
    const dest = to === 'life' && game.phase !== 'life' ? game.phase : to
    moved.current = true; setView(dest); setMenu(false); setPopup(dest === 'life' && game.event ? 'event' : null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function change(next: Game) {
    setGame(next); setDiff(next.cash - game.cash); setDeltas(next.stats.map((v, i) => v - game.stats[i]))
    window.clearTimeout(effectTimer.current); effectTimer.current = window.setTimeout(() => { setDiff(0); setDeltas([]) }, 1400)
  }
  function act(i: number) {
    const next = useAction(game, i)
    if (next === game) return
    change(next); feedback(next.cash >= game.cash)
    notify(i === 5 ? `${t('Visa step completed', 'Visa step don finish')}: ${t(visa[game.visa].title, visa[game.visa].pg)}` : `${t(actions[i].name, actions[i].pg)} · ${game.cash === next.cash ? `${next.blocks} ${t('blocks left', 'blocks remain')}` : `${next.cash > game.cash ? '+' : ''}${money(next.cash - game.cash)}`}`)
  }
  function begin() { setDraft(defaultPlayer); navigate('creator') }
  function shareGame() {
    const url = new URL(location.href); url.hash = ''
    void shareText(url.href).then(() => notify(t('Game link ready to share.', 'Game link ready to share.'))).catch(e => { if (e?.name !== 'AbortError') notify(t('Couldn’t share the link. Copy the address from your browser.', 'Link no share. Copy the address from your browser.')) })
  }
  function start() {
    if (!draft.name.trim()) return
    change(newGame({ ...draft, name: draft.name.trim() })); setDemo(false); setView('life'); setPopup(null); setMenu(false); window.scrollTo(0, 0)
    notify(t(`Welcome to ${cities[draft.city].name}.`, `You don reach ${cities[draft.city].name}.`))
  }
  function closeWeek() {
    setGame({ ...game, event: eventFor(game) }); setPopup('event'); feedback(true)
  }
  function resolve(i: number) {
    const next = finishWeek(game, i)
    change(next); feedback(next.cash >= game.cash); setPopup(null)
    if (next.phase === 'settle') { navigate('settle'); setPopup(null); return }
    notify(`${t('Welcome to week', 'You don reach week')} ${next.week}`)
  }
  function decide(ending: Result['ending']) {
    if (game.phase !== 'settle' || (ending === 'Japa' && game.visa < 4)) return
    change(endGame(game, ending)); setHall(h => [{ player: game.player, ending, week: game.week, cash: game.cash }, ...h].slice(0, 30)); setCelebrate(true); feedback(true); navigate('end')
    window.setTimeout(() => setCelebrate(false), 2000)
  }
  function fastForward() {
    if (!demo || game.phase !== 'life') return
    let next = game
    while (next.phase === 'life') {
      if (!next.event) {
        if (next.visa < 4) next = useAction(next, 5)
        next = useAction(useAction(next, 0), 4)
        next = { ...next, event: eventFor(next) }
      }
      next = finishWeek(next, next.stats[0] < 55 ? 0 : 1)
    }
    change(next); notify(t('Demo reached decision day.', 'Demo don reach decision day.'))
  }
  const selectMemory = (m: Memory) => { setMemory(m); setPopup('memory') }
  const phase = ['creator', 'city', 'home'].includes(view) ? 0 : view === 'settle' ? 2 : view === 'end' ? 3 : 1
  const isLife = ['life', 'settle', 'end', 'creator', 'city'].includes(view)
  const title = nav.flatMap(group => [...group.items]).find(item => item[0] === view)
  return <div className="shell">
    {menu && <Modal title={t('Game menu', 'Game menu')} close={() => setMenu(false)} className="mobile-dialog"><Navigation view={view} t={t} go={navigate} /><div className="flex flex-wrap mt-4 gap-2"><Btn onClick={begin}><Icon name="plus" size={17} /> {t('New life', 'New life')}</Btn><Btn onClick={() => { setSound(!sound); if (!sound) feedback(true, true) }}><Icon name={sound ? 'audio' : 'mute'} size={17} /> {sound ? t('Mute audio', 'Mute audio') : t('Enable audio', 'Enable audio')}</Btn></div></Modal>}
    <aside className="sidebar">
      <Brand go={() => navigate('home')} />
      <Navigation view={view} t={t} go={navigate} />
      <div className="sidebar-foot">
        <button className="sidebar-profile" onClick={() => navigate('life')}><Face who={0} name="" /><span><strong>{game.player.name}</strong><small>{city.name} · {t('Year', 'Year')} {year}</small></span><Icon name="chevron" size={15} /></button>
        <button className="button plain start-new" onClick={begin}><Icon name="plus" size={17} /> {t('New life', 'New life')}</button>
      </div>
    </aside>
    <div className="main-shell">
      <header className="topbar">
        <div className="mobile-brand"><button className="icon-button" aria-label="Open game menu" aria-expanded={menu} onClick={() => setMenu(true)}><Icon name="menu" /></button><Brand go={() => navigate('home')} /></div>
        <div className="breadcrumb"><span>{t('My game', 'My game')}</span><Icon name="chevron" size={13} /><strong>{title ? t(title[2], title[3]) : ['Plan', 'Life', 'Settle', 'End'][phase]}</strong></div>
        <div className="top-controls">
          <div className="languages" role="group" aria-label="Game language"><button aria-label="English" aria-pressed={!pg} onClick={() => setPg(false)}>EN</button><button aria-label="Nigerian Pidgin" aria-pressed={pg} onClick={() => setPg(true)}>PG</button></div>
          <button className="icon-button audio-toggle" aria-label={sound ? 'Mute game sounds' : 'Enable game sounds'} aria-pressed={sound} onClick={() => { setSound(!sound); if (!sound) feedback(true, true) }}><Icon name={sound ? 'audio' : 'mute'} size={18} /></button>
          <button className="icon-button" aria-label={light ? 'Enable dark mode' : 'Enable light mode'} aria-pressed={light} onClick={() => setLight(!light)}><Icon name={light ? 'moon' : 'sun'} size={19} /></button>
        </div>
      </header>
      <main className="main-content" ref={main} tabIndex={-1}>
        <div className="view-enter" key={view}>
          {view === 'life' && <>
            <PageTitle kicker={t('THE TWO-YEAR JOURNEY', 'THE TWO-YEAR JOURNEY')} title={t('Weekly Life', 'Life This Week')} subtitle={t('Two years to find your feet. What’s the move this week?', 'Two years to find your feet. Wetin be your move this week?')}>
              <div className="phase-tabs" aria-label="Game phases">{['Plan', 'Life', 'Settle', 'End'].map((s, i) => <button key={s} aria-current={phase === i ? 'step' : undefined} onClick={() => i === 0 ? begin() : navigate((['creator', 'life', 'settle', 'end'] as const)[i])} disabled={i === 3 && !game.ending}><span>0{i + 1}</span>{s}</button>)}</div>
            </PageTitle>
            <div className="dashboard">
              <div className="life-main">
                <Scene city={game.player.city} blocks={game.blocks} player={game.player} scores={game.stats} className="hero">
                  <div className="scene-content">
                    <div className="hero-badges"><span className="scene-badge"><Icon name="pin" size={15} /> {city.name}, Nigeria</span><span className="scene-badge weather-badge"><Icon name={daylight === 'Night' ? 'moon' : 'sun'} size={15} /> {daylight === 'Day' ? city.weather : daylight}</span></div>
                    <h2>{t(city.line, city.pg)}</h2><p>{t(`How far, ${game.player.name}? The city is yours today.`, `How far, ${game.player.name}? Na your city today.`)}</p>
                  </div>
                  <div className="hero-week"><div className="week-count"><span className={label}>{t('YOUR TWO YEARS', 'YOUR TWO YEARS')}</span><strong>Week {game.week} <span>of 104</span></strong></div><div className="hero-progress" role="progressbar" aria-label="Journey progress" aria-valuenow={game.week} aria-valuemax={104}><i style={{ width: `${pct}%` }} /></div><span className="scene-badge year-badge">YEAR {year}</span></div>
                </Scene>
                <ActionPanel game={game} t={t} act={act} end={closeWeek} />
                <Road game={game} t={t} open={() => setPopup('timeline')} select={selectMemory} />
              </div>
              <aside className="life-side" aria-label={t('Life at a glance', 'See your life')}>
                <Wallet game={game} t={t} open={() => setPopup('flow')} diff={diff} deltas={deltas} />
                <Tug pull={game.pull} t={t} go={() => navigate('settle')} />
                <WahalaCard game={game} t={t} go={() => navigate('clock')} />
                <section className="panel city-friend"><Face who={city.face} name={city.friend} /><div><p className={label}>{t('YOUR CITY FRIEND', 'YOUR CITY PADI')}</p><h2>{city.friend}</h2><p className="muted">{t('“No pressure. Just one week at a time.”', '“No pressure. Na one week at a time.”')}</p></div></section>
              </aside>
            </div>
          </>}
          {view === 'home' && <Home t={t} player={draft} set={setDraft} game={game} demo={demo} start={start} resume={() => navigate('life')} go={navigate} share={shareGame} live={liveArena} />}
          {view === 'creator' && <Creator player={draft} set={setDraft} t={t} next={() => navigate('city')} />}
          {view === 'city' && <CityPick player={draft} set={setDraft} t={t} start={start} back={() => navigate('creator')} />}
          {view === 'bank' && <Banker game={game} t={t} change={change} open={() => setPopup('flow')} notify={notify} />}
          {view === 'embassy' && <Embassy game={game} t={t} act={() => act(5)} />}
          {view === 'clock' && <ClockView game={game} t={t} go={() => navigate('life')} pay={() => { change(transaction({ ...game, rentDue: Math.max(game.rentDue, game.week) + 13 }, -85000, 'Rent')); feedback(true); notify(t('Rent paid. Breathe easy.', 'Rent don pay. Rest your mind.')) }} />}
          {view === 'daily' && <Daily game={game} t={t} />}
          {view === 'arena' && <Arena game={game} t={t} notify={notify} share={shareText} live={liveArena} />}
          {view === 'help' && <Help t={t} start={begin} />}
          {view === 'settle' && <Settlement game={game} t={t} decide={decide} returnToLife={() => navigate('life')} fast={demo ? fastForward : undefined} />}
          {view === 'end' && game.ending && <End game={game} t={t} fresh={begin} share={shareText} notify={notify} />}
          {view === 'hall' && <><PageTitle kicker="THE ARCHIVE" title={t('Hall of Lives', 'Lives We Don Live')} subtitle={t('Different choices. Different versions of you.', 'Different choices, different versions of you.')} /><section className="panel feature-panel max-w-3xl"><h2>{t('Completed lives', 'Lives wey finish')}</h2>{hall.length ? <div className="list">{hall.map((r, i) => <div key={i}><Face who={0} name="" /><strong>{r.player.name} · {r.ending}</strong><span>{cities[r.ending === 'Japa' ? 4 : r.player.city].name}</span><span className="mono gold">{money(r.cash)}</span></div>)}</div> : <p className="muted">{t('No completed lives yet. Your first story belongs here when it’s done.', 'No life don finish yet. Your first story go show here.')}</p>}<Btn onClick={() => navigate('life')}>{t('Back to your life', 'Back to your life')} <Icon name="arrow" size={17} /></Btn></section></>}
        </div>
        <footer className="main-footer"><span>Japa <i>or</i> Stay <span>·</span> {t('Made for the hustle.', 'For the hustle.')}</span><span><i /> {demo && isLife ? t('Sample run', 'Sample run') + ' · ' : ''}{t('Saved on this device', 'Saved for this device')}</span></footer>
      </main>
    </div>
    {popup === 'flow' && <Modal title={t('Where the money goes', 'Where money dey go')} close={() => setPopup(null)}><Flow game={game} t={t} /></Modal>}
    {popup === 'timeline' && <Modal title={t('Two years, one road', 'Two years, one road')} close={() => setPopup(null)}><Road game={game} t={t} open={() => {}} select={selectMemory} full /></Modal>}
    {popup === 'memory' && memory && <Modal title={memory.title} close={() => setPopup(null)}><p className="eyebrow gold">WEEK {memory.week}</p><p className="my-4">{memory.text}</p><Btn onClick={() => setPopup('timeline')}>{t('View full timeline', 'See full timeline')} <Icon name="arrow" size={17} /></Btn></Modal>}
    {popup === 'event' && game.event && <Modal title={t(events[game.event].title, events[game.event].pg)} className={game.event === 'rent' || game.event === 'flood' ? 'shake' : ''}><EventCard event={events[game.event]} game={game} t={t} choose={resolve} /></Modal>}
    <div role="status" className={`toast ${msg ? 'shown' : ''}`}>{msg && <><Icon name="spark" size={17} />{msg}</>}</div>
    {celebrate && <div className="confetti" aria-hidden="true">{Array.from({ length: 33 }, (_, i) => <i key={i} style={css({ '--x': `${i * 37 % 100}%`, '--d': `${i % 5 / 10}s`, '--c': [ '#F3B53A', '#4BD891', '#FF7A6B', '#8495FF'][i % 4] })} />)}</div>}
  </div>
}
function Navigation({ view, t, go }: { view: View; t: Translate; go: (to: View) => void }) {
  return <nav className="navigation" aria-label="Game screens">{nav.map(group => <div className="nav-group" key={group.title}><p className={label}>{group.title}</p>{group.items.map(([to, icon, en, pg]) => <button key={to} aria-current={view === to ? 'page' : undefined} onClick={() => go(to)}><Icon name={icon} size={18} /><span>{t(en, pg)}</span>{to === 'daily' && <i className="nav-dot" />}</button>)}</div>)}</nav>
}
const openLiveInvite = () => {
  if (location.hash.startsWith('#arena/')) {
    location.replace(`${import.meta.env.BASE_URL}japa-or-stay.html${location.hash}`)
    return true
  }
  return false
}
window.addEventListener('hashchange', openLiveInvite)
if (!openLiveInvite()) createRoot(document.getElementById('root')!).render(<App />)

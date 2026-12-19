'use client'

/**
 * Vinyl Carousel: a record crate in CSS 3D. Scroll, drag or use the arrow keys to flip through the records; click or
 * press Enter to pull one out and its vinyl slides out and spins. Records drop in on first view, the crate turns with
 * the pointer, and the title, artist and details of the current record animate beside it. Honours reduced motion.
 *
 * Dependencies: react, motion.
 *
 * Usage (it fills its nearest positioned parent):
 * <div className="relative h-[640px]">
 *   <VinylCarousel records={[{ title: 'Slow Orbit', artist: 'Marlo Vance', year: 1979, tracks: 8, pattern: 'sun' }]} />
 * </div>
 */

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ComponentProps, CSSProperties, KeyboardEvent } from 'react'

// Third-party Imports
import { LazyMotion, domAnimation, m } from 'framer-motion'

type ClassValue = string | false | null | undefined

/** Joins class names, skipping empty ones */
const cn = (...classes: ClassValue[]) => classes.filter(Boolean).join(' ')

/** The artwork drawn on a sleeve when it has no image */
export type VinylCarouselPattern =
  'sun' | 'stripes' | 'grid' | 'blob' | 'type' | 'waves' | 'checker' | 'sunset' | 'bar' | 'dots'

/** What the crate is made of: grained wood, painted planks, or a plastic milk crate with see-through holes */
export type VinylCarouselCrate = 'wood' | 'painted' | 'plastic'

/** Where the copy sits on wide screens: left of the crate, right of it, or above it (always above on narrow ones) */
export type VinylCarouselLayout = 'left' | 'right' | 'top'

/** One record in the crate */
export interface VinylCarouselRecord {
  /** The album name, on the sleeve and as the big title. Default `''`. */
  title?: string

  /** Who made it, under the title; its first word is printed on the vinyl label. Default `''`. */
  artist?: string

  /** Optional category badge shown above the record title. */
  category?: string

  /** Optional freeform period/meta line shown instead of numeric year. */
  meta?: string

  /** The release year. */
  year?: number

  /** How many tracks, for the format line. */
  tracks?: number

  /** The sleeve's drawn artwork, used when there is no image. Default `'sun'`. */
  pattern?: VinylCarouselPattern

  /** A cover image filling the sleeve; empty draws the pattern. Default `''`. */
  image?: string

  /** A big letter printed over the artwork; empty hides it. Default `''`. */
  letter?: string

  /** The sleeve's paper colour, also the vinyl label's lettering. Default `#f0e4cf`. */
  baseColor?: string

  /** The pattern's main colour, also the vinyl label. Default `#ff6a2b`. */
  mainColor?: string

  /** The pattern's second colour. Default `#2a1a12`. */
  accentColor?: string

  /** The lettering on the sleeve. Default `#2a1a12`. */
  inkColor?: string
}

/** A typeface. The component does not load fonts: add the font to your app. */
export interface VinylCarouselFont {
  /** CSS font family name. Empty uses the fallback stack. */
  fontFamily?: string
  /** CSS font weight. */
  fontWeight?: number
}

/**
 * Props for VinylCarousel. It fills its nearest positioned parent: put it inside a `relative` element with a height.
 */
export interface VinylCarouselProps extends Omit< ComponentProps< 'section'>, 'children'> {
  /** The surface behind the crate. Default `var(--color-background)`. */
  backgroundColor?: string

  /** The warm lamp light over the crate. Default `#ffa86029`. */
  glowColor?: string

  /** The dark pool of shadow along the bottom edge. Default `#000000b3`. */
  vignetteColor?: string

  /** The title, the counter and the hint's keys. Default `var(--color-foreground)`. */
  textColor?: string

  /** The details under the title and the hint. Default `var(--color-muted-foreground)`. */
  mutedColor?: string

  /** The price sticker and the current tick. Default `#ff7a3d`. */
  accentColor?: string

  /** The crate; its highlight, shadow and floor are mixed from it. Default `#9c6738`. */
  crateColor?: string

  /** The vinyl discs. Default `#121212`. */
  vinylColor?: string

  /** The records in the crate, front to back. Default `[]`. */
  records?: VinylCarouselRecord[]

  /** The price sticker's big line; empty hides it. Default `''`. */
  eyebrow?: string

  /** The rest of the sticker's big line, such as a number or a price. Default `''`. */
  eyebrowAccent?: string

  /** The sticker's small line; with the big line empty too, there is no sticker. Default `''`. */
  eyebrowNote?: string

  /** The line under the title; {tracks} is replaced by the record's track count, empty hides it. Default `''`. */
  formatText?: string

  /** The speed printed on the vinyl label under the artist; empty hides it. Default `''`. */
  labelText?: string

  /** The lettering stamped on the crate's front; empty hides it. Default `''`. */
  stampText?: string

  /** The first hint; its first word is shown as a key, empty hides it. Default `''`. */
  digHint?: string

  /** The second hint; its first word is shown as a key, empty hides it. Default `''`. */
  pullHint?: string

  /** The big title and the sleeves' letters, a Google Fonts family the component doesn't load. Default: no family, falling back to Georgia, serif. */
  titleFont?: VinylCarouselFont

  /** The artist, the details and the sleeves' titles, a Google Fonts family the component doesn't load. Default: no family, falling back to the theme sans font. */
  bodyFont?: VinylCarouselFont

  /** The counter, hint, stamp, labels and sleeves' years, a Google Fonts family the component doesn't load. Default: no family, falling back to ui-monospace. */
  monoFont?: VinylCarouselFont

  /** What the crate is made of. Default `'wood'`. */
  crateStyle?: VinylCarouselCrate

  /** Where the copy sits on wide screens. Default `'left'`. */
  layout?: VinylCarouselLayout

  /** How far the crate is turned, in °; negative shows its right side, positive its left. Default `-24`. */
  turn?: number

  /** How far you look down into the crate, in °. Default `-20`. */
  pitch?: number

  /** Size of the records against the space, ×; they still shrink to fit. Default `1`. */
  recordScale?: number

  /** How hard the records spring to their place. Default `210`. */
  stiffness?: number

  /** How quickly their swing settles. Default `21`. */
  damping?: number

  /** How far the crate turns with the pointer, ×; 0 holds it still. Default `1`. */
  parallax?: number

  /** How fast a pulled-out vinyl spins, in °/s. Default `200`. */
  spinSpeed?: number

  /** The records drop into the crate one by one when it first appears. Default `true`. */
  entrance?: boolean

  /** Flips through the crate on its own after a pause; off unless you turn it on. Default `false`. */
  autoDig?: boolean

  /** How long it waits after the last input before digging on its own, in s. Default `7`. */
  autoDigDelay?: number

  /** Time between its own steps, in s. Default `2.6`. */
  autoDigInterval?: number

  /** How dark the other records go while one is pulled out, 0-1. Default `0.55`. */
  dimAmount?: number

  /** Shows "01 / 10" over the ticks, or in the top corner on narrow screens. Default `true`. */
  showCounter?: boolean

  /** Shows a tick per record down the side, on wide screens. Default `true`. */
  showTicks?: boolean

  /** Forces reduced motion on (`true`) or off (`false`). Default: follows `prefers-reduced-motion`. */
  reducedMotion?: boolean

  /** Called when the user clicks the detail button or clicks an already pulled-out record. */
  onRecordSelect?: (record: VinylCarouselRecord, index: number) => void

  /** Label for the detail action button shown beneath the active record copy. */
  detailLabel?: string
}

const DEFAULT_FONT: VinylCarouselFont = {}

// Below this width (px) the copy moves above the crate and the ticks hide
const COMPACT_WIDTH = 760

// Paper grain over everything
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

// The price sticker's notched ends: each half of it repeats a bite out of its outer edge
const STICKER_EDGE = {
  maskImage:
    'radial-gradient(circle at 0 50%, transparent 2.5px, black 3px), radial-gradient(circle at 100% 50%, transparent 2.5px, black 3px)',
  maskPosition: '0 0, 100% 0',
  maskRepeat: 'repeat-y',
  maskSize: '51% 8px'
} satisfies CSSProperties

// How far the pointer must travel before a press becomes a drag, and a drag before it flips a record, in px
const DRAG_START = 6
const DRAG_STEP = 38

// How far the wheel must travel to flip a record (px), and the rest between flips (ms)
const WHEEL_STEP = 46
const WHEEL_REST = 110

// The size of a record (px): a share of the space, clamped, before `recordScale`; it shrinks further to fit, down to the floor
const SIZE_MIN = 150
const SIZE_MAX = 380
const SIZE_FLOOR = 56

// The drop-in entrance (s): the pause before the first record falls, and the gap between one record and the next
const ENTRANCE_DELAY = 0.35
const ENTRANCE_STAGGER = 0.14

// How high above the floor a record starts its drop, and over how much of the fall it fades in, as shares of a record
const ENTRANCE_HEIGHT = 1.15
const ENTRANCE_FADE = 0.45

// The crate's room in front of the first record, as a share of a record: wide enough that a dug sleeve leaning
// at its full angle rests on the front wall's top edge instead of passing through the wall
const FRONT_ROOM = 0.37

// The crate's room behind the last record, and the gap a back-leaning sleeve keeps from the back wall, as shares of
// a record: the sleeves behind the current one lean back with their tops still inside the crate
const BACK_ROOM = 0.26
const BACK_GAP = 0.02

// On wide screens the copy, crate and ticks stay together in a column this wide (px), centred
const STAGE_WIDTH = 1240

// Space kept clear (px): around the edges, between the crate and the copy, and above the hint
const EDGE = 20
const GUTTER = 32

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const subscribeReducedMotion = (onChange: () => void) => {
  const list = window.matchMedia(REDUCED_MOTION)

  list.addEventListener('change', onChange)

  return () => list.removeEventListener('change', onChange)
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches

// False on the server and during hydration, so the markup always matches
const getServerReducedMotion = () => false

const fontStyle = (font: VinylCarouselFont, fallback: string): CSSProperties => ({
  fontFamily: `${font.fontFamily ? `"${font.fontFamily}", ` : ''}${fallback}`,
  fontWeight: font.fontWeight
})

// The sleeve's artwork as a `background` value, from its pattern and three colours
const artwork = (pattern: VinylCarouselPattern, a: string, b: string, d: string) => {
  switch (pattern) {
    case 'sun':
      return `radial-gradient(circle at 50% 46%, ${b} 0 24%, transparent 24.5%), radial-gradient(circle at 50% 46%, transparent 0 31%, ${b} 31.5% 33%, transparent 33.5%), radial-gradient(circle at 50% 46%, transparent 0 39%, ${b} 39.5% 40.5%, transparent 41%), ${a}`
    case 'stripes':
      return `radial-gradient(circle at 70% 34%, ${d} 0 13%, transparent 13.5%), repeating-linear-gradient(180deg, ${a} 0 7%, ${b} 7% 8.5%), ${a}`
    case 'grid':
      return `linear-gradient(${d}, ${d}) 62% 30% / 26% 26% no-repeat, linear-gradient(${b} 1.5px, transparent 1.5px) 0 0 / 12.5% 12.5%, linear-gradient(90deg, ${b} 1.5px, transparent 1.5px) 0 0 / 12.5% 12.5%, ${a}`
    case 'blob':
      return `radial-gradient(circle at 30% 32%, ${b}, transparent 48%), radial-gradient(circle at 74% 68%, ${d}, transparent 46%), radial-gradient(circle at 60% 20%, color-mix(in srgb, ${b} 33%, transparent), transparent 30%), ${a}`
    case 'type':
      return `linear-gradient(${d}, ${d}) 100% 0 / 22% 100% no-repeat, ${a}`
    case 'waves':
      return `repeating-radial-gradient(circle at 50% 118%, ${a} 0 5%, ${b} 5% 6.5%), ${a}`
    case 'checker':
      return `radial-gradient(circle at 50% 50%, ${d} 0 16%, transparent 16.5%), conic-gradient(${a} 25%, ${b} 0 50%, ${a} 0 75%, ${b} 0) 0 0 / 25% 25%`
    case 'sunset':
      return `radial-gradient(circle at 50% 58%, #ffe2a8 0 18%, transparent 18.5%), linear-gradient(180deg, ${a}, ${b} 58%, ${d} 58.3% 100%)`
    case 'bar':
      return `linear-gradient(${d}, ${d}) 50% 72% / 38% 2.5% no-repeat, linear-gradient(90deg, transparent 45%, ${b} 45% 55%, transparent 55%) 0 0 / 100% 62% no-repeat, ${a}`
    case 'dots':
      return `radial-gradient(circle at 28% 34%, ${d} 0 15%, transparent 15.5%), radial-gradient(${b} 24%, transparent 26%) 0 0 / 9% 9%, ${a}`
    default:
      return a
  }
}

// A crate wall as a `background` value: grained planks, painted planks, or a plastic grid with real holes
const crateFace = (look: VinylCarouselCrate, color: string) => {
  if (look === 'plastic') {
    return [
      `linear-gradient(${color}, ${color}) 0 0 / 100% 16% no-repeat`,
      `linear-gradient(${color}, ${color}) 0 100% / 100% 12% no-repeat`,
      `repeating-linear-gradient(90deg, ${color} 0 7%, transparent 7% 16.6%)`,
      `repeating-linear-gradient(180deg, ${color} 0 12%, transparent 12% 30%)`
    ].join(', ')
  }

  if (look === 'painted') {
    return [
      'linear-gradient(180deg, #ffffff38 0 2px, transparent 2px)',
      'linear-gradient(180deg, transparent 49%, #00000047 49% 51%, transparent 51%)',
      `linear-gradient(180deg, color-mix(in srgb, ${color} 82%, white), ${color} 50%, color-mix(in srgb, ${color} 78%, black))`
    ].join(', ')
  }

  return [
    'linear-gradient(180deg, #ffe6c859 0 2px, transparent 2px)',
    'linear-gradient(180deg, transparent 49%, #28140573 49% 51%, transparent 51%)',
    'repeating-linear-gradient(90deg, #3c1e0a1f 0 1px, transparent 1px 7px, #ffdcb40d 7px 9px, transparent 9px 17px)',
    `linear-gradient(180deg, color-mix(in srgb, ${color} 60%, #f2b070), ${color} 55%, color-mix(in srgb, ${color} 70%, black))`
  ].join(', ')
}

// A hint whose first word reads as a key
const Hint = ({ text, keyColor }: { text: string; keyColor: string }) => {
  const [key, ...rest] = text.split(' ')

  return (
    <span>
      <span style={{ color: keyColor }}>{key}</span>
      {rest.length > 0 && ` ${rest.join(' ')}`}
    </span>
  )
}

// Spring state per record: lean angle, lift, depth, sideways, the vinyl's slide and spin
type RecordStateType = {
  a: number
  y: number
  z: number
  x: number
  va: number
  vy: number
  vz: number
  vx: number
  slide: number
  vslide: number
  spin: number
  spinV: number
  vinylShown: boolean

  // Seconds a record waits, hidden above the crate, before it drops in
  hold: number

  // Whether it is still fading in on its entrance drop
  entering: boolean
}

// Moves one value of a record toward its goal on a damped spring, in place
const spring = (
  r: RecordStateType,
  key: 'a' | 'y' | 'z' | 'x' | 'slide',
  velocity: 'va' | 'vy' | 'vz' | 'vx' | 'vslide',
  goal: number,
  dt: number,
  k: number,
  c: number
) => {
  r[velocity] += ((goal - r[key]) * k - r[velocity] * c) * dt
  r[key] += r[velocity] * dt
}

type BoundsType = { l: number; r: number; t: number; b: number }

type SettingsType = {
  layout: VinylCarouselLayout
  turn: number
  pitch: number
  recordScale: number
  stiffness: number
  damping: number
  parallax: number
  spinSpeed: number
  entrance: boolean
  autoDig: boolean
  autoDigDelay: number
  autoDigInterval: number
  hasRail: boolean
  hasHint: boolean
}

type ApiType = {
  go: (index: number) => void
  toggle: () => void
  close: () => void
  drop: () => void
  land: () => void
}

function VinylCarousel({
  backgroundColor = 'var(--color-background, #15110e)',
  glowColor = '#ffa86029',
  vignetteColor = '#000000b3',
  textColor = 'var(--color-foreground, #f3ebe0)',
  mutedColor = 'var(--color-muted-foreground, #9a8c7c)',
  accentColor = '#ff7a3d',
  crateColor = '#9c6738',
  vinylColor = '#121212',
  records = [],
  eyebrow = '',
  eyebrowAccent = '',
  eyebrowNote = '',
  formatText = '',
  labelText = '',
  stampText = '',
  digHint = '',
  pullHint = '',
  titleFont = DEFAULT_FONT,
  bodyFont = DEFAULT_FONT,
  monoFont = DEFAULT_FONT,
  crateStyle = 'wood',
  layout = 'left',
  turn = -24,
  pitch = -20,
  recordScale = 1,
  stiffness = 210,
  damping = 21,
  parallax = 1,
  spinSpeed = 200,
  entrance = true,
  autoDig = false,
  autoDigDelay = 7,
  autoDigInterval = 2.6,
  dimAmount = 0.55,
  showCounter = true,
  showTicks = true,
  reducedMotion,
  onRecordSelect,
  detailLabel = 'View Details',
  onKeyDown,
  className,
  style,
  ...props
}: VinylCarouselProps) {
  const list = records
  const count = list.length
  const hasHint = count > 0 && !!(digHint || pullHint)
  const hasRail = count > 0 && (showTicks || showCounter)

  const prefersReduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion)
  const reduce = reducedMotion ?? prefersReduced

  const [view, setView] = useState({ active: 0, pulled: false })
  const [compact, setCompact] = useState(false)
  const [covered, setCovered] = useState(false)
  const [ready, setReady] = useState(false)

  const rootRef = useRef< HTMLElement>(null)
  const sceneRef = useRef< HTMLDivElement>(null)
  const worldRef = useRef< HTMLDivElement>(null)
  const infoRef = useRef< HTMLDivElement>(null)
  const hintRef = useRef< HTMLParagraphElement>(null)
  const crateRefs = useRef< (HTMLDivElement | null)[]>([])
  const recordRefs = useRef< (HTMLDivElement | null)[]>([])
  const viewRef = useRef(view)
  const apiRef = useRef< ApiType | null>(null)
  const settingsRef = useRef< SettingsType | null>(null)
  const updateRef = useRef< (() => void) | null>(null)
  const onRecordSelectRef = useRef(onRecordSelect)
  const listRef = useRef(list)

  useEffect(() => {
    onRecordSelectRef.current = onRecordSelect
    listRef.current = list
  }, [onRecordSelect, list])

  const active = Math.max(0, Math.min(view.active, count - 1))
  const pulled = view.pulled
  const mode: VinylCarouselLayout = compact ? 'top' : layout

  useEffect(() => {
    settingsRef.current = {
      layout,
      turn,
      pitch,
      recordScale,
      stiffness,
      damping,
      parallax,
      spinSpeed,
      entrance,
      autoDig,
      autoDigDelay,
      autoDigInterval,
      hasRail,
      hasHint
    }
    updateRef.current?.()
  }, [
    layout,
    turn,
    pitch,
    recordScale,
    stiffness,
    damping,
    parallax,
    spinSpeed,
    entrance,
    autoDig,
    autoDigDelay,
    autoDigInterval,
    hasRail,
    hasHint
  ])

  useEffect(() => {
    const root = rootRef.current
    const scene = sceneRef.current
    const world = worldRef.current
    const info = infoRef.current
    const [shadow, floor, back, sideLeft, sideRight, front] = crateRefs.current

    // Nothing to flip through without records
    if (!count || !root || !scene || !world || !info || !shadow || !floor || !back || !sideLeft || !sideRight || !front) return

    const faces = [floor, back, sideLeft, sideRight, front]

    const parts = recordRefs.current.slice(0, count).map(el => ({
      el,
      vinyl: el?.querySelector< HTMLElement>('[data-vinyl]') ?? null,
      sheen: el?.querySelector< HTMLElement>('[data-sheen]') ?? null,
      shade: el?.querySelector< HTMLElement>('[data-shade]') ?? null
    }))

    const recs: RecordStateType[] = parts.map(() => ({
      a: 12,
      y: 0,
      z: 0,
      x: 0,
      va: 0,
      vy: 0,
      vz: 0,
      vx: 0,
      slide: 0,
      vslide: 0,
      spin: 0,
      spinV: 0,
      vinylShown: false,
      hold: 0,
      entering: false
    }))

    const target = { a: 0, y: 0, z: 0, x: 0 }
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    let current = Math.min(viewRef.current.active, count - 1)
    let out = viewRef.current.pulled
    let size = 240
    let gap = 0
    let height = 0
    let zFront = 0
    let zBack = 0
    let cam = out ? 1 : 0
    let frame = 0
    let idle = 0
    let visible = true
    let disposed = false
    let started = false
    let last = performance.now()
    let lastInput = performance.now()
    let width = 0
    let tall = 0
    let compactNow: boolean | null = null
    let coveredNow = false

    const zOf = (i: number) => ((count - 1) * gap) / 2 - i * gap
    const deg = (r: number) => (r * 180) / Math.PI

    // Lifts every record above the crate to drop in one by one, from the back of the crate to the front
    const lift = () => {
      recs.forEach((r, i) => {
        // Each falls already at its resting lean, so landing never swings it through a wall
        aim(i)
        r.y = -size * ENTRANCE_HEIGHT
        r.a = target.a
        r.vy = 0
        r.va = 0
        r.hold = ENTRANCE_DELAY + (count - 1 - i) * ENTRANCE_STAGGER
        r.entering = true
      })
    }

    // The steepest forward lean (negative) for a sleeve standing at depth z: resting on the front wall's top edge
    const frontLean = (z: number) => -deg(Math.atan((zFront - z) / height))

    // The steepest back lean for a sleeve standing at depth z: its top edge stays in front of the back wall
    const backLean = (z: number) => deg(Math.asin(Math.max(0, Math.min(1, (z - zBack) / size - BACK_GAP))))

    const publish = () => {
      viewRef.current = { active: current, pulled: out }
      setView(viewRef.current)
    }

    // Sizes the crate around records of `next` px
    const setSize = (next: number) => {
      size = next
      gap = size * 0.095
      height = size * 0.34
      zFront = zOf(0) + size * FRONT_ROOM
      zBack = zOf(count - 1) - size * BACK_ROOM

      const span = size * 1.12
      const depth = zFront - zBack
      const middle = (zFront + zBack) / 2

      const place = (el: HTMLElement, w: number, h: number, left: number, top: number, transform: string) => {
        el.style.width = `${w}px`
        el.style.height = `${h}px`
        el.style.left = `${left}px`
        el.style.top = `${top}px`
        el.style.transform = transform
      }

      root.style.setProperty('--cd-s', `${size}px`)
      place(front, span, height, -span / 2, -height, `translateZ(${zFront}px)`)
      place(back, span, height * 1.05, -span / 2, -height * 1.05, `translateZ(${zBack}px)`)
      place(
        sideLeft,
        depth,
        height,
        -depth / 2,
        -height,
        `translateX(${-span / 2}px) translateZ(${middle}px) rotateY(90deg)`
      )
      place(
        sideRight,
        depth,
        height,
        -depth / 2,
        -height,
        `translateX(${span / 2}px) translateZ(${middle}px) rotateY(-90deg)`
      )
      place(floor, span, depth, -span / 2, -depth / 2, `translateZ(${middle}px) rotateX(90deg)`)
      place(
        shadow,
        span * 2.1,
        depth * 2,
        -span * 1.05,
        -depth,
        `translateY(2px) translateZ(${middle}px) rotateX(90deg)`
      )
    }

    // Where record i wants to be: dug ones lean forward, the current one stands, the rest lean back
    const aim = (i: number) => {
      target.y = 0
      target.x = 0
      target.z = zOf(i)

      if (out && i === current) {
        target.a = 18
        target.y = -size * 1.02
        target.z = zOf(current) + size * 0.2
        target.x = -size * 0.12
      } else if (i < current) {
        // Dug sleeves lean forward onto the front wall's top edge, about 46° for the first
        target.a = frontLean(zOf(0)) + 1 + i * 0.7
      } else if (i === current) {
        target.a = -6
      } else {
        // The rest lean back toward the back wall, the next one a little more, all inside the crate
        const lean = backLean(zOf(count - 1)) - 3

        target.a = lean - (count - 1 - i) * 0.45 + (i === current + 1 ? 3 : 0)
      }
    }

    const placeWorld = (lift: number, mx: number, my: number) => {
      const settings = settingsRef.current!

      world.style.transform = `translateY(${size * (0.18 + lift * 0.42)}px) rotateX(${settings.pitch + my * 8}deg) rotateY(${settings.turn + mx * 22}deg)`
    }

    const paint = () => {
      const tilt = reduce ? 0 : settingsRef.current!.parallax

      placeWorld(cam, mouse.x * tilt, mouse.y * tilt)

      for (let i = 0; i < recs.length; i++) {
        const r = recs[i]
        const part = parts[i]
        const isOut = out && i === current

        if (part.el) {
          part.el.style.transform = `translate3d(${r.x}px, ${r.y}px, ${r.z}px) rotateX(${r.a}deg)`

          // A dropping record fades in over the top of its fall, so it appears just above the crate, not over the copy
          const shown = r.hold > 0 ? 0 : (r.y + size * ENTRANCE_HEIGHT) / (size * ENTRANCE_FADE)

          if (r.entering && (isOut || shown >= 1)) r.entering = false
          part.el.style.opacity = r.entering ? String(Math.max(0, shown)) : ''
        }

        // Light: forward-leaning sleeves face the lamp, back-leaning ones fall into shade
        if (part.shade) {
          part.shade.style.opacity = String(
            isOut ? 0 : Math.max(0, Math.min(0.62, (r.a - 2) / 40 + (i > current ? (i - current) * 0.035 : 0)))
          )
        }

        if (part.sheen) {
          part.sheen.style.opacity = String(Math.max(0, Math.min(1, (-r.a - 10) / 50)) * 0.8 + (isOut ? 0.5 : 0))
        }

        // The vinyl slides out of the pulled sleeve and spins
        if (part.vinyl) {
          const shown = r.slide > 0.002 || isOut

          part.vinyl.style.transform = `translate3d(${r.slide * size * 0.56}px, 0, 0) rotate(${r.spin}deg)`

          if (shown !== r.vinylShown) {
            r.vinylShown = shown
            part.vinyl.style.visibility = shown ? 'visible' : 'hidden'
          }
        }
      }
    }

    // The crate's box on screen, relative to its anchor, at rest or with the current record pulled out
    const bounds = (pulledState: boolean, scale: number): BoundsType => {
      const saved = out
      let l = Infinity
      let r = -Infinity
      let t = Infinity
      let b = -Infinity

      out = pulledState
      placeWorld(pulledState ? 1 : 0, 0, 0)

      parts.forEach((part, i) => {
        aim(i)
        if (part.el)
          part.el.style.transform = `translate3d(${target.x}px, ${target.y}px, ${target.z}px) rotateX(${target.a}deg)`
        if (part.vinyl)
          part.vinyl.style.transform = `translate3d(${pulledState && i === current ? size * 0.56 : 0}px, 0, 0)`
      })

      const add = (el: Element | null) => {
        if (!el) return

        const box = el.getBoundingClientRect()

        l = Math.min(l, box.left)
        r = Math.max(r, box.right)
        t = Math.min(t, box.top)
        b = Math.max(b, box.bottom)
      }

      faces.forEach(add)
      parts.forEach(part => add(part.el))
      if (pulledState) add(parts[current]?.vinyl ?? null)

      const origin = scene.getBoundingClientRect()

      out = saved

      return {
        l: (l - origin.left) / scale,
        r: (r - origin.left) / scale,
        t: (t - origin.top) / scale,
        b: (b - origin.top) / scale
      }
    }

    // Sizes the records to the free space and places the crate and the copy so nothing overlaps
    const arrange = () => {
      if (!width || !tall) return

      const settings = settingsRef.current!
      const isCompact = width < COMPACT_WIDTH

      // The copy's classes change with it; its observer arranges again once they have
      if (isCompact !== compactNow) {
        compactNow = isCompact
        setCompact(isCompact)
      }

      const place = isCompact ? 'top' : settings.layout
      const rootBox = root.getBoundingClientRect()
      const scale = rootBox.width / width || 1
      const infoBox = info.getBoundingClientRect()
      const infoLeft = (infoBox.left - rootBox.left) / scale
      const infoRight = (infoBox.right - rootBox.left) / scale
      const infoHeight = infoBox.height / scale
      const hint = hintRef.current
      const bottom = (hint ? (hint.getBoundingClientRect().top - rootBox.top) / scale : tall) - EDGE
      const inset = Math.max(width * 0.04, (width - STAGE_WIDTH) / 2)
      const ticks = !isCompact && settings.hasRail ? inset + 72 : Math.max(EDGE, inset)
      const infoTop = isCompact ? 64 : 72

      const box: BoundsType =
        place === 'left'
          ? { l: infoRight + GUTTER, r: width - ticks, t: EDGE, b: bottom }
          : place === 'right'
            ? { l: ticks, r: infoLeft - GUTTER, t: EDGE, b: bottom }
            : {
                l: isCompact ? EDGE : ticks,
                r: width - (isCompact ? EDGE : ticks),
                t: infoTop + infoHeight + 24,
                b: bottom
              }

      const share = Math.min(width * (isCompact ? 0.52 : 0.27), tall * 0.36)
      let next = Math.round(Math.min(SIZE_MAX, Math.max(SIZE_MIN, share)) * settings.recordScale)

      setSize(next)

      let rest = bounds(false, scale)
      let lifted = bounds(true, scale)

      for (let pass = 0; pass < 4; pass++) {
        const fit =
          place === 'top'
            ? Math.min(
                (box.r - box.l) / (rest.r - rest.l),
                (box.b - box.t) / (rest.b - rest.t),
                (width - EDGE * 2) / (lifted.r - lifted.l),

                // The crate at rest stays below the copy while the pulled one, lower on screen, stays above the hint
                (box.b - box.t) / (lifted.b - rest.t),
                (bottom - EDGE) / (lifted.b - lifted.t)
              )
            : Math.min(
                (box.r - box.l) / (Math.max(rest.r, lifted.r) - Math.min(rest.l, lifted.l)),
                (box.b - box.t) / (Math.max(rest.b, lifted.b) - Math.min(rest.t, lifted.t))
              )

        if (fit >= 1 || next <= SIZE_FLOOR) break

        next = Math.max(SIZE_FLOOR, Math.floor(next * fit * 0.98))
        setSize(next)
        rest = bounds(false, scale)
        lifted = bounds(true, scale)
      }

      const between = (value: number, low: number, high: number) =>
        low > high ? (low + high) / 2 : Math.max(low, Math.min(high, value))

      let x: number
      let y: number
      let top: number
      let hidden = false

      if (place === 'top') {
        // Centred under the copy; a pulled record may rise over it, so the copy fades while it is out
        x = (box.l + box.r) / 2 - (rest.l + rest.r) / 2
        y = Math.min(box.t + (box.b - box.t - (rest.b - rest.t)) / 2 - rest.t, bottom - lifted.b)
        top = infoTop
        hidden = lifted.t + y < infoTop + infoHeight
      } else {
        x = between(
          (box.l + box.r) / 2 - (Math.min(rest.l, lifted.l) + Math.max(rest.r, lifted.r)) / 2,
          box.l - Math.min(rest.l, lifted.l),
          box.r - Math.max(rest.r, lifted.r)
        )
        y = between(tall * 0.58, box.t - Math.min(rest.t, lifted.t), box.b - Math.max(rest.b, lifted.b))

        // The copy lines up with the middle of the crate
        top = Math.max(56, Math.min(bottom - infoHeight, y + (rest.t + rest.b) / 2 - infoHeight / 2))
      }

      scene.style.left = `${x}px`
      scene.style.top = `${y}px`
      info.style.top = `${top}px`

      if (hidden !== coveredNow) {
        coveredNow = hidden
        setCovered(hidden)
      }

      paint()
    }

    // One step of every spring; false once everything has settled
    const step = (dt: number) => {
      const settings = settingsRef.current!
      const k = settings.stiffness
      const c = settings.damping
      const tilt = reduce ? 0 : settings.parallax
      let moving = false

      if (reduce) cam = out ? 1 : 0
      else cam += ((out ? 1 : 0) - cam) * Math.min(1, dt * 3.2)

      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4)
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4)

      if (Math.abs((out ? 1 : 0) - cam) > 0.001) moving = true
      if (tilt && (Math.abs(mouse.tx - mouse.x) > 0.0005 || Math.abs(mouse.ty - mouse.y) > 0.0005)) moving = true

      for (let i = 0; i < recs.length; i++) {
        const r = recs[i]
        const isOut = out && i === current

        aim(i)

        if (reduce) {
          r.a = target.a
          r.y = target.y
          r.z = target.z
          r.x = target.x
          r.va = r.vy = r.vz = r.vx = 0
          r.slide = isOut ? 1 : 0
          r.vslide = 0
          r.spinV = 0
          continue
        }

        // A record waiting its turn in the entrance stays put
        if (r.hold > 0) {
          r.hold -= dt
          moving = true
          continue
        }

        spring(r, 'a', 'va', target.a, dt, k, c)
        spring(r, 'y', 'vy', target.y, dt, (k * 170) / 210, (c * 18) / 21)
        spring(r, 'z', 'vz', target.z, dt, (k * 170) / 210, (c * 20) / 21)
        spring(r, 'x', 'vx', target.x, dt, (k * 170) / 210, (c * 20) / 21)
        spring(r, 'slide', 'vslide', isOut ? 1 : 0, dt, 120, 16)

        // The crate's floor stops a falling sleeve, with a small bounce, instead of a bouncy spring sinking it through
        if (r.y > 0) {
          r.y = 0
          if (r.vy > 0) r.vy *= -0.2
        }

        // While its foot is inside the crate a sleeve stops at the front and back walls instead of swinging through
        if (r.y > -height) {
          const low = frontLean(r.z)
          const high = backLean(r.z)

          if (r.a < low || r.a > high) {
            r.a = Math.max(low, Math.min(high, r.a))
            r.va = 0
          }
        }

        const spinGoal = isOut && r.slide > 0.55 ? settings.spinSpeed : 0

        r.spinV += (spinGoal - r.spinV) * Math.min(1, dt * (isOut ? 1.6 : 4))
        if (Math.abs(r.spinV) < 0.01 && !spinGoal) r.spinV = 0
        r.spin = (r.spin + r.spinV * dt) % 360

        if (
          r.spinV !== 0 ||
          Math.abs(target.a - r.a) > 0.01 ||
          Math.abs(r.va) > 0.01 ||
          Math.abs(target.y - r.y) > 0.01 ||
          Math.abs(r.vy) > 0.01 ||
          Math.abs(target.z - r.z) > 0.01 ||
          Math.abs(r.vz) > 0.01 ||
          Math.abs(target.x - r.x) > 0.01 ||
          Math.abs(r.vx) > 0.01 ||
          Math.abs((isOut ? 1 : 0) - r.slide) > 0.0005 ||
          Math.abs(r.vslide) > 0.0005
        ) {
          moving = true
        }
      }

      return moving
    }

    const loop = (now: number) => {
      const moving = step(Math.min(1 / 30, (now - last) / 1000))

      last = now
      paint()
      frame = moving && visible && !document.hidden ? requestAnimationFrame(loop) : 0
    }

    // Starts the loop when something has to move; it stops itself once everything has settled
    const wake = () => {
      if (disposed || frame || !visible || document.hidden || !width) return

      last = performance.now()
      frame = requestAnimationFrame(loop)
    }

    // Moves now if it can, else snaps to a still frame
    const refresh = () => {
      if (frame) return
      if (visible && !document.hidden) wake()
      else paint()
    }

    const go = (next: number) => {
      const i = Math.max(0, Math.min(count - 1, next))

      if (i === current && !out) return

      const direction = Math.sign(i - current)

      out = false
      current = i

      // A little kick so the newly revealed sleeve settles with life
      recs[current].va += direction * -140
      recs[current].vy -= 90
      publish()
      wake()
    }

    const pull = (value: boolean) => {
      out = value
      if (value) recs[current].spinV = 0
      publish()
      wake()
    }

    const poke = () => {
      lastInput = performance.now()
    }

    apiRef.current = {
      go: i => {
        poke()
        go(i)
      },
      toggle: () => {
        poke()
        pull(!out)
      },
      close: () => {
        poke()
        if (out) pull(false)
      },

      // Plays the drop-in entrance again: every record lifts above the crate and falls back in
      drop: () => {
        if (reduce || !started) return

        out = false
        lift()
        publish()
        wake()
      },

      // Ends the entrance at once: every record still waiting or falling lands in its place
      land: () => {
        recs.forEach((r, i) => {
          if (r.hold <= 0 && r.y > -height) return

          aim(i)
          r.hold = 0
          r.entering = false
          r.a = target.a
          r.y = target.y
          r.z = target.z
          r.x = target.x
          r.va = r.vy = r.vz = r.vx = 0
        })
        refresh()
      }
    }

    // Idle auto-dig, only while on screen
    const dig = () => {
      if (performance.now() - lastInput < settingsRef.current!.autoDigDelay * 1000) return
      if (out) return pull(false)
      if (Math.random() < 0.3) pull(true)
      else go(current === count - 1 ? 0 : current + 1)
    }

    const stopIdle = () => {
      window.clearInterval(idle)
      idle = 0
    }

    const startIdle = () => {
      const settings = settingsRef.current!

      if (idle || disposed || reduce || !settings.autoDig || !visible || document.hidden) return

      idle = window.setInterval(dig, Math.max(0.5, settings.autoDigInterval) * 1000)
    }

    const onVisibility = () => {
      if (!visible || document.hidden) return stopIdle()

      startIdle()
      wake()
    }

    // Pointer: drag the crate or the ticks up or down to flip, a click pulls the current record or brings another forward
    let drag: { x: number; y: number; acc: number; moved: number; flips: boolean } | null = null

    const isControl = (el: EventTarget | null) =>
      el instanceof Element && !!el.closest('button, a, input, select, textarea')

    const onPointerDown = (event: PointerEvent) => {
      const flips = event.target instanceof Element && !!event.target.closest('[data-drag]')

      if (isControl(event.target) && !flips) return

      poke()
      drag = { x: event.clientX, y: event.clientY, acc: 0, moved: 0, flips }
    }

    const onPointerMove = (event: PointerEvent) => {
      const box = root.getBoundingClientRect()

      mouse.tx = (event.clientX - box.left) / box.width - 0.5
      mouse.ty = (event.clientY - box.top) / box.height - 0.5
      if (settingsRef.current!.parallax && !reduce) wake()

      if (!drag) return

      const dy = event.clientY - drag.y

      drag.moved += Math.abs(dy) + Math.abs(event.clientX - drag.x)
      drag.x = event.clientX
      drag.y = event.clientY

      // A press outside the crate and the ticks is only ever a click
      if (!drag.flips) return

      if (drag.moved > DRAG_START) {
        if (!root.hasPointerCapture(event.pointerId)) root.setPointerCapture(event.pointerId)
        root.dataset.dragging = ''
      }

      drag.acc += dy

      if (Math.abs(drag.acc) > DRAG_STEP) {
        go(current + (drag.acc < 0 ? 1 : -1))
        drag.acc = 0
      }
    }

    const onPointerUp = (event: PointerEvent) => {
      delete root.dataset.dragging

      if (drag && drag.moved < DRAG_START && !isControl(event.target)) {
        const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest< HTMLElement>('[data-record]')

        // Only a click on a record acts; a click on the empty scene just puts a pulled record back
        if (hit && root.contains(hit)) {
          const i = Number(hit.dataset.record)

          if (i === current) {
            if (out && onRecordSelectRef.current) {
              onRecordSelectRef.current(listRef.current[i] ?? {}, i)
            } else {
              pull(!out)
            }
          } else go(i)
        } else if (out) {
          pull(false)
        }
      }

      drag = null
    }

    const onPointerCancel = () => {
      delete root.dataset.dragging
      drag = null
    }

    // The wheel flips through the crate; at either end it lets the page scroll on
    let wheelAcc = 0
    let wheelLock = 0

    const onWheel = (event: WheelEvent) => {
      const forward = event.deltaY > 0

      if (!out && ((forward && current === count - 1) || (!forward && current === 0))) {
        wheelAcc = 0

        return
      }

      event.preventDefault()
      poke()

      const now = performance.now()

      wheelAcc += event.deltaY

      if (Math.abs(wheelAcc) > WHEEL_STEP && now > wheelLock) {
        go(current + Math.sign(wheelAcc))
        wheelAcc = 0
        wheelLock = now + WHEEL_REST
      }
    }

    const resizer = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      tall = entry.contentRect.height
      arrange()

      // Drop-in entrance: records start lifted and fall into the crate one by one
      if (!started && width) {
        started = true

        recs.forEach((r, i) => {
          r.z = zOf(i)
        })
        if (settingsRef.current!.entrance && !reduce) lift()
        paint()
        setReady(true)
      }

      refresh()
    })

    // The copy's size changes with the layout and once its fonts load
    const infoResizer = new ResizeObserver(() => {
      if (!started) return

      arrange()
      refresh()
    })

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      onVisibility()
    })

    updateRef.current = () => {
      arrange()
      stopIdle()
      startIdle()
      refresh()
    }

    resizer.observe(root)
    infoResizer.observe(info)
    onScreen.observe(root)
    document.addEventListener('visibilitychange', onVisibility)
    root.addEventListener('pointerdown', onPointerDown)
    root.addEventListener('pointermove', onPointerMove)
    root.addEventListener('pointerup', onPointerUp)
    root.addEventListener('pointercancel', onPointerCancel)
    root.addEventListener('wheel', onWheel, { passive: false })
    startIdle()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      stopIdle()
      resizer.disconnect()
      infoResizer.disconnect()
      onScreen.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      root.removeEventListener('pointerdown', onPointerDown)
      root.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerup', onPointerUp)
      root.removeEventListener('pointercancel', onPointerCancel)
      root.removeEventListener('wheel', onWheel)
      updateRef.current = null
      apiRef.current = null
    }
  }, [reduce, count])

  // Turning the entrance on after the first paint plays it again, so the change shows straight away; turning it off
  // lands the records at once, also when the off value arrives just after mounting, as in a framed preview
  const entranceRef = useRef(entrance)

  useEffect(() => {
    if (entrance !== entranceRef.current) {
      if (entrance) apiRef.current?.drop()
      else apiRef.current?.land()
    }

    entranceRef.current = entrance
  }, [entrance])

  const handleKeyDown = (event: KeyboardEvent< HTMLElement>) => {
    onKeyDown?.(event)

    const api = apiRef.current

    if (!api || event.defaultPrevented) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      api.go(active + 1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      api.go(active - 1)
    } else if ((event.key === 'Enter' || event.key === ' ') && event.target === event.currentTarget) {
      event.preventDefault()
      api.toggle()
    } else if (event.key === 'Escape') {
      api.close()
    }
  }

  const mono = fontStyle(monoFont, 'ui-monospace, monospace')
  const body = fontStyle(bodyFont, 'var(--font-sans, system-ui), system-ui, sans-serif')
  const serif = fontStyle(titleFont, 'Georgia, serif')
  const pad = (n: number) => String(n).padStart(2, '0')
  const plastic = crateStyle === 'plastic'
  const face: CSSProperties = { background: crateFace(crateStyle, crateColor) }

  const faceClass = cn(
    'absolute [transform-style:preserve-3d]',
    plastic ? 'rounded-[4px]' : 'shadow-[inset_0_0_0_1px_#1e0f0559,inset_0_-10px_18px_#1e0f0559]'
  )

  // The sticker is one line where the copy sits above the crate, to leave the crate its room
  const stickerName = [eyebrow, eyebrowAccent].filter(Boolean).join(' ')
  const flatSticker = compact || mode === 'top'

  // The title, artist and details of one record; every record's copy shares one grid cell, so the box never resizes
  const infoText = (item: VinylCarouselRecord, animate: boolean) => {
    const metaClass = cn(
      'flex gap-x-4 gap-y-1 leading-[1.3]',
      flatSticker ? 'flex-wrap items-baseline' : 'mt-6 flex-col',
      compact && 'mt-2.5',
      mode === 'top' && !compact && 'mt-1.5 justify-center'
    )

    const details = item.meta || [item.year, formatText.replace('{tracks}', String(item.tracks ?? ''))].filter(Boolean).join(', ')

    const meta = (
      <>
        {item.artist && <span className={flatSticker ? 'text-base' : 'text-2xl'}>{item.artist}</span>}
        {details && (
          <span className={cn('tabular-nums', flatSticker ? 'text-sm' : 'text-base')} style={{ color: mutedColor }}>
            {details}
          </span>
        )}
      </>
    )

    const actionButton = onRecordSelect || count > 1 ? (
      <div
        className={cn(
          'flex flex-wrap items-center gap-2.5',
          flatSticker ? 'mt-3' : 'mt-6',
          mode === 'top' && !compact && 'justify-center',
          mode === 'right' && 'justify-end'
        )}
      >
        {onRecordSelect && (
          <button
            type='button'
            tabIndex={animate ? 0 : -1}
            onClick={animate ? () => onRecordSelect(item, active) : undefined}
            className='pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] sm:text-sm'
            style={{
              backgroundColor: accentColor,
              color: '#0a0a0a',
              boxShadow: '0 8px 24px -8px rgba(249, 115, 22, 0.55)'
            }}
          >
            <span>{detailLabel}</span>
            <span aria-hidden>&#8599;</span>
          </button>
        )}

        {count > 1 && (
          <div
            className='pointer-events-auto inline-flex items-center gap-1 rounded-full border p-1 backdrop-blur-md'
            style={{
              borderColor: `color-mix(in srgb, ${textColor} 14%, transparent)`,
              backgroundColor: `color-mix(in srgb, ${textColor} 5%, transparent)`
            }}
          >
            <button
              type='button'
              tabIndex={animate ? 0 : -1}
              aria-label='Previous experience'
              disabled={!animate || active <= 0}
              onClick={animate ? () => apiRef.current?.go(active - 1) : undefined}
              className='flex size-8 cursor-pointer items-center justify-center rounded-full text-sm font-bold transition-colors hover:bg-orange-500 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-30 sm:size-9'
              style={{ color: textColor }}
            >
              &#8592;
            </button>
            <span
              className='min-w-[48px] text-center text-[11px] font-semibold tabular-nums'
              style={{ ...mono, color: mutedColor }}
            >
              <span style={{ color: textColor }}>{pad(active + 1)}</span>/{pad(count)}
            </span>
            <button
              type='button'
              tabIndex={animate ? 0 : -1}
              aria-label='Next experience'
              disabled={!animate || active >= count - 1}
              onClick={animate ? () => apiRef.current?.go(active + 1) : undefined}
              className='flex size-8 cursor-pointer items-center justify-center rounded-full text-sm font-bold transition-colors hover:bg-orange-500 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-30 sm:size-9'
              style={{ color: textColor }}
            >
              &#8594;
            </button>
          </div>
        )}
      </div>
    ) : null

    return (
      <>
        {item.category && (
          <div
            className={cn(
              'mb-2 flex',
              mode === 'top' && !compact && 'justify-center',
              mode === 'right' && 'justify-end'
            )}
          >
            <span
              className='inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase'
              style={{
                borderColor: `color-mix(in srgb, ${accentColor} 45%, transparent)`,
                backgroundColor: `color-mix(in srgb, ${accentColor} 14%, transparent)`,
                color: accentColor
              }}
            >
              {item.category}
            </span>
          </div>
        )}
        <h2
          className={cn(
            'font-normal tracking-[-0.02em] wrap-break-word',
            compact
              ? 'text-[clamp(28px,7.5cqw,38px)]/[1.02]'
              : mode === 'top'
                ? 'text-[clamp(36px,4.4cqw,62px)]/[1.02]'
                : 'text-[clamp(32px,4.2cqw,56px)]/[1.04]'
          )}
          style={serif}
        >
          {/* The title rises into view; the padding keeps its descenders inside the clip */}
          <span className='-mb-[0.18em] block overflow-y-clip pb-[0.18em]'>
            {animate ? (
              <m.span
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className='block'
              >
                {item.title}
              </m.span>
            ) : (
              item.title
            )}
          </span>
        </h2>
        {animate ? (
          <m.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            className={metaClass}
            style={body}
          >
            {meta}
          </m.p>
        ) : (
          <p className={metaClass} style={body}>
            {meta}
          </p>
        )}
        {actionButton}
      </>
    )
  }

  return (
    <section
      aria-roledescription='record crate'
      aria-label='Record crate. Scroll, drag the crate or use the arrow keys to flip through the records; press Enter to pull one out.'
      tabIndex={0}
      data-slot='vinyl-carousel'
      {...props}
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className={cn(
        '[container-type:size] absolute inset-0 overflow-hidden select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-dragging:cursor-grabbing',
        className
      )}
      style={{
        backgroundColor,
        backgroundImage: `radial-gradient(60% 55% at ${mode === 'right' ? 42 : 58}% ${mode === 'top' ? 58 : 42}%, ${glowColor}, transparent 70%), radial-gradient(90% 70% at 50% 110%, ${vignetteColor}, transparent 60%)`,
        color: textColor,
        ...body,
        ...style
      }}
    >
      <LazyMotion features={domAnimation}>
        <div
          aria-hidden
          className='pointer-events-none absolute -inset-1/2 opacity-[0.09] mix-blend-overlay'
          style={{ backgroundImage: GRAIN }}
        />

        <div
          ref={infoRef}
          aria-live='polite'
          className={cn(
            'pointer-events-none absolute top-1/2 z-[2] grid grid-cols-[minmax(0,1fr)] transition-opacity duration-500',
            compact
              ? 'inset-x-6'
              : mode === 'top'
                ? 'left-1/2 w-[min(88cqw,720px)] -translate-x-1/2 text-center'
                : mode === 'right'
                  ? 'right-[max(6cqw,50cqw-620px)] w-[min(34cqw,480px)] text-right'
                  : 'left-[max(6cqw,50cqw-620px)] w-[min(34cqw,480px)]',
            pulled && covered && 'opacity-0'
          )}
        >
          {(stickerName || eyebrowNote) && (
            <p
              className={cn(
                'flex w-fit -rotate-3 leading-[1.15]',
                flatSticker ? 'mb-2 items-baseline gap-2 px-3.5 py-1.5' : 'mb-6 flex-col gap-0.5 px-4 py-2 text-left',
                mode === 'top' && !compact && 'justify-self-center',
                mode === 'right' && 'justify-self-end'
              )}
              style={{ ...body, ...STICKER_EDGE, backgroundColor: accentColor, color: backgroundColor }}
            >
              {stickerName && (
                <span className={cn('font-bold', flatSticker ? 'text-sm' : 'text-xl')}>{stickerName}</span>
              )}
              {eyebrowNote && <span className='text-[13px] font-semibold'>{eyebrowNote}</span>}
            </p>
          )}
          {list.map((item, i) => (
            <div key={i} aria-hidden className='invisible [grid-area:2/1]'>
              {infoText(item, false)}
            </div>
          ))}
          <div key={active} className='[grid-area:2/1]'>
            {infoText(list[active] ?? {}, true)}
          </div>
        </div>

        {hasRail && (
          <div
            data-drag=''
            className={cn(
              'absolute z-[2] -m-4 flex cursor-grab touch-none flex-col gap-5 p-4 in-data-dragging:cursor-grabbing',
              compact
                ? 'top-7 left-6'
                : mode === 'right'
                  ? 'top-1/2 left-[max(4cqw,50cqw-620px)] -translate-y-1/2 items-start'
                  : 'top-1/2 right-[max(4cqw,50cqw-620px)] -translate-y-1/2 items-end'
            )}
          >
            {showCounter && (
              <p className='text-xs leading-none tracking-[0.16em]' style={{ ...mono, color: mutedColor }}>
                <span style={{ color: textColor }}>{pad(active + 1)}</span> / {pad(count)}
              </p>
            )}
            {showTicks && !compact && (
              <nav
                aria-label='Records'
                className={cn('flex flex-col gap-2', mode === 'right' ? 'items-start' : 'items-end')}
                style={
                  {
                    '--cd-tick': `color-mix(in srgb, ${textColor} 18%, transparent)`,
                    '--cd-tick-hover': `color-mix(in srgb, ${textColor} 45%, transparent)`
                  } as CSSProperties
                }
              >
                {list.map((item, i) => (
                  <button
                    key={i}
                    type='button'
                    aria-label={[item.title, item.artist].filter(Boolean).join(' by ') || `Record ${i + 1}`}
                    aria-current={i === active}
                    onClick={() => apiRef.current?.go(i)}
                    className={cn(
                      'relative h-[3px] w-[22px] cursor-pointer rounded-[2px] transition-[transform,background-color] duration-[400ms,300ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] before:absolute before:-inset-x-2 before:-inset-y-1 before:content-[""] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring',
                      mode === 'right' ? 'origin-left' : 'origin-right',
                      i === active ? 'scale-x-[1.6]' : 'bg-(--cd-tick) hover:bg-(--cd-tick-hover)'
                    )}
                    style={i === active ? { backgroundColor: accentColor } : undefined}
                  />
                ))}
              </nav>
            )}
          </div>
        )}

        <div
          ref={sceneRef}
          className='absolute top-[58%] left-[58%] size-0 perspective-[1500px] perspective-origin-[0_-40%]'
        >
          <div
            ref={worldRef}
            data-drag=''
            className={cn(
              'absolute top-0 left-0 cursor-grab touch-none will-change-transform [transform-style:preserve-3d] in-data-dragging:cursor-grabbing',
              !ready && 'invisible'
            )}
          >
            <div
              ref={el => {
                crateRefs.current[0] = el
              }}
              className='pointer-events-none absolute bg-[radial-gradient(closest-side,#000000bf,#00000059_55%,transparent)] [transform-style:preserve-3d]'
            />
            <div
              ref={el => {
                crateRefs.current[1] = el
              }}
              className={cn('absolute [transform-style:preserve-3d]', plastic && 'rounded-[4px]')}
              style={{
                backgroundImage:
                  crateStyle === 'wood'
                    ? `linear-gradient(color-mix(in srgb, ${crateColor} 37%, black), color-mix(in srgb, ${crateColor} 23%, black))`
                    : `linear-gradient(color-mix(in srgb, ${crateColor} 45%, black), color-mix(in srgb, ${crateColor} 30%, black))`
              }}
            />
            <div
              ref={el => {
                crateRefs.current[2] = el
              }}
              className={cn(faceClass, 'brightness-[0.55]')}
              style={face}
            />
            <div
              ref={el => {
                crateRefs.current[3] = el
              }}
              className={cn(faceClass, 'brightness-[0.72]')}
              style={face}
            />
            <div
              ref={el => {
                crateRefs.current[4] = el
              }}
              className={cn(faceClass, 'brightness-[0.72]')}
              style={face}
            />
            <div
              ref={el => {
                crateRefs.current[5] = el
              }}
              className={faceClass}
              style={face}
            >
              {plastic && (
                <span
                  className='absolute inset-x-[30%] top-[14%] h-[38%] rounded-[6px]'
                  style={{ backgroundColor: crateColor }}
                />
              )}
              <span
                className='absolute top-[22%] left-1/2 h-[22%] w-[30%] -translate-x-1/2 rounded-full shadow-[inset_0_3px_6px_#000000cc,0_1px_0_#ffdcb440]'
                style={{ backgroundColor: `color-mix(in srgb, ${crateColor} ${plastic ? 25 : 19}%, black)` }}
              />
              {stampText && (
                <span
                  className={cn(
                    'absolute left-[8%] text-[9px] leading-none tracking-[0.2em] whitespace-nowrap',
                    plastic ? 'bottom-[2%] text-black/40' : 'bottom-[16%]',
                    crateStyle === 'wood' ? 'text-[#2814068c]' : 'text-black/40'
                  )}
                  style={mono}
                >
                  {stampText}
                </span>
              )}
            </div>

            {list.map((item, i) => {
              const base = item.baseColor || '#f0e4cf'
              const main = item.mainColor || '#ff6a2b'
              const second = item.accentColor || '#2a1a12'

              return (
                <div
                  key={i}
                  data-record={i}
                  ref={el => {
                    recordRefs.current[i] = el
                  }}
                  className='absolute top-[calc(var(--cd-s,240px)*-1)] left-[calc(var(--cd-s,240px)/-2)] size-(--cd-s,240px) origin-bottom will-change-transform [transform-style:flat]'
                >
                  <div
                    data-vinyl
                    className='invisible absolute top-[3%] left-[3%] size-[94%] rounded-full shadow-[0_10px_30px_#00000099] will-change-transform'
                    style={{
                      backgroundColor: vinylColor,
                      backgroundImage: `radial-gradient(circle, transparent 0 17%, #ffffff0d 17.5%, transparent 18%), repeating-radial-gradient(circle, ${vinylColor} 0 1.2px, color-mix(in srgb, ${vinylColor} 96%, white) 1.6px 2.6px)`,
                      outline: `2px solid color-mix(in srgb, ${vinylColor} 55%, black)`,
                      outlineOffset: -2
                    }}
                  >
                    <span
                      aria-hidden
                      className='absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0_8%,#ffffff29_12%,transparent_18%_50%,#ffffff1f_62%,transparent_68%)]'
                    />
                    <span
                      className='absolute top-1/2 left-1/2 grid size-[34%] -translate-1/2 place-items-center rounded-full text-center text-[calc(var(--cd-s,240px)*0.028)] leading-[1.2] tracking-[0.12em]'
                      style={{ ...mono, backgroundColor: main, color: base }}
                    >
                      <span>
                        {(item.artist ?? '').split(' ')[0].toUpperCase()}
                        {labelText && (
                          <>
                            <br />
                            {labelText}
                          </>
                        )}
                      </span>
                      <span
                        className='absolute size-[9%] rounded-full'
                        style={{ backgroundColor: `color-mix(in srgb, ${vinylColor} 70%, black)` }}
                      />
                    </span>
                  </div>

                  <div className='absolute inset-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_#00000059,0_18px_30px_-10px_#00000099]'>
                    <div
                      className='absolute inset-0'
                      style={{
                        background: item.image
                          ? `url(${JSON.stringify(item.image)}) center / cover no-repeat, ${base}`
                          : artwork(item.pattern ?? 'sun', base, main, second),
                        color: item.inkColor || '#2a1a12'
                      }}
                    >
                      <span
                        aria-hidden
                        className='absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_41%,#ffffff12_42%,transparent_44%),linear-gradient(135deg,#ffffff1f,transparent_40%,#0000002e)] mix-blend-soft-light'
                      />
                      {item.letter && (
                        <span
                          className='absolute top-[4%] left-[7%] text-[calc(var(--cd-s,240px)*0.62)] leading-[0.85] tracking-[-0.04em]'
                          style={serif}
                        >
                          {item.letter}
                        </span>
                      )}
                      <span className='absolute inset-x-[9%] bottom-[8%] flex items-end justify-between gap-2 text-[calc(var(--cd-s,240px)*0.045)] leading-[1.15] tracking-[0.02em]'>
                        <span style={body}>{item.title}</span>
                        <span className='text-[calc(var(--cd-s,240px)*0.034)] leading-none opacity-75' style={mono}>
                          {item.year}
                        </span>
                      </span>
                    </div>
                    <span
                      data-sheen
                      className='pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,#ffffff38_45%,transparent_60%)] opacity-0 will-change-[opacity]'
                    />
                    <span
                      data-shade
                      className='pointer-events-none absolute inset-0 bg-[#0b0705] opacity-0 will-change-[opacity]'
                    />
                    <span
                      className='pointer-events-none absolute inset-0 bg-[#0b0705] transition-opacity duration-500 ease-in-out'
                      style={{ opacity: pulled && i !== active ? dimAmount : 0 }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {count > 1 && (
          <>
            <button
              type='button'
              aria-label='Previous record'
              disabled={active <= 0}
              onClick={() => apiRef.current?.go(active - 1)}
              className={cn(
                'absolute z-[4] flex size-10 cursor-pointer items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-orange-500 hover:bg-orange-500 hover:text-neutral-950 active:scale-95 disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:scale-100 disabled:hover:bg-transparent sm:size-11',
                compact
                  ? 'bottom-[74px] left-4'
                  : mode === 'right'
                    ? 'top-1/2 left-[max(5%,38cqw-260px)] -translate-y-1/2'
                    : 'top-1/2 left-[max(36%,58cqw-290px)] -translate-y-1/2'
              )}
              style={{
                borderColor: `color-mix(in srgb, ${textColor} 20%, transparent)`,
                backgroundColor: `color-mix(in srgb, ${backgroundColor} 82%, transparent)`,
                color: textColor
              }}
            >
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' className='size-5' aria-hidden>
                <path d='M15 18l-6-6 6-6' />
              </svg>
            </button>

            <button
              type='button'
              aria-label='Next record'
              disabled={active >= count - 1}
              onClick={() => apiRef.current?.go(active + 1)}
              className={cn(
                'absolute z-[4] flex size-10 cursor-pointer items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-orange-500 hover:bg-orange-500 hover:text-neutral-950 active:scale-95 disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:scale-100 disabled:hover:bg-transparent sm:size-11',
                compact
                  ? 'right-4 bottom-[74px]'
                  : mode === 'right'
                    ? 'top-1/2 right-[max(36%,58cqw-290px)] -translate-y-1/2'
                    : 'top-1/2 right-[max(5%,14cqw)] -translate-y-1/2'
              )}
              style={{
                borderColor: `color-mix(in srgb, ${textColor} 20%, transparent)`,
                backgroundColor: `color-mix(in srgb, ${backgroundColor} 82%, transparent)`,
                color: textColor
              }}
            >
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' className='size-5' aria-hidden>
                <path d='M9 18l6-6-6-6' />
              </svg>
            </button>
          </>
        )}

        {hasHint && (
          <p
            ref={hintRef}
            className={cn(
              'absolute left-1/2 z-[2] flex max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-2.5 rounded-full border px-4 py-[9px] text-[11px] leading-none tracking-[0.14em] whitespace-nowrap uppercase',
              compact ? 'bottom-[18px]' : 'bottom-7'
            )}
            style={{
              ...mono,
              color: mutedColor,
              backgroundColor: `color-mix(in srgb, ${textColor} 6%, transparent)`,
              borderColor: `color-mix(in srgb, ${textColor} 10%, transparent)`
            }}
          >
            {digHint && <Hint text={digHint} keyColor={textColor} />}
            {digHint && pullHint && (
              <span
                aria-hidden
                className='inline-block size-[3px] rounded-full'
                style={{ backgroundColor: mutedColor }}
              />
            )}
            {pullHint && <Hint text={pullHint} keyColor={textColor} />}
          </p>
        )}
      </LazyMotion>
    </section>
  )
}

export { VinylCarousel }
export default VinylCarousel

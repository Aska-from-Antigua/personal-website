import * as React from 'react'
import { graphql, navigate } from 'gatsby'
import Seo from '../components/seo'
import Icon from '../components/icon'
import { Footer, Header, SkipLink } from '../components/layout'
import { ICONS } from '../data/icons'
import * as styles from './index.module.css'

const SPIN = { keyframes: [0, 360].map((r) => ({ transform: `perspective(500px) rotateY(${r}deg)` })), duration: 800 }
const JIG = { keyframes: [0, -10, 8, -5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), duration: 600 }
const NUDGE = {
  keyframes: [[0, 1], [-14, 1.2], [12, 1.25], [-10, 1.25], [8, 1.2], [0, 1]].map(([r, scale]) => ({ transform: `rotate(${r}deg) scale(${scale})` })),
  duration: 1100,
}
const BEAT = { keyframes: [1, 1.22, 1, 1.16, 1].map((scale) => ({ transform: `scale(${scale})` })), duration: 900 }

// The torch catches: a warm glow that flickers out.
const FLARE = {
  keyframes: [[1, 0, 1], [1.35, 16, 1.1], [1.1, 7, 1.04], [1.45, 22, 1.13], [1.15, 9, 1.05], [1, 0, 1]].map(([brightness, glow, scale]) => ({
    filter: `brightness(${brightness}) drop-shadow(0 0 ${glow}px #ffc46b)`,
    transform: `scale(${scale})`,
  })),
  duration: 1200,
}

// Throws small pieces out from behind the icon's middle, taking turns if html is a list. path gives each one's keyframes.
// Returns a function that clears them early.
const burst = (count, html, path) => (element) => {
  const pieces = [...Array(count)].map((_, index) => {
    const piece = document.createElement('i')
    piece.className = styles.piece
    piece.innerHTML = [].concat(html)[index % [].concat(html).length]
    element.append(piece)
    piece.animate(path(index, count), { duration: 1000 + index % 3 * 120, easing: 'ease-out', fill: 'forwards' })
      .finished.catch(() => {}).then(() => piece.remove())
    return piece
  })
  return () => pieces.forEach((piece) => piece.remove())
}

const around = (index, count, distance) => {
  const angle = index / count * 2 * Math.PI - Math.PI / 2
  return [Math.cos(angle) * distance, Math.sin(angle) * distance, index / count * 360]
}

// A ring of gold stars.
const STARS = burst(9, '★', (index, count) => {
  const [x, y] = around(index, count, 85)
  return [
    { transform: 'scale(.2)', opacity: 0 },
    { transform: `translate(${x * 0.8}px, ${y * 0.8}px) rotate(120deg) scale(1.2)`, opacity: 1, offset: 0.45 },
    { transform: `translate(${x}px, ${y + 26}px) rotate(200deg) scale(.6)`, opacity: 0 },
  ]
})

// Little planes heading out in every direction, each pointing the way it flies.
const PLANES = burst(
  6,
  '<svg viewBox="0 0 24 24"><path d="M12 1c1.2 0 1.8 1.6 1.8 3.4v4.4L22 14v2.2l-8.2-2.4v4.4l2.7 2V22L12 20.8 7.5 22v-1.800l2.7-2v-4.4L2 16.200V14l8.2-5.200V4.4C10.200 2.600 10.800 1 12 1z" fill="#fff" stroke="#123c70"/></svg>',
  (index, count) => {
    const [x, y, turn] = around(index + 0.5, count, 125)
    return [
      { transform: `rotate(${turn}deg) scale(.5)`, opacity: 0 },
      { transform: `translate(${x * 0.7}px, ${y * 0.7}px) rotate(${turn}deg) scale(1.7)`, opacity: 1, offset: 0.4 },
      { transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(1.4)`, opacity: 0 },
    ]
  },
)

// Thrown up, falling back down.
const toss = (index, count) => {
  const side = index - (count - 1) / 2
  const height = 118 - Math.abs(side) * 14
  return [
    { transform: 'scale(.3)', opacity: 0 },
    { transform: `translate(${side * 34}px, ${-height}px) rotate(${side * 18}deg) scale(1.8)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${side * 46}px, ${-height + 70}px) rotate(${side * 45}deg) scale(1.5)`, opacity: 0, easing: 'ease-in' },
  ]
}

const drawing = (paths) => `<svg viewBox="0 0 24 24">${paths}</svg>`

const chessPiece = (paths) => drawing(`<g fill="#1b1119" stroke="#e9b949" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${paths}<path d="M6 18.500h12V22H6z"/></g>`)

const CHESS_PIECES = burst(5, [
  '<path d="M10 10h4l1.500 8.500h-7z"/><circle cx="12" cy="7.500" r="3.500"/>',
  '<path d="M7 4h2.500v2H11V4h2v2h1.500V4H17v5h-1.500l.8 9.500H7.700L8.500 9H7z"/>',
  '<path d="M5 6l3.200 4L9.500 3.500 12 9l2.500-5.500L15.800 10 19 6l-2.300 12.500H7.300z"/>',
  '<path d="M12 2.500c3 2.500 4 5.500 2.300 8.500l1.700 7.500H8L9.700 11C8 8 9 5 12 2.500zM12.500 8.500l2-2.500"/>',
  '<path d="M12 1.500v6M9.800 3.500h4.400M7.500 8c2-1.500 7-1.500 9 0l-1.700 10.500H9.200z"/>',
].map(chessPiece), toss)

// For the line dancing: boots and fans.
const BOOTS_AND_FANS = burst(5, [
  drawing('<path d="M6.500 2h8v10.500c0 1.300 1 1.800 3 2.500 2.500.9 4 2 4 4.500V21H12l-1.500-2v2h-4z" fill="#8a4a22" stroke="#ffd76a" stroke-width="1.2" stroke-linejoin="round"/><path d="M8.500 5c1.500 1.500 2.500 1.500 4 0M8.500 8c1.500 1.500 2.500 1.500 4 0" fill="none" stroke="#ffd76a"/>'),
  drawing('<path d="M12 21 1.500 10.500a14.800 14.800 0 0 1 21 0z" fill="#c81e4a" stroke="#ffd76a" stroke-width="1.2" stroke-linejoin="round"/><path d="M12 21 6 7.500M12 21V6.200M12 21l6-13.500" fill="none" stroke="#ffd76a"/>'),
], toss)

const TORCHES = burst(5, drawing('<g stroke="#fff" stroke-linejoin="round"><path d="M12.500 1c3 3 4 5 4 7.200a4.500 4.500 0 0 1-9 0c0-2 1-3 1.700-4.200 1 1.300 2.800.3 3.300-3z" fill="#a24be0"/><path d="M6.500 12.500h11L15.500 16h-7z" fill="#57068c"/><path d="M10 16h4l-1 7h-2z" fill="#57068c"/></g>'), toss)

// Graduation caps.
const CAPS = burst(
  5,
  '<svg viewBox="0 0 24 24"><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" fill="#111" stroke="#f6e08a"/><path d="M12 5 23 10 12 15 1 10z" fill="#111" stroke="#f6e08a" stroke-linejoin="round"/><path d="M12 10l8 2v5" fill="none" stroke="#f6e08a" stroke-width="1.5"/></svg>',
  toss,
)

// What an icon does when it's tapped. extra runs alongside the keyframes and returns a function that ends it.
const TRICKS = {
  asi: { ...BEAT, extra: PLANES },
  aws: SPIN,
  vps: { ...BEAT, extra: STARS },
  sass: { ...BEAT, extra: CAPS },
  nyu: { ...FLARE, extra: TORCHES },
  knight: { ...BEAT, extra: CHESS_PIECES },
  pokeball: SPIN,
  hat: { ...JIG, extra: BOOTS_AND_FANS },
  suitcase: JIG,
  star: { ...BEAT, extra: STARS },
}

// A cloud held until it's full size turns grey, then rains. Times are in milliseconds.
const GROW_TIME = 2600
const GREY_TIME = 600
const RAIN_TIME = 5000

// This many clouds at once turn the whole sky rainy.
const RAINY_SKY_CLOUDS = 10

// Two presses this close together, in milliseconds and pixels, call down lightning.
const DOUBLE_TAP_TIME = 400
const DOUBLE_TAP_REACH = 40

// A line that bends at random, in smaller and smaller kinks, the way lightning does.
const jagged = (from, to, bend) => {
  let points = [from, to]
  for (let reach = bend; reach > 1.5; reach *= 0.52) {
    points = points.flatMap((point, index) => {
      if (!index) return [point]
      const [x, y] = points[index - 1]
      return [[(x + point[0]) / 2 + (Math.random() - 0.5) * reach * 2, (y + point[1]) / 2 + (Math.random() - 0.5) * reach * 0.5], point]
    })
  }
  return points
}

// Draws a line that gets thinner toward its end.
const tapered = (points, width) => points.slice(1).map(([x, y], index) => {
  const [fromX, fromY] = points[index]
  const thickness = width * (1 - 0.65 * index / points.length)
  return `<path d="M${fromX.toFixed(1)} ${fromY.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}" stroke-width="${thickness.toFixed(2)}"/>`
}).join('')

// The angle of the first icon on the ring, in degrees: straight up.
const RING_START = -90

// How long a cloud or star stays in the sky before it fades, and how long the fade takes, in milliseconds.
const MARK_LIFETIME = 6000
const MARK_FADE = 2000
const FLIP_LABELS = { work: 'Clock out', fun: 'Clock in' }
const COPY_LABEL = 'Copy'
const LINK_LABEL = 'Read more'

const toToy = ({ contentId, ...caption }) => ({
  ...caption,
  id: contentId.replace(/^caption-/, ''),
  label: caption.label || caption.text,
  rotation: ICONS[caption.icon.builtIn]?.rotation || 0,
})

const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`)

// Uploaded icons stay an <img>, as in the Icon component, so an uploaded SVG can't run scripts.
const iconHtml = ({ builtIn, src }) => (
  src ? `<img src="${escapeHtml(src)}" alt="">` : `<svg viewBox="0 0 120 120">${ICONS[builtIn]?.svg || ''}</svg>`
)

// The caption always starts with the icon it belongs to, so a tap visibly lands there.
// A caption with somewhere to go is one big link, saying what a click does.
const captionHtml = (toy) => {
  if (!toy) return ''
  const icon = `<i class="${styles.captionIcon}" aria-hidden="true">${iconHtml(toy.icon)}</i>`
  const line = `<span>${icon}${escapeHtml(toy.text)}</span>`
  if (toy.copyValue) return `${line}<button type="button" data-copy-code>${escapeHtml(toy.ctaLabel || COPY_LABEL)}</button>`
  if (!toy.link) return line
  const cta = `<b class="${styles.cta}">${escapeHtml(toy.ctaLabel || LINK_LABEL)}<em aria-hidden="true">→</em></b>`
  return `<a class="${styles.captionLink}" href="${escapeHtml(toy.link)}">${line}${cta}</a>`
}

const ToyGroup = ({ side, toys }) => (
  <div data-side-content={side} data-toy-group={side} hidden={side === 'fun'}>
    {toys.map((toy) => (
      <button type="button" className={styles.toy} data-toy-id={toy.id} aria-label={toy.label} key={toy.id}>
        <span>
          <Icon icon={toy.icon} />
        </span>
      </button>
    ))}
  </div>
)

const IndexPage = ({ data }) => {
  const { name, workPhoto, funPhoto } = data.contentProfile
  const sides = React.useMemo(() => {
    const toys = data.allContentCaption.nodes.map(toToy)
    return {
      work: { photo: data.contentProfile.workPhoto?.src, toys: toys.filter((toy) => toy.side === 'work') },
      fun: { photo: data.contentProfile.funPhoto?.src, toys: toys.filter((toy) => toy.side === 'fun') },
    }
  }, [data])
  const pageRef = React.useRef(null)
  const canvasRef = React.useRef(null)
  const marksRef = React.useRef(null)
  const stageRef = React.useRef(null)
  const faceRef = React.useRef(null)
  const captionRef = React.useRef(null)
  const peekRef = React.useRef(null)

  React.useEffect(() => {
    const page = pageRef.current
    const canvas = canvasRef.current
    const marks = marksRef.current
    const stage = stageRef.current
    const face = faceRef.current
    const caption = captionRef.current
    const peek = peekRef.current
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listeners = []
    let side = 'work'
    let toys = []
    let live = null
    let originX = 0
    let originY = 0
    let radiusX = 0
    let radiusY = 0
    let ring = 0
    let pointerX = 0.5
    let pointerY = 0.5
    let overToy = false
    let busy = false
    let growth = null
    let animationFrame = 0
    let lastFrame = 0
    let destroyed = false
    let copyResetTimer = 0
    let lastActive = 0
    let lastHint = -7000
    let flippedOnce = false
    let tappedOnce = false
    let hints = 0
    let stopTrick = null
    let rainy = false
    let storm = 0
    let lastPress = null
    let lastFlash = -Infinity

    const listen = (target, event, handler, options) => {
      target.addEventListener(event, handler, options)
      listeners.push(() => target.removeEventListener(event, handler, options))
    }

    // Send a copy of the tapped icon down to the caption, then pop the new line in.
    const fly = (toy) => {
      const target = caption.querySelector(`.${styles.captionIcon}`)
      if (calm.matches || !target || !toy.element.animate) return
      page.querySelectorAll(`.${styles.ghost}`).forEach((earlier) => earlier.remove())
      const from = toy.element.getBoundingClientRect()
      const to = target.getBoundingClientRect()
      const ghost = document.createElement('i')
      ghost.className = styles.ghost
      ghost.setAttribute('aria-hidden', 'true')
      ghost.innerHTML = iconHtml(toy.icon)
      ghost.style.left = `${from.left}px`
      ghost.style.top = `${from.top}px`
      ghost.style.width = `${from.width}px`
      ghost.style.height = `${from.height}px`
      page.append(ghost)
      const dx = to.left + to.width / 2 - (from.left + from.width / 2)
      const dy = to.top + to.height / 2 - (from.top + from.height / 2)
      const scale = to.width / from.width
      target.style.opacity = '0'
      ghost.animate(
        [
          { transform: 'none', opacity: 0.95 },
          { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 40}px) scale(${(1 + scale) / 2})`, opacity: 1, offset: 0.5 },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1 },
        ],
        { duration: 520, easing: 'cubic-bezier(.5,0,.3,1)' },
      ).finished.catch(() => {}).then(() => {
        ghost.remove()
        target.style.opacity = ''
        target.animate?.([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' })
      })
    }

    const say = (toy) => {
      caption.innerHTML = captionHtml(toy)
      caption.classList.remove(styles.captionIn)
      void caption.offsetWidth
      caption.classList.add(styles.captionIn)
      fly(toy)
    }

    const pick = (toy) => {
      live = toy
      toys.forEach((candidate) => {
        const selected = candidate === toy
        candidate.element.classList.toggle(styles.activeToy, selected)
        candidate.element.setAttribute('aria-pressed', selected ? 'true' : 'false')
      })
    }

    const tap = (toy) => {
      tappedOnce = true
      // Tapping the same icon again replays all of it.
      say(toy)
      pick(toy)
      const trick = TRICKS[toy.icon.builtIn] || JIG
      if (!calm.matches && toy.element.firstElementChild?.animate) {
        stopTrick?.()
        toy.element.firstElementChild.animate(trick.keyframes, { duration: trick.duration, easing: 'ease-in-out' })
        stopTrick = trick.extra?.(toy.element)
      }
    }

    const layout = () => {
      const toySize = toys[0]?.element.offsetWidth || 0
      const width = stage.offsetWidth
      const height = stage.offsetHeight
      originX = stage.offsetLeft + width / 2
      originY = stage.offsetTop + height / 2
      radiusY = Math.max(0, height / 2 - toySize / 2 - 10)
      radiusX = Math.max(0, Math.min(width / 2 - toySize / 2 - 10, radiusY * 1.75))
      const portraitSize = Math.max(76, Math.min(
        2 * (radiusY - toySize / 2 - 12),
        2 * (radiusX - toySize / 2 - 12),
        320,
      ) / 1.06)
      page.style.setProperty('--portrait-size', `${portraitSize}px`)
    }

    const home = (toy) => {
      const angle = ring + toy.index * 2 * Math.PI / toys.length + RING_START * Math.PI / 180
      return [
        originX + Math.cos(angle) * radiusX,
        originY + Math.sin(angle) * radiusY,
        Math.atan2(Math.cos(angle) * radiusY, -Math.sin(angle) * radiusX) * 180 / Math.PI + 90,
      ]
    }

    // Puts every icon in its place at once, for a new side or screen size.
    const settle = () => {
      layout()
      toys.forEach((toy) => {
        const [x, y] = home(toy)
        toy.centerX = x
        toy.centerY = y
        toy.velocityX = 0
        toy.velocityY = 0
      })
    }

    const wire = (toy, index) => {
      toy.index = index
      toy.phase = index * 1.7
      toy.held = false
      toy.angle = toy.rotation
      toy.spin = 0
      let moved = 0
      let lastX = 0
      let lastY = 0
      let lastTime = 0

      toy.element.onpointerenter = () => { overToy = true }
      toy.element.onpointerleave = () => { overToy = false }
      toy.element.onpointerdown = (event) => {
        toy.element.setPointerCapture(event.pointerId)
        toy.held = true
        moved = 0
        toy.velocityX = 0
        toy.velocityY = 0
        lastX = event.clientX
        lastY = event.clientY
        lastTime = event.timeStamp
      }
      toy.element.onpointermove = (event) => {
        if (!toy.held) return
        const deltaX = event.clientX - lastX
        const deltaY = event.clientY - lastY
        const deltaTime = Math.max(8, event.timeStamp - lastTime)
        moved += Math.hypot(deltaX, deltaY)
        toy.centerX += deltaX
        toy.centerY += deltaY
        toy.velocityX = toy.velocityX * 0.5 + deltaX / deltaTime * 500
        toy.velocityY = toy.velocityY * 0.5 + deltaY / deltaTime * 500
        lastX = event.clientX
        lastY = event.clientY
        lastTime = event.timeStamp
      }
      toy.element.onpointerup = toy.element.onpointercancel = (event) => {
        if (!toy.held) return
        toy.held = false
        if (event.timeStamp - lastTime > 90) {
          toy.velocityX = 0
          toy.velocityY = 0
        }
        toy.spin = toy.velocityX * 0.25
      }
      toy.element.onclick = () => {
        if (moved < 8) tap(toy)
        moved = 0
      }
    }

    const checkWeather = () => {
      rainy = marks.querySelectorAll(`.${styles.cloud}`).length >= RAINY_SKY_CLOUDS
      page.dataset.weather = rainy ? 'rain' : 'sun'
    }

    const show = (nextSide) => {
      side = nextSide
      const flipLabel = FLIP_LABELS[nextSide]
      overToy = false
      ring = 0
      page.dataset.side = nextSide
      face.setAttribute('aria-label', flipLabel)
      face.title = flipLabel
      marks.replaceChildren()
      lastPress = null
      storm = 0
      checkWeather()
      page.querySelectorAll('[data-side-content]').forEach((element) => {
        const visible = element.dataset.sideContent === nextSide
        element.hidden = !visible
        if (element.hasAttribute('data-toy-group')) element.setAttribute('aria-hidden', visible ? 'false' : 'true')
      })

      const group = page.querySelector(`[data-toy-group="${nextSide}"]`)
      toys = sides[nextSide].toys.map((definition) => ({
        ...definition,
        element: group.querySelector(`[data-toy-id="${definition.id}"]`),
      }))
      toys.forEach(wire)
      pick(toys[0])
      caption.innerHTML = captionHtml(toys[0])
      const peekPhoto = sides[nextSide === 'fun' ? 'work' : 'fun'].photo
      peek.hidden = !peekPhoto
      if (peekPhoto) peek.src = peekPhoto
      settle()
    }

    const flip = async (nextSide) => {
      if (busy || nextSide === side) return
      busy = true
      flippedOnce = true
      const options = { duration: 330, fill: 'forwards' }
      if (!calm.matches) {
        await page.animate(
          [{ transform: 'none' }, { transform: 'scale(.86) rotateY(90deg)' }],
          { ...options, easing: 'ease-in' },
        ).finished.catch(() => {})
      }
      if (destroyed) return
      show(nextSide)
      if (!calm.matches) {
        await page.animate(
          [{ transform: 'scale(.86) rotateY(-90deg)' }, { transform: 'none' }],
          { ...options, easing: 'cubic-bezier(.2,.8,.3,1)' },
        ).finished.catch(() => {})
      }
      page.getAnimations().forEach((animation) => animation.cancel())
      busy = false
      const requestedSide = window.location.hash === '#fun' ? 'fun' : 'work'
      if (requestedSide !== side) flip(requestedSide)
    }

    const drop = () => {
      if (growth) {
        window.cancelAnimationFrame(growth.frame)
        const { element, rainsUntil } = growth
        growth = null
        // The countdown starts on release, so a held mark never fades while it grows. A raining cloud rains itself out first.
        const delay = Math.max(MARK_LIFETIME, rainsUntil - performance.now())
        element.animate([{ opacity: 0 }], { delay, duration: MARK_FADE, easing: 'ease-in', fill: 'forwards' })
          .finished.catch(() => {}).then(() => {
            element.remove()
            checkWeather()
          })
      }
    }

    const pour = (cloud) => {
      const drops = [...Array(44)].map((_, index) => {
        const x = 30 + index * 3.2 + Math.random() * 4
        const y = 84 + Math.random() * (calm.matches ? 110 : 16)
        const time = 0.6 + Math.random() * 0.35
        return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}v9" style="animation-duration:${time.toFixed(2)}s;animation-delay:${(-Math.random()).toFixed(2)}s"/>`
      }).join('')
      const svg = cloud.firstElementChild
      svg.insertAdjacentHTML('afterend', `<svg class="${styles.shower}" viewBox="0 0 200 110" style="transform:${svg.style.transform}">${drops}</svg>`)
      const shower = svg.nextElementSibling
      cloud.classList.add(styles.greyCloud)
      shower.animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }],
        { delay: GREY_TIME, duration: RAIN_TIME, fill: 'both' },
      ).finished.catch(() => {}).then(() => shower.remove())
    }

    // Always runs down from the cloud to the ground, with fainter branches that split off on the way.
    const strike = (x, y) => {
      const fall = page.clientHeight - y
      const trunk = jagged([x, y], [x + (Math.random() - 0.5) * fall * 0.22, y + fall], fall * 0.1)
      const branches = [...Array(6)].map(() => {
        const [startX, startY] = trunk[Math.floor(trunk.length * (0.15 + Math.random() * 0.6))]
        const length = fall * (0.13 + Math.random() * 0.22)
        const side = Math.random() < 0.5 ? -1 : 1
        return jagged([startX, startY], [startX + side * length * 0.7, startY + length], length * 0.14)
      })
      const bolt = document.createElement('i')
      bolt.className = styles.bolt
      bolt.innerHTML = `<svg>${tapered(trunk, 4.5)}${branches.map((branch) => tapered(branch, 2)).join('')}</svg>`
      // Behind the clouds, so it comes out from under them.
      marks.prepend(bolt)
      bolt.animate([{ opacity: 1 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 650, fill: 'forwards' })
        .finished.catch(() => {}).then(() => bolt.remove())

      // One soft flash at a time, at most one a second, so quick tapping never strobes.
      const now = performance.now()
      if (calm.matches || now - lastFlash < 1000) return
      lastFlash = now
      const flash = document.createElement('i')
      flash.className = styles.flash
      marks.append(flash)
      flash.animate([{ opacity: 0.45 }, { opacity: 0 }], { duration: 500, easing: 'ease-out', fill: 'forwards' })
        .finished.catch(() => {}).then(() => flash.remove())
    }

    const sizeMark = () => {
      if (!growth) return
      const elapsed = Math.min(1, (performance.now() - growth.startedAt) / GROW_TIME)
      const scale = growth.minimum + (1 - growth.minimum) * (1 - (1 - elapsed) ** 1.5)
      growth.element.firstElementChild.style.transform = `scale(${scale * growth.fit})`
      if (elapsed < 1) {
        growth.frame = window.requestAnimationFrame(sizeMark)
      } else if (growth.element.classList.contains(styles.cloud)) {
        growth.rainsUntil = performance.now() + GREY_TIME + RAIN_TIME
        pour(growth.element)
      }
    }

    const createStar = () => '<svg viewBox="-50 -50 100 100"><circle r="50" fill="url(#home-glow)"/><path d="M0-46C3-10 10-3 46 0 10 3 3 10 0 46-3 10-10 3-46 0-10-3-3-10 0-46z" fill="#fff"/><circle r="9" fill="#fff"/></svg>'
    const createCloud = () => {
      const puffs = [...Array(8)].map((_, index) => {
        const height = Math.sin((index + 0.5) / 8 * Math.PI)
        return [24 + index * 21.5 + Math.random() * 6, 80 - height * (20 + Math.random() * 16), 17 + height * 20 + Math.random() * 7]
      })
      const circles = (fill, offset) => puffs.map(([x, y, radius]) => (
        `<circle cx="${x.toFixed(1)}" cy="${(y + offset).toFixed(1)}" r="${radius.toFixed(1)}" fill="url(#${fill})"/>`
      )).join('')
      return `<svg viewBox="0 0 200 110">${circles('home-shade', 9)}${circles('home-puff', 0)}</svg>`
    }

    const handleMarkDown = (event) => {
      if (event.button || busy) return
      drop()
      marks.setPointerCapture(event.pointerId)
      const isFun = side === 'fun'
      const mark = document.createElement('i')
      if (!isFun) {
        const { clientX: x, clientY: y, timeStamp: time } = event
        const isDouble = lastPress && time - lastPress.time < DOUBLE_TAP_TIME && Math.hypot(x - lastPress.x, y - lastPress.y) < DOUBLE_TAP_REACH
        if (isDouble) {
          // The bolt comes from the cloud the first press made, so the second press adds none.
          strike(lastPress.x, lastPress.y)
          lastPress = null
          return
        }
        lastPress = { x, y, time }
      }
      const captionTop = caption.getBoundingClientRect().top
      mark.className = isFun ? styles.star : styles.cloud
      mark.innerHTML = isFun ? createStar() : createCloud()
      mark.style.left = `${event.clientX}px`
      mark.style.top = `${event.clientY}px`
      if (event.clientY > captionTop - 60) mark.style.opacity = isFun ? 0.5 : 0.25
      marks.append(mark)
      growth = {
        element: mark,
        startedAt: performance.now(),
        minimum: isFun ? 0.1 : 0.2,
        fit: Math.min(1, page.clientWidth / (isFun ? 500 : 760)),
        frame: 0,
        rainsUntil: 0,
      }
      checkWeather()
      sizeMark()
    }

    listen(window, 'pointermove', (event) => {
      pointerX = event.clientX / window.innerWidth
      pointerY = event.clientY / window.innerHeight
      lastActive = event.timeStamp
    })
    listen(window, 'pointerdown', (event) => { lastActive = event.timeStamp })
    listen(window, 'keydown', (event) => { lastActive = event.timeStamp })
    listen(window, 'resize', settle)
    listen(window, 'hashchange', () => flip(window.location.hash === '#fun' ? 'fun' : 'work'))
    listen(face, 'click', () => {
      if (!busy) window.location.hash = side === 'fun' ? 'work' : 'fun'
    })
    listen(caption, 'click', async (event) => {
      const link = event.target.closest('a[href^="/"]')
      if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
        event.preventDefault()
        navigate(link.getAttribute('href'))
        return
      }
      const button = event.target.closest('[data-copy-code]')
      const copied = live
      if (!button || !copied?.copyValue) return
      try {
        await navigator.clipboard.writeText(copied.copyValue)
        button.textContent = 'Copied'
      } catch {
        button.textContent = 'Could not copy'
      }
      window.clearTimeout(copyResetTimer)
      copyResetTimer = window.setTimeout(() => {
        if (button.isConnected) button.textContent = copied.ctaLabel || COPY_LABEL
      }, 1500)
    })
    listen(marks, 'pointerdown', handleMarkDown)
    listen(marks, 'pointerup', drop)
    listen(marks, 'pointercancel', drop)
    listen(marks, 'lostpointercapture', drop)
    listen(marks, 'contextmenu', (event) => event.preventDefault())

    show(window.location.hash === '#fun' ? 'fun' : 'work')
    document.fonts?.ready.then(() => {
      if (!destroyed) layout()
    })

    let gl = null
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    } catch {
      gl = null
    }
    const programs = {}
    const vertexShader = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
    const funShader = `precision highp float;uniform vec2 r,m;uniform float t,w;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float cl(vec2 p){vec2 q=vec2(fb(p+t*.012),fb(p+4.7));float b=0.,a=.5;vec2 z=p*1.3+q*1.1+vec2(t*.02,0.);for(int i=0;i<5;i++){b+=a*(1.-abs(2.*n(z)-1.));z=mat2(1.6,1.2,-1.2,1.6)*z+3.1;a*=.5;}return b*.75+fb(p*.8+vec2(t*.015,2.))*1.15;}
void main(){vec2 u=gl_FragCoord.xy/r;float y=1.-u.y;vec2 p=vec2(u.x*r.x/r.y,u.y);vec2 q=p+(m-.5)*vec2(.05,-.03);
vec3 c=mix(vec3(.82,.21,.25),vec3(.95,.39,.37),smoothstep(.08,.36,y));
c=mix(c,vec3(.85,.23,.36),smoothstep(.36,.6,y));c=mix(c,vec3(.64,.15,.35),smoothstep(.6,.8,y));c=mix(c,vec3(.5,.12,.32),smoothstep(.8,1.,y));
vec2 s=vec2(.5*r.x/r.y,.6);
c+=vec3(.16,.13,.1)*exp(-length((p-s)*vec2(.8,1.3))*3.);
vec2 k=q*vec2(1.9,3.1);float d=cl(k);vec2 L=normalize(s-p+.001)*.09;float e=cl(k+L);
float band=smoothstep(.12,.36,y)*(1.-smoothstep(.52,.72,y));float body=smoothstep(.98,1.22,d);
c=mix(c,vec3(.80,.19,.38),body*.62*(.35+.65*band));
float rim=smoothstep(.0,.2,d-e)*smoothstep(1.02,1.2,d);float side=smoothstep(.1,.42,abs(u.x-.5)*min(1.,r.x/r.y));
c=mix(c,vec3(1.,.84,.66),clamp(rim*band*(.25+.75*side),0.,.92));
for(int i=0;i<2;i++){float g=i==0?26.:11.;vec2 z=(p+(m-.5)*(i==0?.012:.03)*vec2(1,-1))*g+float(i)*9.;vec2 id=floor(z),f=fract(z)-.5;float a=h(id+3.1);
if(a>.87){vec2 o=(vec2(h(id+1.7),h(id+8.3))-.5)*.7;float l=length(f-o)/g*r.y;float w=(i==0?1.1:2.1)*r.y/800.*(.6+h(id+5.));
c+=(1.-smoothstep(w*.5,w*1.6,l)+.25*exp(-l/w*.7))*(.6+.4*sin(t*(.6+a*1.5)+a*40.))*vec3(1.,.96,.92)*(1.-smoothstep(.6,.64,y)*(1.-smoothstep(.36,.4,abs(u.x-.5)*min(1.,r.x/r.y*.62))));}}
c=mix(c,dot(c,vec3(.3,.59,.11))*vec3(.56,.64,.74),w);
gl_FragColor=vec4(c,1.);}`
    const workShader = [
      ['vec3(.82,.21,.25)', 'vec3(.13,.38,.68)'],
      ['vec3(.95,.39,.37)', 'vec3(.40,.66,.89)'],
      ['vec3(.85,.23,.36)', 'vec3(.20,.46,.74)'],
      ['vec3(.64,.15,.35)', 'vec3(.08,.25,.46)'],
      ['vec3(.5,.12,.32)', 'vec3(.04,.15,.31)'],
      ['vec3(.16,.13,.1)', 'vec3(.12,.12,.1)'],
      ['vec3(.80,.19,.38)', 'vec3(.52,.71,.90)'],
      ['vec3(1.,.84,.66)', 'vec3(1.,1.,1.)'],
      ['a>.87', 'a>2.'],
    ].reduce((shader, [from, to]) => shader.replace(from, to), funShader)

    if (gl) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      Object.entries({ fun: funShader, work: workShader }).forEach(([name, fragmentSource]) => {
        const program = gl.createProgram()
        ;[[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentSource]].forEach(([kind, source]) => {
          const shader = gl.createShader(kind)
          gl.shaderSource(shader, source)
          gl.compileShader(shader)
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(name, gl.getShaderInfoLog(shader))
          gl.attachShader(program, shader)
        })
        gl.bindAttribLocation(program, 0, 'p')
        gl.linkProgram(program)
        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          programs[name] = {
            program,
            resolution: gl.getUniformLocation(program, 'r'),
            mouse: gl.getUniformLocation(program, 'm'),
            time: gl.getUniformLocation(program, 't'),
            storm: gl.getUniformLocation(program, 'w'),
          }
        }
      })
      gl.enableVertexAttribArray(0)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    }

    let oddFrame = 0
    let smoothedX = 0.5
    let smoothedY = 0.5
    let drawn = ''
    const draw = (time) => {
      const current = programs[side]
      canvas.style.display = current ? '' : 'none'
      oddFrame ^= 1
      if (!current || oddFrame) return
      const width = Math.round(page.clientWidth * 0.8)
      const height = Math.round(page.clientHeight * 0.8)
      if (!width || !height) return
      const key = `${side}-${width}-${height}-${rainy}`
      if (calm.matches && drawn === key) return
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      drawn = key
      gl.viewport(0, 0, width, height)
      gl.useProgram(current.program)
      smoothedX += (pointerX - smoothedX) * 0.08
      smoothedY += (pointerY - smoothedY) * 0.08
      storm = calm.matches ? Number(rainy) : storm + (rainy - storm) * 0.06
      gl.uniform2f(current.resolution, width, height)
      gl.uniform2f(current.mouse, calm.matches ? 0.5 : smoothedX, calm.matches ? 0.5 : smoothedY)
      gl.uniform1f(current.time, calm.matches ? 20 : 20 + time)
      gl.uniform1f(current.storm, storm)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const step = (now) => {
      const delta = Math.min(0.033, (now - lastFrame) / 1000)
      lastFrame = now
      const time = now / 1000
      // While the page sits idle, an icon wiggles and the photo peeks at its other side in turns, until each has been tried.
      if ((!flippedOnce || !tappedOnce) && !busy && !calm.matches && now - lastActive > 3500 && now - lastHint > 7000) {
        lastHint = now
        const wiggle = flippedOnce || (!tappedOnce && hints % 2 === 0)
        if (wiggle) {
          const next = toys[(1 + Math.floor(hints / 2)) % toys.length]
          next?.element.firstElementChild?.animate(NUDGE.keyframes, { duration: NUDGE.duration, easing: 'ease-in-out' })
        } else {
          face.classList.remove(styles.hint)
          void face.offsetWidth
          face.classList.add(styles.hint)
        }
        hints += 1
      }
      const focusedToy = document.activeElement?.matches(`.${styles.toy}:focus-visible`)
      if (!calm.matches && !overToy && !focusedToy) ring += delta * 0.07
      toys.forEach((toy) => {
        const [homeX, homeY] = home(toy)
        const radius = toy.element.offsetWidth / 2
        if (!toy.held) {
          if (calm.matches) {
            toy.centerX = homeX
            toy.centerY = homeY
            toy.angle = toy.rotation
          } else {
            toy.velocityX += ((homeX - toy.centerX) * 2.2 - toy.velocityX * 1.1) * delta
            toy.velocityY += ((homeY - toy.centerY) * 2.2 - toy.velocityY * 1.1) * delta
            toy.centerX += toy.velocityX * delta
            toy.centerY += toy.velocityY * delta
            if ((toy.centerX < radius && toy.velocityX < 0) || (toy.centerX > page.clientWidth - radius && toy.velocityX > 0)) {
              toy.velocityX *= -0.75
              toy.spin *= -1
            }
            if ((toy.centerY < radius && toy.velocityY < 0) || (toy.centerY > page.clientHeight - radius && toy.velocityY > 0)) toy.velocityY *= -0.75
            toy.spin += ((toy.rotation - toy.angle) * 5 - toy.spin * 1.6) * delta
            toy.angle += toy.spin * delta
          }
        }
        const float = calm.matches || toy.held ? 0 : 1
        const x = toy.centerX + float * Math.cos(time * 0.5 + toy.phase) * 4 - (pointerX - 0.5) * 12 * float
        const y = toy.centerY + float * Math.sin(time * 0.8 + toy.phase) * 5 - (pointerY - 0.5) * 10 * float
        toy.element.style.transform = `translate(${x}px,${y}px) rotate(${toy.angle}deg)`
      })
      draw(time)
      animationFrame = window.requestAnimationFrame(step)
    }
    animationFrame = window.requestAnimationFrame(step)

    return () => {
      destroyed = true
      stopTrick?.()
      drop()
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(copyResetTimer)
      listeners.forEach((remove) => remove())
      page.getAnimations().forEach((animation) => animation.cancel())
      page.querySelectorAll(`.${styles.toy}`).forEach((element) => {
        element.getAnimations().forEach((animation) => animation.cancel())
      })
    }
  }, [sides])

  return (
    <div className={styles.page} data-side="work" ref={pageRef}>
      <SkipLink />
      <svg className={styles.gradientDefinitions} width="0" height="0" aria-hidden="true">
        <defs>
          <linearGradient id="home-fun-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#43303c" /><stop offset=".55" stopColor="#1b1119" /></linearGradient>
          <linearGradient id="home-work-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3a4d68" /><stop offset=".55" stopColor="#0d1420" /></linearGradient>
          <radialGradient id="home-puff"><stop offset=".45" stopColor="#fff" /><stop offset=".72" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="home-shade"><stop offset=".45" stopColor="#b4d0ec" /><stop offset="1" stopColor="#b4d0ec" stopOpacity="0" /></radialGradient>
          <radialGradient id="home-glow"><stop stopColor="#fff" stopOpacity=".85" /><stop offset=".3" stopColor="#fff3dc" stopOpacity=".35" /><stop offset="1" stopColor="#fff3dc" stopOpacity="0" /></radialGradient>
        </defs>
      </svg>
      <canvas className={styles.sky} aria-hidden="true" ref={canvasRef} />
      <div className={styles.rain} aria-hidden="true" />
      <div className={styles.marks} aria-hidden="true" ref={marksRef} />

      <div className={styles.frame}>
        <Header side="work" switchTo="#fun" data-side-content="work" />
        <Header side="fun" switchTo="#work" data-side-content="fun" hidden />
        <main id="content" tabIndex="-1" className={styles.main}>
          <div className={styles.stage} ref={stageRef}>
            <button type="button" className={styles.face} aria-label={FLIP_LABELS.work} title={FLIP_LABELS.work} ref={faceRef}>
              <img className={styles.peek} src={funPhoto?.src} hidden={!funPhoto} alt="" draggable="false" ref={peekRef} />
              {workPhoto && <img src={workPhoto.src} alt={workPhoto.alt || ''} data-side-content="work" draggable="false" />}
              {funPhoto && <img src={funPhoto.src} alt={funPhoto.alt || ''} data-side-content="fun" draggable="false" hidden />}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.flipIcon} aria-hidden="true">
                <path d="M20 11a8 8 0 0 0-14-4l-3 3M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6" />
              </svg>
            </button>
          </div>

          <div className={styles.details}>
            <h1 className={styles.name}>{name}</h1>
            <div className={styles.caption} aria-live="polite" ref={captionRef} dangerouslySetInnerHTML={{ __html: captionHtml(sides.work.toys[0]) }} />
          </div>
        </main>
        <Footer side="work" data-side-content="work" />
        <Footer side="fun" data-side-content="fun" hidden />
      </div>

      <ToyGroup side="work" toys={sides.work.toys} />
      <ToyGroup side="fun" toys={sides.fun.toys} />
    </div>
  )
}

export const query = graphql`
  query {
    site {
      siteMetadata { siteUrl }
    }
    contentProfile {
      name
      tagline
      workPhoto { src alt }
      funPhoto { src alt }
      socialLinks { url side }
    }
    allContentCaption(sort: { position: ASC }) {
      nodes {
        contentId
        side
        icon { builtIn src }
        text
        label
        link
        ctaLabel
        copyValue
      }
    }
  }
`

// Tells search engines who the site is about, and which work profiles are the same person.
const personJson = ({ site, contentProfile: { name, tagline, workPhoto, socialLinks } }) => {
  const { siteUrl } = site.siteMetadata
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    description: tagline || undefined,
    url: siteUrl,
    image: workPhoto ? new URL(workPhoto.src, siteUrl).href : undefined,
    sameAs: (socialLinks || []).filter(({ url, side }) => side !== 'fun' && /^https?:/.test(url)).map(({ url }) => url),
  }).replace(/</g, '\\u003c') // So that no text can close the script tag.
}

export const Head = ({ data }) => (
  <>
    <Seo pathname="/" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJson(data) }} />
  </>
)

export default IndexPage

import * as React from 'react'
import { Link } from 'gatsby'
import Seo from '../components/seo'
import * as styles from './index.module.css'

const FUN_FILL = 'fill="url(#home-fun-fill)" stroke="#e9b949" stroke-width="3.5" stroke-linejoin="round"'
const FUN_LINE = 'fill="none" stroke="#e9b949" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
const WORK_FILL = 'fill="url(#home-work-fill)" stroke="#dfe7f0" stroke-width="3.5" stroke-linejoin="round"'

const SIDE_DATA = {
  fun: {
    flipLabel: 'Flip to the work side',
    start: -90,
    toys: [
      {
        id: 'suitcase',
        label: 'Suitcase: where I am from',
        rotation: -6,
        html: '<span>Born in Antigua. Made in Brooklyn. Based in Boston.</span>',
        svg: `<path d="M44 36V24c0-5 4-9 9-9h14c5 0 9 4 9 9v12" ${FUN_LINE}/><rect x="12" y="36" width="96" height="68" rx="12" ${FUN_FILL}/><path d="M34 36v68M86 36v68" ${FUN_LINE}/><circle cx="60" cy="62" r="11" fill="#e9b949"/><path d="m60 54 2.400 5.200 5.600.6-4.200 3.800 1.200 5.400L60 66.200 55 69l1.200-5.400L52 59.800l5.600-.6z" fill="#1b1119"/><rect x="46" y="82" width="28" height="10" rx="3" fill="#e9b949"/><path d="M22 104v6m76-6v6" ${FUN_LINE}/>`,
      },
      {
        id: 'hat',
        label: 'Cowboy hat: line dancing',
        rotation: -9,
        html: '<span>Line dancing is most of my week now.</span><a href="https://walls.dance/@challen_jerr">Add me on Walls</a>',
        svg: `<path d="M30 80c0-30 5-55 16-58 7-2 9 5 14 5s7-7 14-5c11 3 16 28 16 58z" ${FUN_FILL}/><path d="M31 63c18 6 40 6 58 0l1 13H30z" fill="#e9b949"/><path d="M60 29v18" ${FUN_LINE}/><path d="M3 58c10 14 28 15 57 15s47-1 57-15c1 26-24 42-57 42S2 84 3 58z" ${FUN_FILL}/>`,
      },
      {
        id: 'pokeball',
        label: 'Poké Ball: Pokémon GO',
        rotation: 0,
        html: '<span>I play Pokémon GO. Add me: 7595 9971 5182</span><button type="button" data-copy-code>Copy trainer code</button>',
        svg: `<circle cx="60" cy="60" r="49" ${FUN_FILL}/><path d="M12 58a48 48 0 0 1 96 0z" fill="#e9b949"/><path d="M12 60h31m34 0h31" fill="none" stroke="#1b1119" stroke-width="11"/><path d="M12 60h31m34 0h31" ${FUN_LINE}/><circle cx="60" cy="60" r="18" fill="#1b1119" stroke="#e9b949" stroke-width="4"/><circle cx="60" cy="60" r="8" fill="#e9b949"/>`,
      },
      {
        id: 'note',
        label: 'Music note: music',
        rotation: 6,
        html: '<span>I\'m a Chance the Rapper fan.</span>',
        svg: `<path d="m38 22 66-14v74c0 11-9 19-20 19s-18-6-18-14c0-10 9-17 20-17l6 1V38l-42 9v50c0 11-9 19-20 19s-18-6-18-14c0-10 9-17 20-17l6 1z" ${FUN_FILL}/><path d="m50 35 42-9" ${FUN_LINE}/>`,
      },
      {
        id: 'knight',
        label: 'Chess knight: chess',
        rotation: -4,
        html: '<span>2018 national chess champion of Antigua and Barbuda.</span><a href="https://www.chess.com/member/KrisAska1412">Challenge me on Chess.com</a>',
        svg: `<path d="M36 90c0-19 21-27 22-43-8 5-15 9-24 11l-11-8 4-12 17-17 2-15 13 11c27 3 41 28 34 73z" ${FUN_FILL}/><path d="M67 23c16 9 22 32 16 58M43 34l9-3" ${FUN_LINE}/><path d="M26 90h76v10H26zM18 100h92v13H18z" ${FUN_FILL}/>`,
      },
    ],
  },
  work: {
    flipLabel: 'Flip to the fun side',
    start: -90,
    toys: [
      {
        id: 'asi',
        label: 'ASI: Air Space Intelligence',
        rotation: 0,
        html: '<span>Engineer at Air Space Intelligence in Boston since 2026.</span><a href="https://www.airspace-intelligence.com/">What we do</a>',
        // ASI's lettermark from airspace-intelligence.com, unaltered, white on ASI red.
        svg: `<rect x="8" y="22" width="104" height="76" rx="18" fill="#ff0000" stroke="#dfe7f0" stroke-width="3.5"/><g transform="translate(15.02 46.80) scale(1.1)"><path d="M27.5761 6.30205V11.3959H22.5956L16.8711 17.6979H27.5761V24H33.8782V0H21.8007L0 24L8.47716 24L24.5533 6.30205H27.5761Z" fill="#fff"/><path d="M72.9521 0V6.30206L42.7022 6.30206V8.80716L72.9521 8.80716V24H36.4002V17.6979L66.6501 17.6979V15.1092L36.4002 15.1092V0H72.9521Z" fill="#fff"/><path d="M75.4727 0H81.7747V24H75.4727V0Z" fill="#fff"/></g>`,
      },
      {
        id: 'aws',
        label: 'AWS',
        rotation: 0,
        html: '<span>Worked on Wickr, encrypted messaging at AWS, 2023 to 2026.</span><a href="https://www.linkedin.com/in/jerry-aska/">View on LinkedIn</a>',
        svg: `<rect x="8" y="22" width="104" height="76" rx="18" ${WORK_FILL}/><text x="60" y="71" text-anchor="middle" font-family="Rubik, system-ui, sans-serif" font-weight="600" font-size="34" fill="#dfe7f0">AWS</text>`,
      },
      {
        id: 'vps',
        label: 'Villa Primary School crest: scholarship',
        rotation: 0,
        html: '<span>I\'ve funded the Annual Aska Award, a $1,000 scholarship at Villa Primary School in Antigua, since 2024.</span>',
        // Redrawn from the Villa Primary School crest.
        svg: `<path d="M20 36 30 26c10 6 20 6 30-2 10 8 20 8 30 2l10 10c-6 8-6 16-2 26 4 20-14 36-38 50-24-14-42-30-38-50 4-10 4-18-2-26z" fill="none" stroke="#dfe7f0" stroke-width="9" stroke-linejoin="round"/><path d="M20 36 30 26c10 6 20 6 30-2 10 8 20 8 30 2l10 10c-6 8-6 16-2 26 4 20-14 36-38 50-24-14-42-30-38-50 4-10 4-18-2-26z" fill="#fff" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/><path d="M48 17v7c4 2 20 2 24 0v-7" fill="#fff" stroke="#111" stroke-width="2.5"/><path d="M60 6 82 14 60 22 38 14z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 14 45 17v8" fill="none" stroke="#111" stroke-width="2"/><circle cx="60" cy="14" r="1.8" fill="#111"/><path d="M60 49c-7-5-16-5-23-2v13c7-3 16-2 23 2 7-4 16-5 23-2V47c-7-3-16-3-23 2z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 49v13M34 51v12c9-2 18-1 26 2 8-3 17-4 26-2V51" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/><text x="60" y="91" text-anchor="middle" font-family="Montserrat, Rubik, system-ui, sans-serif" font-weight="700" font-size="22" fill="#111">VPS</text>`,
      },
      {
        id: 'sass',
        label: "St. Anthony's Secondary School",
        rotation: 0,
        html: '<span>Valedictorian at St. Anthony\'s Secondary School in Antigua, 2018.</span>',
        // Redrawn from the St. Anthony's Secondary School inukshuk crest.
        svg: `<defs><linearGradient id="sass-k" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#111"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-r" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e8262d"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-y" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4e21c"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-w" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2f4fd8"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect x="8" y="6" width="104" height="108" rx="18" fill="url(#sass-gold)" stroke="#dfe7f0" stroke-width="3.5"/><linearGradient id="sass-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6e08a"/><stop offset=".5" stop-color="#d9a93c"/><stop offset="1" stop-color="#f3d77a"/></linearGradient><path d="M51 30c0-8 5-13 10-13s10 4 10 12l-1 9H52z" fill="url(#sass-k)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M21 43c12-4 30-3 40-4s28 0 39 3l-1 9c-12 2-26 1-39 2s-27 1-38-1z" fill="url(#sass-r)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 56c10-3 24-2 33 0l1 7c-10 2-25 2-34 0z" fill="url(#sass-y)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 67c14-2 32-2 45 0l1 9c-14 2-31 2-46 0z" fill="url(#sass-w)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 80h17l-1 12H40zM64 80h17l-1 12H64zM38 96h19v11H39zM64 96h19l-1 11H64z" fill="url(#sass-b)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>`,
      },
      {
        id: 'nyu',
        label: 'NYU',
        rotation: 0,
        html: '<span>Computer Engineering at NYU, class of 2023. I was lead TA for Computer Architecture.</span>',
        // NYU's official torch-and-NYU mark, unaltered, as white on NYU violet. Source: nyu.edu.
        svg: `<rect x="8" y="6" width="104" height="108" rx="18" fill="#57068c" stroke="#dfe7f0" stroke-width="3.5"/><g color="#fff" transform="translate(8.48 17.44) scale(1.12)"><path d="M72 52H20V0H72V52ZM44.2017 45.9189C44.2594 46.2872 45.0539 46.4606 45.2272 45.9189L47.0472 31.5106H42.6344L44.2089 45.9189H44.2017ZM48.5856 30.4706V28.2894H41.0817V30.4706H48.5856ZM46.4189 27.2206C55.9306 27.5672 56.6094 18.8933 56.6456 15.6506C56.6456 15.4628 56.5517 15.4483 56.5083 15.5783C56.2267 16.2572 54.9917 18.6767 51.5611 20.1428C48.4989 21.4572 46.6572 24.44 46.3322 27.1194C46.3178 27.1844 46.3756 27.2206 46.4189 27.2206ZM45.3717 26.5922C46.8739 19.37 52.7528 19.1967 53.28 17.8244C54.1033 15.6867 52.6011 11.895 52.2183 11.4472C52.1822 11.3967 52.1244 11.4328 52.11 11.4689C51.3156 13.2167 50.0228 14.885 49.0767 15.6506C47.7406 16.7267 42.6417 20.5111 45.2489 26.5922C45.2778 26.6644 45.3572 26.65 45.3717 26.5922ZM44.3317 26.8811C41.1467 20.0778 47.5167 15.6794 48.5567 14.7261C48.7011 14.5961 48.665 14.4661 48.6722 14.3144C48.6722 12.1694 47.4444 8.70278 47.04 8.20444C46.9822 8.125 46.9317 8.16111 46.91 8.24056C46.3683 10.3567 43.465 13.5056 42.88 14.1917C37.9617 20.0417 39.0883 23.6022 44.2233 26.9606C44.2883 27.0039 44.3678 26.9606 44.3317 26.8811ZM42.9089 27.1194C37.5789 23.9417 38.1133 19.3989 40.3233 16.0622C40.3739 15.99 40.3883 15.8744 40.3739 15.7372C40.28 14.9428 39.4133 12.935 39.0522 12.3861C38.9583 12.2489 38.8789 12.2561 38.8717 12.3572C38.8428 13.2672 37.81 15.5422 36.2283 18.1639C34.5456 20.9517 34.5456 27.0039 42.8944 27.2422C42.9739 27.2422 42.9956 27.1628 42.9161 27.1194H42.9089Z" fill="currentColor"/><path d="M20 58H23.5747L31.8265 69.0087V58H35.651V75.8814H32.3563L23.8245 64.5143V75.8814H20V58Z" fill="currentColor"/><path d="M44.352 68.8294L37.5859 58H42.1167L46.3202 65.1788L50.5968 58H54.9984L48.2324 68.7551V75.8814H44.3563V68.8294H44.352Z" fill="currentColor"/><path d="M56.6566 68.2173V58H60.5328V68.1168C60.5328 71.0285 61.9627 72.5369 64.3314 72.5369C66.7002 72.5369 68.13 71.081 68.13 68.2479V58H72.0019V68.0906C72.0019 73.5031 69.0086 76.1612 64.2754 76.1612C59.5422 76.1612 56.6523 73.4812 56.6523 68.2173H56.6566Z" fill="currentColor"/></g>`,
      },
    ],
  },
}

const SPIN = { keyframes: [0, 360].map((r) => ({ transform: `perspective(500px) rotateY(${r}deg)` })), duration: 800 }
const JIG = { keyframes: [0, -10, 8, -5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), duration: 600 }
const BEAT = { keyframes: [1, 1.22, 1, 1.16, 1].map((scale) => ({ transform: `scale(${scale})` })), duration: 900 }
const TRICKS = { asi: SPIN, knight: SPIN, pokeball: SPIN, aws: JIG, nyu: JIG, sass: JIG, hat: JIG, vps: JIG, suitcase: JIG, note: BEAT }

const ToyGroup = ({ side }) => (
  <div data-side-content={side} data-toy-group={side} hidden={side === 'fun'}>
    {SIDE_DATA[side].toys.map((toy) => (
      <button type="button" className={styles.toy} data-toy-id={toy.id} aria-label={toy.label} key={toy.id}>
        <span>
          <svg viewBox="0 0 120 120" aria-hidden="true" dangerouslySetInnerHTML={{ __html: toy.svg }} />
        </span>
      </button>
    ))}
  </div>
)

const AnalyticsBadge = ({ side }) => {
  const colors = side === 'fun'
    ? 'background=6f1d4b&text=ffffff&logo=ffd98a'
    : 'background=0b2445&text=ffffff&logo=dfe7f0'

  return (
    // Required on the Simple Analytics free plan. The href and referrerPolicy identify the badge.
    // eslint-disable-next-line react/jsx-no-target-blank -- noreferrer would override referrerPolicy="origin"
    <a href="https://www.simpleanalytics.com?utm_source=jerryaska.com&utm_content=badge" referrerPolicy="origin" target="_blank" rel="noopener">
      <img
        src={`https://simpleanalyticsbadges.com/jerryaska.com?${colors}&radius=3&counter=false`}
        width="210"
        height="50"
        alt="Simple Analytics"
        loading="lazy"
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
      />
    </a>
  )
}

const IndexPage = () => {
  const pageRef = React.useRef(null)
  const canvasRef = React.useRef(null)
  const marksRef = React.useRef(null)
  const stageRef = React.useRef(null)
  const faceRef = React.useRef(null)
  const captionRef = React.useRef(null)

  React.useEffect(() => {
    const page = pageRef.current
    const canvas = canvasRef.current
    const marks = marksRef.current
    const stage = stageRef.current
    const face = faceRef.current
    const caption = captionRef.current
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

    const listen = (target, event, handler, options) => {
      target.addEventListener(event, handler, options)
      listeners.push(() => target.removeEventListener(event, handler, options))
    }

    const say = (html) => {
      caption.innerHTML = html
      caption.classList.remove(styles.captionIn)
      void caption.offsetWidth
      caption.classList.add(styles.captionIn)
    }

    const pick = (toy) => {
      live = toy
      toys.forEach((candidate) => {
        const selected = candidate === toy
        candidate.element.classList.toggle(styles.activeToy, selected)
        candidate.element.setAttribute('aria-pressed', selected ? 'true' : 'false')
      })
    }

    const rest = () => {
      if (live !== toys[0]) {
        pick(toys[0])
        say(toys[0].html)
      }
    }

    const tap = (toy) => {
      if (live === toy && toy !== toys[0]) {
        rest()
        return
      }
      if (live !== toy) say(toy.html)
      pick(toy)
      const trick = TRICKS[toy.id]
      if (!calm.matches && toy.element.firstElementChild?.animate) {
        toy.element.firstElementChild.animate(trick.keyframes, { duration: trick.duration, easing: 'ease-in-out' })
      }
    }

    const layout = () => {
      if (!toys.length) return
      const toySize = toys[0].element.offsetWidth
      const width = page.clientWidth
      const height = stage.offsetHeight
      originX = width / 2
      originY = height / 2
      radiusY = Math.max(0, height / 2 - toySize / 2 - 10)
      radiusX = Math.max(0, Math.min(width / 2 - toySize / 2 - 10, radiusY * 1.75))
      const portraitSize = Math.max(96, Math.min(
        2 * (radiusY - toySize / 2 - 12),
        2 * (radiusX - toySize / 2 - 12),
        320,
      ) / 1.06)
      page.style.setProperty('--portrait-size', `${portraitSize}px`)
    }

    const home = (toy) => {
      const angle = ring + toy.index * 2 * Math.PI / toys.length + SIDE_DATA[side].start * Math.PI / 180
      return [
        originX + Math.cos(angle) * radiusX,
        originY + Math.sin(angle) * radiusY,
        Math.atan2(Math.cos(angle) * radiusY, -Math.sin(angle) * radiusX) * 180 / Math.PI + 90,
      ]
    }

    const wire = (toy, index) => {
      toy.index = index
      toy.phase = index * 1.7
      toy.held = false
      toy.velocityX = 0
      toy.velocityY = 0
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

    const show = (nextSide) => {
      side = nextSide
      const data = SIDE_DATA[nextSide]
      overToy = false
      ring = 0
      page.dataset.side = nextSide
      face.setAttribute('aria-label', data.flipLabel)
      face.title = data.flipLabel
      marks.replaceChildren()
      page.querySelectorAll('[data-side-content]').forEach((element) => {
        const visible = element.dataset.sideContent === nextSide
        element.hidden = !visible
        if (element.hasAttribute('data-toy-group')) element.setAttribute('aria-hidden', visible ? 'false' : 'true')
      })

      const group = page.querySelector(`[data-toy-group="${nextSide}"]`)
      toys = data.toys.map((definition) => ({
        ...definition,
        element: group.querySelector(`[data-toy-id="${definition.id}"]`),
      }))
      toys.forEach(wire)
      pick(toys[0])
      caption.innerHTML = toys[0].html
      layout()
      toys.forEach((toy) => {
        const [x, y] = home(toy)
        toy.centerX = x
        toy.centerY = y
        toy.angle = toy.rotation
      })
    }

    const flip = async (nextSide) => {
      if (busy || nextSide === side) return
      busy = true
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
        growth = null
      }
    }

    const sizeMark = () => {
      if (!growth) return
      const elapsed = Math.min(1, (performance.now() - growth.startedAt) / 2600)
      const scale = growth.minimum + (1 - growth.minimum) * (1 - (1 - elapsed) ** 1.5)
      growth.element.firstElementChild.style.transform = `scale(${scale * growth.fit})`
      if (elapsed < 1) growth.frame = window.requestAnimationFrame(sizeMark)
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
      rest()
      marks.setPointerCapture(event.pointerId)
      const isFun = side === 'fun'
      const mark = document.createElement('i')
      const nameTop = page.querySelector(`.${styles.name}`).getBoundingClientRect().top
      mark.className = isFun ? styles.star : styles.cloud
      mark.innerHTML = isFun ? createStar() : createCloud()
      mark.style.left = `${event.clientX}px`
      mark.style.top = `${event.clientY}px`
      if (event.clientY > nameTop - 60) mark.style.opacity = isFun ? 0.5 : 0.25
      marks.append(mark)
      if (marks.children.length > (isFun ? 60 : 14)) marks.firstElementChild.remove()
      growth = {
        element: mark,
        startedAt: performance.now(),
        minimum: isFun ? 0.1 : 0.2,
        fit: Math.min(1, page.clientWidth / (isFun ? 500 : 760)),
        frame: 0,
      }
      sizeMark()
    }

    listen(window, 'pointermove', (event) => {
      pointerX = event.clientX / window.innerWidth
      pointerY = event.clientY / window.innerHeight
    })
    listen(window, 'resize', layout)
    listen(window, 'hashchange', () => flip(window.location.hash === '#fun' ? 'fun' : 'work'))
    listen(face, 'click', () => {
      if (!busy) window.location.hash = side === 'fun' ? 'work' : 'fun'
    })
    listen(caption, 'click', async (event) => {
      const button = event.target.closest('[data-copy-code]')
      if (!button) return
      try {
        await navigator.clipboard.writeText('759599715182')
        button.textContent = 'Copied'
      } catch {
        button.textContent = 'Could not copy'
      }
      window.clearTimeout(copyResetTimer)
      copyResetTimer = window.setTimeout(() => {
        if (button.isConnected) button.textContent = 'Copy trainer code'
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
    const funShader = `precision highp float;uniform vec2 r,m;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float cl(vec2 p){vec2 q=vec2(fb(p+t*.012),fb(p+4.7));float b=0.,a=.5;vec2 z=p*1.3+q*1.1+vec2(t*.02,0.);for(int i=0;i<5;i++){b+=a*(1.-abs(2.*n(z)-1.));z=mat2(1.6,1.2,-1.2,1.6)*z+3.1;a*=.5;}return b*.75+fb(p*.8+vec2(t*.015,2.))*1.15;}
void main(){vec2 u=gl_FragCoord.xy/r;float y=1.-u.y;vec2 p=vec2(u.x*r.x/r.y,u.y);vec2 q=p+(m-.5)*vec2(.05,-.03);
vec3 c=mix(vec3(.95,.29,.28),vec3(1.,.52,.47),smoothstep(0.,.34,y));
c=mix(c,vec3(.89,.26,.39),smoothstep(.36,.6,y));c=mix(c,vec3(.64,.15,.35),smoothstep(.6,.8,y));c=mix(c,vec3(.5,.12,.32),smoothstep(.8,1.,y));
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
gl_FragColor=vec4(c,1.);}`
    const workShader = [
      ['vec3(.95,.29,.28)', 'vec3(.13,.38,.68)'],
      ['vec3(1.,.52,.47)', 'vec3(.40,.66,.89)'],
      ['vec3(.89,.26,.39)', 'vec3(.20,.46,.74)'],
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
      const key = `${side}-${width}-${height}`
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
      gl.uniform2f(current.resolution, width, height)
      gl.uniform2f(current.mouse, calm.matches ? 0.5 : smoothedX, calm.matches ? 0.5 : smoothedY)
      gl.uniform1f(current.time, calm.matches ? 20 : 20 + time)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const step = (now) => {
      const delta = Math.min(0.033, (now - lastFrame) / 1000)
      lastFrame = now
      const time = now / 1000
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
      drop()
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(copyResetTimer)
      listeners.forEach((remove) => remove())
      page.getAnimations().forEach((animation) => animation.cancel())
      page.querySelectorAll(`.${styles.toy}`).forEach((element) => {
        element.getAnimations().forEach((animation) => animation.cancel())
      })
    }
  }, [])

  return (
    <div className={styles.page} data-side="work" ref={pageRef}>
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
      <div className={styles.marks} aria-hidden="true" ref={marksRef} />

      <main className={styles.main}>
        <div className={styles.stage} ref={stageRef}>
          <button type="button" className={styles.face} aria-label="Flip to the fun side" title="Flip to the fun side" ref={faceRef}>
            <img src="/images/homepage/back.jpg" alt="Jerry in a blue polo, professional portrait" data-side-content="work" draggable="false" />
            <img src="/images/homepage/hat.jpg" alt="Jerry laughing in a black cap with a gold 3 and an Acid Rap hoodie" data-side-content="fun" draggable="false" hidden />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.flipIcon} aria-hidden="true">
              <path d="M20 11a8 8 0 0 0-14-4l-3 3M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6" />
            </svg>
          </button>
        </div>

        <div className={styles.details}>
          <h1 className={styles.name}>Jerry Aska</h1>
          <div className={styles.caption} aria-live="polite" ref={captionRef}>
            <span>Engineer at Air Space Intelligence in Boston since 2026.</span>
            <a href="https://www.airspace-intelligence.com/">What we do</a>
          </div>
          <footer className={styles.homeFooter}>
            <div className={styles.footerGroup} data-side-content="work">
              <Link to="/about/">About</Link><Link to="/resume/">Resume</Link><a href="https://www.linkedin.com/in/jerry-aska/">LinkedIn</a><a href="https://github.com/Aska-from-Antigua/">GitHub</a><AnalyticsBadge side="work" />
            </div>
            <div className={styles.footerGroup} data-side-content="fun" hidden>
              <Link to="/about/">About</Link><Link to="/media/">Media</Link><a href="https://www.instagram.com/challen_jerr">Instagram</a><AnalyticsBadge side="fun" />
            </div>
          </footer>
        </div>
      </main>

      <ToyGroup side="work" />
      <ToyGroup side="fun" />
    </div>
  )
}

export const Head = () => (
  <>
    <Seo pathname="/" />
    <link rel="preload" href="/fonts/rubik-500.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" href="/fonts/rubik-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
  </>
)

export default IndexPage

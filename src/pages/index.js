import * as React from 'react'
import { Link, navigate } from 'gatsby'
import Seo from '../components/seo'
import AnalyticsBadge from '../components/analyticsBadge'
import { SIDE_DATA } from '../data/sides'
import * as styles from './index.module.css'

const SPIN = { keyframes: [0, 360].map((r) => ({ transform: `perspective(500px) rotateY(${r}deg)` })), duration: 800 }
const JIG = { keyframes: [0, -10, 8, -5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), duration: 600 }
const BEAT = { keyframes: [1, 1.22, 1, 1.16, 1].map((scale) => ({ transform: `scale(${scale})` })), duration: 900 }
const TRICKS = { asi: SPIN, knight: SPIN, pokeball: SPIN, aws: JIG, nyu: JIG, sass: JIG, hat: JIG, vps: JIG, suitcase: JIG, note: BEAT }

// The caption always starts with the icon it belongs to, so a tap visibly lands there.
// A caption with somewhere to go is one big link, ending in an arrow.
const captionHtml = (toy) => {
  const icon = `<i class="${styles.captionIcon}" aria-hidden="true"><svg viewBox="0 0 120 120">${toy.svg}</svg></i>`
  if (!toy.href) return icon + toy.html
  const cta = toy.cta ? `<b class="${styles.cta}">${toy.cta}<em aria-hidden="true">→</em></b>` : '<em class="' + styles.arrow + '" aria-hidden="true">→</em>'
  return `<a class="${styles.captionLink}" href="${toy.href}">${icon}${toy.html}${cta}</a>`
}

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


const IndexPage = () => {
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
    let lastHint = 0
    let flippedOnce = false

    const listen = (target, event, handler, options) => {
      target.addEventListener(event, handler, options)
      listeners.push(() => target.removeEventListener(event, handler, options))
    }

    // Send a copy of the tapped icon down to the caption, then pop the new line in.
    const fly = (toy) => {
      const target = caption.querySelector(`.${styles.captionIcon}`)
      if (calm.matches || !target || !toy.element.animate) return
      const from = toy.element.getBoundingClientRect()
      const to = target.getBoundingClientRect()
      const ghost = document.createElement('i')
      ghost.className = styles.ghost
      ghost.setAttribute('aria-hidden', 'true')
      ghost.innerHTML = `<svg viewBox="0 0 120 120">${toy.svg}</svg>`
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

    const rest = () => {
      if (live !== toys[0]) {
        pick(toys[0])
        say(toys[0])
      }
    }

    const tap = (toy) => {
      if (live === toy && toy !== toys[0]) {
        rest()
        return
      }
      if (live !== toy) say(toy)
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
      caption.innerHTML = captionHtml(toys[0])
      peek.src = SIDE_DATA[nextSide === 'fun' ? 'work' : 'fun'].photo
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
      lastActive = event.timeStamp
    })
    listen(window, 'pointerdown', (event) => { lastActive = event.timeStamp })
    listen(window, 'keydown', (event) => { lastActive = event.timeStamp })
    listen(window, 'resize', layout)
    listen(window, 'hashchange', () => flip(window.location.hash === '#fun' ? 'fun' : 'work'))
    listen(face, 'click', () => {
      flippedOnce = true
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
      // Until someone flips the photo, it peeks at its other side now and then while the page sits idle.
      if (!flippedOnce && !busy && !calm.matches && now - lastActive > 3500 && now - lastHint > 7000) {
        lastHint = now
        face.classList.remove(styles.hint)
        void face.offsetWidth
        face.classList.add(styles.hint)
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
            <img className={styles.peek} src={SIDE_DATA.fun.photo} alt="" draggable="false" ref={peekRef} />
            <img src="/images/homepage/back.jpg" alt="Jerry in a blue polo, professional portrait" data-side-content="work" draggable="false" />
            <img src="/images/homepage/hat.jpg" alt="Jerry laughing in a black cap with a gold 3 and an Acid Rap hoodie" data-side-content="fun" draggable="false" hidden />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.flipIcon} aria-hidden="true">
              <path d="M20 11a8 8 0 0 0-14-4l-3 3M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6" />
            </svg>
          </button>
        </div>

        <div className={styles.details}>
          <h1 className={styles.name}>Jerry Aska</h1>
          <div className={styles.caption} aria-live="polite" ref={captionRef} dangerouslySetInnerHTML={{ __html: captionHtml(SIDE_DATA.work.toys[0]) }} />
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
    <link rel="preload" href="/fonts/rubik-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
  </>
)

export default IndexPage

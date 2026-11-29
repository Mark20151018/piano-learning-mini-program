import './piano.css'

/* ------------------------------------------------------------------ */
/* 音阶表：一个八度（C4 ~ C5），key 为电脑键盘映射                      */
/* ------------------------------------------------------------------ */
const NOTES = [
  { name: 'C4', label: 'C', keyboard: 'a', freq: 261.63 },
  { name: 'D4', label: 'D', keyboard: 's', freq: 293.66 },
  { name: 'E4', label: 'E', keyboard: 'd', freq: 329.63 },
  { name: 'F4', label: 'F', keyboard: 'f', freq: 349.23 },
  { name: 'G4', label: 'G', keyboard: 'g', freq: 392.0 },
  { name: 'A4', label: 'A', keyboard: 'h', freq: 440.0 },
  { name: 'B4', label: 'B', keyboard: 'j', freq: 493.88 },
  { name: 'C5', label: 'C', keyboard: 'k', freq: 523.25 },
]

/* ------------------------------------------------------------------ */
/* 音频引擎                                                            */
/* ------------------------------------------------------------------ */
let audioCtx = null

function getAudioContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

function playFrequency(freq, when = 0, duration = 1.1) {
  const ctx = getAudioContext()
  const start = ctx.currentTime + when

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, start)

  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.28, start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.05)
}

/* ------------------------------------------------------------------ */
/* 键盘渲染                                                            */
/* ------------------------------------------------------------------ */
const pianoEl = document.querySelector('#piano')
const statusEl = document.querySelector('#status')
const keyButtons = []

NOTES.forEach((note, index) => {
  const key = document.createElement('button')
  key.type = 'button'
  key.className = 'key'
  key.dataset.index = String(index)
  key.setAttribute('aria-label', `${note.name}，键盘 ${note.keyboard.toUpperCase()}`)
  key.innerHTML = `
    <span class="key-name">${note.label}${note.name.endsWith('5') ? '⁵' : '⁴'}</span>
    <span class="key-hint">${note.keyboard.toUpperCase()}</span>
  `
  key.addEventListener('click', () => {
    trigger(index)
  })
  pianoEl.appendChild(key)
  keyButtons.push(key)
})

function flash(index) {
  const key = keyButtons[index]
  if (!key) return
  key.classList.add('active')
  window.clearTimeout(key._timer)
  key._timer = window.setTimeout(() => key.classList.remove('active'), 160)
}

function trigger(index) {
  const note = NOTES[index]
  if (!note) return
  playFrequency(note.freq)
  flash(index)
  statusEl.textContent = `正在弹奏 ${note.name}`
}

/* ------------------------------------------------------------------ */
/* 电脑键盘映射                                                        */
/* ------------------------------------------------------------------ */
const keyMap = new Map(NOTES.map((note, index) => [note.keyboard, index]))

window.addEventListener('keydown', (event) => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
  const tag = document.activeElement?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA') return

  const index = keyMap.get(event.key.toLowerCase())
  if (index === undefined) return
  event.preventDefault()
  trigger(index)
})

/* ------------------------------------------------------------------ */
/* 示范曲目：《小星星》                                                */
/* ------------------------------------------------------------------ */
const TWINKLE = ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4']

const demoBtn = document.querySelector('#demo-btn')
let demoTimer = null

demoBtn.addEventListener('click', () => {
  if (demoTimer) return

  demoBtn.disabled = true
  statusEl.textContent = '♪ 正在播放《小星星》'

  const beat = 520
  TWINKLE.forEach((name, i) => {
    const index = NOTES.findIndex((n) => n.name === name)
    if (index < 0) return
    demoTimer = window.setTimeout(() => {
      playFrequency(NOTES[index].freq, 0, 0.8)
      flash(index)
      statusEl.textContent = `♪ 正在播放《小星星》 ${i + 1}/${TWINKLE.length}`

      if (i === TWINKLE.length - 1) {
        window.setTimeout(() => {
          demoTimer = null
          demoBtn.disabled = false
          statusEl.textContent = '弹得不错，再来一次？'
        }, beat)
      }
    }, i * beat)
  })
})

/* ------------------------------------------------------------------ */
/* 年份 与 明暗主题                                                    */
/* ------------------------------------------------------------------ */
document.querySelector('#year').textContent = String(new Date().getFullYear())

const themeToggle = document.querySelector('#theme-toggle')
const root = document.documentElement

const savedTheme = localStorage.getItem('theme')
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.dataset.theme = savedTheme
}

function syncThemeIcon() {
  themeToggle.textContent = root.dataset.theme === 'light' ? '☀️' : '🌙'
}

themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = next
  localStorage.setItem('theme', next)
  syncThemeIcon()
})

syncThemeIcon()

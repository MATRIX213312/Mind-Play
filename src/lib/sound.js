let ctx = null
let muted = false

try {
  muted = localStorage.getItem('mp_muted') === '1'
} catch {
  /* ignore */
}

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, duration = 0.12, type = 'sine', volume = 0.12, when = 0, slideTo = null) {
  if (muted) return
  const ac = ensureCtx()
  if (!ac) return
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, ac.currentTime + when)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + when + duration)
  gain.gain.setValueAtTime(0, ac.currentTime + when)
  gain.gain.linearRampToValueAtTime(volume, ac.currentTime + when + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + duration)
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.start(ac.currentTime + when)
  osc.stop(ac.currentTime + when + duration + 0.05)
}

export const sound = {
  get muted() {
    return muted
  },
  toggle() {
    muted = !muted
    try {
      localStorage.setItem('mp_muted', muted ? '1' : '0')
    } catch {
      /* ignore */
    }
    if (!muted) this.click()
    return muted
  },
  click() {
    tone(620, 0.06, 'triangle', 0.06)
  },
  hover() {
    tone(440, 0.03, 'sine', 0.02)
  },
  correct() {
    tone(523, 0.12, 'triangle', 0.12)
    tone(659, 0.12, 'triangle', 0.12, 0.11)
    tone(784, 0.18, 'triangle', 0.12, 0.22)
  },
  wrong() {
    tone(220, 0.22, 'sawtooth', 0.09, 0, 160)
    tone(160, 0.28, 'sawtooth', 0.07, 0.05, 120)
  },
  tick() {
    tone(1000, 0.03, 'square', 0.03)
  },
  win() {
    ;[523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, i * 0.14))
  },
  lose() {
    tone(392, 0.18, 'triangle', 0.1, 0)
    tone(330, 0.2, 'triangle', 0.1, 0.18)
    tone(262, 0.34, 'triangle', 0.1, 0.36)
  },
  coin() {
    tone(988, 0.07, 'square', 0.05)
    tone(1319, 0.16, 'square', 0.05, 0.07)
  },
  notify() {
    tone(880, 0.09, 'sine', 0.07)
    tone(1175, 0.14, 'sine', 0.07, 0.1)
  },
  error() {
    tone(180, 0.14, 'square', 0.05)
  },
}

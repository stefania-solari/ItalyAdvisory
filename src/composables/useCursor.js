import { onMounted, onUnmounted, ref } from 'vue'

export function useCursor() {
  const isPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!isPointer) return

  let mx = window.innerWidth / 2, my = window.innerHeight / 2
  let rx = mx, ry = my
  let raf = null

  function moveCursor(e) {
    mx = e.clientX; my = e.clientY
    const cur = document.getElementById('ipa-cursor')
    if (cur) { cur.style.left = mx + 'px'; cur.style.top = my + 'px' }
  }

  function animRing() {
    rx += (mx - rx) * .1; ry += (my - ry) * .1
    const ring = document.getElementById('ipa-cursor-ring')
    if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px' }
    raf = requestAnimationFrame(animRing)
  }

  onMounted(() => {
    document.addEventListener('mousemove', moveCursor)
    animRing()
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cur-hov'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hov'))
    })
  })
  onUnmounted(() => {
    document.removeEventListener('mousemove', moveCursor)
    if (raf) cancelAnimationFrame(raf)
  })
}

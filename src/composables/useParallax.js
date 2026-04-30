import { onMounted, onUnmounted } from 'vue'

export function useParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let raf = null

  function tick() {
    raf = null
    if (prefersReduced) return
    document.querySelectorAll('.c-parallax-img').forEach(img => {
      const wrap = img.parentElement
      if (!wrap) return
      const rect = wrap.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const pct = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      img.style.transform = `translateY(${pct * 6}%)`
    })
  }

  function onScroll() {
    if (!raf) raf = requestAnimationFrame(tick)
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    tick()
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    if (raf) cancelAnimationFrame(raf)
  })
}

export function useReveal() {
  let observer = null

  onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'))
      return
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0.08 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
  })

  onUnmounted(() => { if (observer) observer.disconnect() })
}

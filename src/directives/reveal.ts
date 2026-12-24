import type { Directive } from 'vue'

type RevealElement = HTMLElement & {
  _revealObserver?: IntersectionObserver
}

export const vReveal: Directive<RevealElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal')

    if (binding.value) {
      el.style.transitionDelay = `${binding.value}ms`
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            obs.unobserve(el)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(el)
    el._revealObserver = observer
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}
import { useLayoutEffect } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const REVEAL_THRESHOLD = 0.12
const REVEAL_ROOT_MARGIN = '0px 0px -24px 0px'

let sharedObserver = null
let activeElementCount = 0
let motionMediaQuery = null
let motionListenerAttached = false
const observedElements = new Set()

function isReducedMotionPreferred() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

function revealImmediatelyAndCleanup() {
  if (typeof document !== 'undefined') {
    delete document.documentElement.dataset.revealReady
  }

  observedElements.forEach((element) => {
    element.dataset.revealed = 'true'
    if (sharedObserver) {
      sharedObserver.unobserve(element)
    }
  })
  observedElements.clear()
  activeElementCount = 0

  if (sharedObserver) {
    sharedObserver.disconnect()
    sharedObserver = null
  }
}

function handleMotionPreferenceChange(event) {
  if (event.matches) {
    revealImmediatelyAndCleanup()
  }
}

function ensureMotionListener() {
  if (motionListenerAttached || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return
  }

  motionMediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
  if (typeof motionMediaQuery.addEventListener === 'function') {
    motionMediaQuery.addEventListener('change', handleMotionPreferenceChange)
    motionListenerAttached = true
  } else if (typeof motionMediaQuery.addListener === 'function') {
    motionMediaQuery.addListener(handleMotionPreferenceChange)
    motionListenerAttached = true
  }
}

function getSharedObserver() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null
  }

  if (isReducedMotionPreferred()) {
    delete document.documentElement.dataset.revealReady
    return null
  }

  if (typeof window.IntersectionObserver !== 'function') {
    return null
  }

  ensureMotionListener()

  if (!sharedObserver) {
    sharedObserver = new window.IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          const isAboveViewport = entry.rootBounds
            ? entry.boundingClientRect.top < entry.rootBounds.top
            : entry.boundingClientRect.bottom <= 0

          if (entry.isIntersecting || isAboveViewport) {
            const target = entry.target
            target.dataset.revealed = 'true'
            observerInstance.unobserve(target)
            observedElements.delete(target)
          }
        })
      },
      {
        threshold: REVEAL_THRESHOLD,
        rootMargin: REVEAL_ROOT_MARGIN,
      },
    )
  }

  document.documentElement.dataset.revealReady = 'true'
  return sharedObserver
}

/**
 * Registers a DOM element with a shared singleton IntersectionObserver
 * for one-time progressive scroll reveals without React state re-renders.
 */
export function useScrollReveal(ref) {
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) {
      return undefined
    }

    if (element.dataset.revealed === 'true') {
      return undefined
    }

    let observer
    try {
      observer = getSharedObserver()
    } catch {
      delete document.documentElement.dataset.revealReady
      return undefined
    }

    if (!observer) {
      return undefined
    }

    activeElementCount += 1
    observedElements.add(element)
    observer.observe(element)

    return () => {
      observedElements.delete(element)
      if (sharedObserver) {
        sharedObserver.unobserve(element)
      }
      activeElementCount = Math.max(0, activeElementCount - 1)
      if (activeElementCount === 0 && sharedObserver) {
        sharedObserver.disconnect()
        sharedObserver = null
      }
    }
  }, [ref])
}

import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

/**
 * Progressive-enhancement fade-up wrapper backed by a shared IntersectionObserver.
 * Keeps content visible by default if JS/IntersectionObserver is unavailable or
 * when prefers-reduced-motion is enabled.
 */
export default function ScrollReveal({
  as = 'div',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const elementRef = useRef(null)
  useScrollReveal(elementRef)

  const Component = as
  const mergedClassName = className ? `reveal-item ${className}` : 'reveal-item'
  const mergedStyle =
    delay > 0
      ? { ...style, transitionDelay: `${delay}ms` }
      : style

  return (
    <Component
      ref={elementRef}
      className={mergedClassName}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Component>
  )
}

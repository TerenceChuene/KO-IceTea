import { useLayoutEffect, useRef, useState } from 'react'

const DEFAULT_OPTIONS = {
  threshold: 0.16,
  rootMargin: '0px 0px -10% 0px',
}

function isReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function useInView(once) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    if (isReducedMotion()) {
      setVisible(true)
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      setVisible(true)
      if (once) return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        if (once) observer.unobserve(el)
      } else if (!once) {
        setVisible(false)
      }
    }, DEFAULT_OPTIONS)

    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  return { ref, visible }
}

export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  variant = 'up',
  delay = 0,
  once = false,
  style,
  ...props
}) {
  const { ref, visible } = useInView(once)

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? 'is-in' : 'is-out'}${className ? ` ${className}` : ''}`}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export function RevealGroup({
  as: Tag = 'div',
  children,
  className = '',
  stagger = 80,
  once = false,
  ...props
}) {
  const { ref, visible } = useInView(once)

  return (
    <Tag
      ref={ref}
      className={`reveal-group${visible ? ' is-in' : ' is-out'}${className ? ` ${className}` : ''}`}
      style={{ '--reveal-stagger': `${stagger}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}

import { useRef, useState, type ReactNode, type MouseEvent } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  href?: string
  onClick?: (e: MouseEvent<HTMLElement>) => void
  cursorLabel?: string
  type?: 'button' | 'submit' | 'reset'
  target?: string
  rel?: string
  disabled?: boolean
  ariaLabel?: string
}

export default function MagneticButton({
  children,
  className = '',
  strength = 0.24,
  href,
  onClick,
  cursorLabel,
  type = 'button',
  target,
  rel,
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (disabled || !ref.current) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = ref.current.getBoundingClientRect()
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * strength,
      y: (e.clientY - (rect.top + rect.height / 2)) * strength,
    })
  }

  const handleLeave = () => setOffset({ x: 0, y: 0 })

  const outerStyle = {
    transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 0.12s cubic-bezier(0.22, 1, 0.36, 1)',
  }

  const innerStyle = {
    transform: `translate3d(${(offset.x * 0.3).toFixed(2)}px, ${(offset.y * 0.3).toFixed(2)}px, 0)`,
    transition: outerStyle.transition,
  }

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={outerStyle}
        data-cursor={cursorLabel}
        className={`inline-flex items-center justify-center will-change-transform ${className}`}
      >
        <span style={innerStyle} className="inline-flex items-center gap-2 will-change-transform">
          {children}
        </span>
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={outerStyle}
      data-cursor={cursorLabel}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
    >
      <span style={innerStyle} className="inline-flex items-center gap-2 will-change-transform">
        {children}
      </span>
    </button>
  )
}

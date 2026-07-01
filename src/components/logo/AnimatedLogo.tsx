import { useEffect, useRef } from 'react'
import { animate, createTimeline, svg } from 'animejs'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'

interface AnimatedLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero'
  showSubtitle?: boolean
  showTagline?: boolean
  className?: string
  interactive?: boolean
}

const SIZES = {
  sm: { width: 200, textSize: 28, subSize: 8 },
  md: { width: 320, textSize: 42, subSize: 10 },
  lg: { width: 480, textSize: 64, subSize: 12 },
  hero: { width: 640, textSize: 88, subSize: 14 },
}

const ARC_PATHS = [
  'M 120 180 Q 200 80 320 120 T 520 100',
  'M 80 220 Q 180 140 300 180 T 480 160',
  'M 160 260 Q 240 180 380 200 T 560 220',
  'M 100 300 Q 220 220 340 260 T 500 240',
  'M 200 140 Q 280 60 400 100 T 540 80',
  'M 140 200 Q 260 120 360 160 T 500 140',
]

const NODES = [
  { cx: 120, cy: 180 },
  { cx: 320, cy: 120 },
  { cx: 520, cy: 100 },
  { cx: 300, cy: 180 },
  { cx: 480, cy: 160 },
  { cx: 380, cy: 200 },
  { cx: 200, cy: 140 },
  { cx: 400, cy: 100 },
  { cx: 160, cy: 260 },
  { cx: 500, cy: 240 },
]

export function AnimatedLogo({
  size = 'md',
  className,
  interactive = true,
}: AnimatedLogoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const dims = SIZES[size]
  const { dir, language } = useLanguage()
  const logoText = language === 'ar' ? "أفق" : "OFUQ"
  useEffect(() => {
    const container = containerRef.current
    const svgEl = svgRef.current
    if (!container || !svgEl) return

    const drawables = svg.createDrawable('.logo-arc')
    const nodeEls = svgEl.querySelectorAll('.logo-node')
    const textEl = svgEl.querySelector('.logo-text')
    const ringEl = svgEl.querySelector('.logo-ring')
    const gatewayEl = svgEl.querySelector('.logo-gateway')

    const tl = createTimeline({ defaults: { ease: 'inOutSine' } })

    tl.add(drawables, {
      draw: ['0 0', '0 1'],
      duration: 2800,
      delay: (_el: SVGPathElement, i: number) => i * 180,
      ease: 'inOutQuad',
    })

    tl.add(
      nodeEls,
      {
        scale: [0, 1],
        opacity: [0, 1],
        duration: 600,
        delay: (_el: Element, i: number) => i * 80,
        ease: 'outElastic(1, .6)',
      },
      '-=1800'
    )

    if (textEl) {
      tl.add(
        textEl,
        {
          opacity: [0, 1],
          translateY: [12, 0],
          duration: 1200,
          ease: 'outExpo',
        },
        '-=2200'
      )
    }

    if (ringEl) {
      tl.add(
        ringEl,
        {
          strokeDashoffset: [400, 0],
          opacity: [0, 0.6],
          duration: 2000,
          ease: 'inOutSine',
        },
        0
      )
    }

    if (gatewayEl) {
      tl.add(
        gatewayEl,
        {
          opacity: [0, 1],
          scale: [0.8, 1],
          duration: 1400,
          ease: 'outExpo',
        },
        '-=1600'
      )
    }

    const pulseLoop = animate(nodeEls, {
      opacity: [0.5, 1, 0.5],
      duration: 3000,
      delay: (_el: Element, i: number) => i * 200,
      loop: true,
      ease: 'inOutSine',
    })

    const ringLoop = ringEl
      ? animate(ringEl, {
          rotate: 360,
          duration: 60000,
          loop: true,
          ease: 'linear',
        })
      : null

    if (interactive) {
      const onMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        animate(svgEl, {
          rotateY: x * 8,
          rotateX: -y * 8,
          duration: 400,
          ease: 'outQuad',
        })
      }
      const onLeave = () => {
        animate(svgEl, {
          rotateY: 0,
          rotateX: 0,
          duration: 600,
          ease: 'outExpo',
        })
      }
      container.addEventListener('mousemove', onMove)
      container.addEventListener('mouseleave', onLeave)
      return () => {
        container.removeEventListener('mousemove', onMove)
        container.removeEventListener('mouseleave', onLeave)
        tl.pause()
        pulseLoop.pause()
        ringLoop?.pause()
      }
    }

    return () => {
      tl.pause()
      pulseLoop.pause()
      ringLoop?.pause()
    }
  }, [interactive, size])

  return (
    <div
      ref={containerRef}
      className={cn('relative flex flex-col items-center select-none', className)}
      style={{ perspective: '1000px' }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 640 400"
        width={dims.width}
        height={dims.width * 0.625}
        className="overflow-visible"
        aria-label="OFUQ Logo"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A7B3C" />
            <stop offset="35%" stopColor="#C9A962" />
            <stop offset="65%" stopColor="#E8D5A3" />
            <stop offset="100%" stopColor="#C9A962" />
          </linearGradient>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A962" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#C9A962" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#C9A962" stopOpacity="0.1" />
          </linearGradient>
          <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C9A962" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#C9A962" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#C9A962" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="320" cy="200" rx="280" ry="160" fill="url(#auraGrad)" className="logo-aura" />

        <g opacity="0.15" stroke="#C9A962" strokeWidth="0.5" fill="none">
          <ellipse cx="320" cy="200" rx="260" ry="140" />
          <ellipse cx="320" cy="200" rx="200" ry="100" />
          <ellipse cx="320" cy="200" rx="140" ry="70" />
        </g>

        <g className="logo-map" opacity="0.12" stroke="#C9A962" strokeWidth="0.8" fill="none">
          <path d="M 180 160 Q 220 140 260 150 T 340 145 T 420 155 T 480 140" />
          <path d="M 160 200 Q 240 185 320 195 T 460 185" />
          <path d="M 200 240 Q 280 225 360 235 T 440 228" />
          <path d="M 140 180 Q 200 170 280 175 T 400 168 T 500 175" />
        </g>

        {ARC_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            className="logo-arc"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ))}

        {NODES.map((node, i) => (
          <g key={i} className="logo-node" style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}>
            <circle cx={node.cx} cy={node.cy} r="6" fill="#C9A962" opacity="0.15" filter="url(#softGlow)" />
            <circle cx={node.cx} cy={node.cy} r="2.5" fill="#C9A962" />
          </g>
        ))}

        <circle
          className="logo-ring"
          cx="320"
          cy="200"
          r="90"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          opacity="0"
          style={{ transformOrigin: '320px 200px' }}
        />

        <g className="logo-gateway" opacity="0" style={{ transformOrigin: '320px 200px' }}>
          <path
            d="M 320 155 L 345 200 L 320 245 L 295 200 Z"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="1"
            opacity="0.4"
          />
          <circle cx="320" cy="200" r="4" fill="#C9A962" opacity="0.6" filter="url(#goldGlow)" />
        </g>

        <text
          className="logo-text"
          x="320"
          y="210"
          textAnchor="middle"
          fontFamily={language === 'ar' ? 'Aref Ruqaa, serif' : 'Outfit, sans-serif'}
          fontSize={dims.textSize}
          fontWeight="700"
          letterSpacing={language === 'ar' ? '0.05em' : '0.15em'}
          fill="url(#goldGrad)"
          filter="url(#goldGlow)"
          opacity="0"
        >
          {logoText}
        </text>
      </svg>
    </div>
  )
}

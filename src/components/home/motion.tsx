'use client'

import { LazyMotion, m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

const loadFeatures = () => import('./features').then((r) => r.default)

/** Hareket özelliklerini gerektiğinde (ilk boyamadan sonra) yükler. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>
}

/** Görünüme girince yumuşakça belirir. Azaltılmış harekette doğrudan görünür. */
export function Reveal({ children, delay = 0, y = 28, x = 0, className }: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </m.div>
  )
}

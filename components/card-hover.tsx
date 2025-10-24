"use client"

import type { ReactNode } from "react"

interface CardHoverProps {
  children: ReactNode
  className?: string
}

export function CardHover({ children, className = "" }: CardHoverProps) {
  return (
    <div className={`transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  )
}

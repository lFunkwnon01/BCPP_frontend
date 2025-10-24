"use client"

import type React from "react"

import dynamic from "next/dynamic"
import { SkeletonCard } from "@/components/loading-skeleton"
import type { ReactNode } from "react"

interface DynamicSectionProps {
  component: React.ComponentType<any>
  props?: Record<string, any>
  fallback?: ReactNode
}

export function DynamicSection({ component: Component, props = {}, fallback }: DynamicSectionProps) {
  const DynamicComponent = dynamic(() => Promise.resolve(Component), {
    loading: () => fallback || <SkeletonCard />,
    ssr: false,
  })

  return <DynamicComponent {...props} />
}

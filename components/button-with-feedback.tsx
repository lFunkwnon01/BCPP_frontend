"use client"

import { Button } from "@/components/ui/button"
import { type ReactNode, useState } from "react"
import { Check } from "lucide-react"

interface ButtonWithFeedbackProps {
  children: ReactNode
  onClick?: () => void | Promise<void>
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  showFeedback?: boolean
  feedbackText?: string
  className?: string
  disabled?: boolean
}

export function ButtonWithFeedback({
  children,
  onClick,
  variant = "default",
  size = "md",
  showFeedback = true,
  feedbackText = "¡Listo!",
  className = "",
  disabled = false,
}: ButtonWithFeedbackProps) {
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = async () => {
    if (onClick) {
      await onClick()
    }
    if (showFeedback) {
      setIsClicked(true)
      setTimeout(() => setIsClicked(false), 2000)
    }
  }

  return (
    <Button
      onClick={handleClick}
      variant={variant}
      size={size}
      disabled={disabled}
      className={`transition-all duration-300 ${isClicked ? "bg-verde" : ""} ${className}`}
    >
      {isClicked ? (
        <>
          <Check className="w-4 h-4 mr-2" />
          {feedbackText}
        </>
      ) : (
        children
      )}
    </Button>
  )
}

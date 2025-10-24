interface PlanBadgeProps {
  text: string
  variant?: "recommended" | "popular" | "default"
}

export function PlanBadge({ text, variant = "default" }: PlanBadgeProps) {
  const styles = {
    recommended: "bg-rojo text-white",
    popular: "bg-verde text-white",
    default: "bg-gray-200 text-gray-700",
  }

  return <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${styles[variant]}`}>{text}</span>
}

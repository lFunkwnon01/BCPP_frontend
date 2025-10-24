import { Check, Lock } from "lucide-react"

interface BenefitBadgeProps {
  included: boolean
  label?: string
}

export function BenefitBadge({ included, label }: BenefitBadgeProps) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-md ${
        included ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-400"
      }`}
      aria-label={label ? `${label}: ${included ? "incluido" : "no incluido"}` : undefined}
    >
      {included ? <Check className="w-4 h-4" aria-hidden="true" /> : <Lock className="w-4 h-4" aria-hidden="true" />}
      <span className="text-xs font-medium">{included ? "Incluido" : "No incluido"}</span>
    </div>
  )
}

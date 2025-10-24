interface EstimatedValueProps {
  basePrice: number
  benefitsCount: number
  estimatedValue: number
}

export function EstimatedValue({ basePrice, benefitsCount, estimatedValue }: EstimatedValueProps) {
  const savings = estimatedValue - basePrice

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
      <p className="text-xs text-gray-600">Valor estimado anual de beneficios</p>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-navy">${estimatedValue}</span>
        <span className="text-xs text-gray-500">vs ${basePrice} de inversión</span>
      </div>
      <p className="text-xs text-green-700 font-medium">Ahorro estimado: ${savings}</p>
      <p className="text-xs text-gray-600">{benefitsCount} beneficios incluidos</p>
    </div>
  )
}

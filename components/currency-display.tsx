'use client'

import React from 'react'
import { useCurrency } from '@/context/CurrencyContext'

function CurrencyDisplay({
  price,
  className,
}: {
  price: number
  className: string
}) {
  const { formatCurrency } = useCurrency()
  return (
    <span className={`${className}`}>
      {/* FCFA{" "} */}
      {formatCurrency(price)}
    </span>
  )
}

export default CurrencyDisplay

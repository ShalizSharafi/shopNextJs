import React from 'react'
import { Info } from 'lucide-react'

//   {/* //afterpay calculation */}
export default function AfterPay({amount}) {
  return (
      <p className="mt-3 flex flex-wrap items-center gap-1 text-xs">
        or 4 interest-free payments of{" "}
        <strong>
          €{(amount / 100 / 4).toFixed(2)}
        </strong>{" "}
        with <strong className="text-sm text-black">Afterpay</strong>

        <Info aria-hidden="true" className="size-3.5" />
      </p>
  )
}

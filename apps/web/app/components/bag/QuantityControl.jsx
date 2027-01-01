'use client'
import React from 'react'
import { useDispatch } from "react-redux";
import { Minus, Plus } from "lucide-react";
import { increaseQuantity, decreaseQuantity } from '@/lib/store/cartSlice';

export default function QuantityControl({quantity,variantId}) {
       const dispatch = useDispatch();
  return (
    <div className="mt-3 inline-flex items-center gap-6 rounded-full border border-current px-2.5 py-2 text-sm">
          <button
            type="button"
           onClick={() => dispatch(decreaseQuantity(variantId))}
            aria-label="Decrease quantity"
            className="rounded-full cursor-pointer bg-[#85827d] p-0.5 text-white"
          >
            <Minus aria-hidden="true" className="size-3" strokeWidth={4} />
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={() => dispatch(increaseQuantity(variantId))}
            aria-label="Increase quantity"
            className="rounded-full cursor-pointer bg-[#85827d] p-0.5 text-white"
          >
            <Plus aria-hidden="true" className="size-3" strokeWidth={4} />
          </button>
        </div>
  )
}

'use client';

import { useSelector } from "react-redux";

const solid = "rounded-full bg-[#67645f] uppercase text-white";

export default function BagSummary() {
       const items = useSelector((state) => state.cart.items);

        const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
         0
        );

        const formattedSubtotal = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: items[0]?.currency || "EUR",
}).format(subtotal / 100);
  return(
        <section aria-label="Order summary" className="pt-5">
      <div className="flex justify-between text-lg">
        <span>subtotal</span>
        <strong>{formattedSubtotal}</strong>
      </div>
      <p className="mt-3 text-xs">*shipping, taxes, and discounts calculated at checkout.</p>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#c9c7c3] py-2 pl-2.5 pr-2">
        <span aria-hidden="true" className="aspect-[6/7] w-[7%] shrink-0 bg-white" />
        <span className="min-w-0 flex-1 text-sm font-bold">rhode wrap</span>
        <button type="button" className={`${solid} px-4 py-1`}>Add gift bag</button>
      </div>

      <button type="button" className={`${solid} cursor-pointer mt-3 w-full py-3`}>Checkout</button>
      {/* <button type="button" className="mt-2.5 w-full rounded-full border border-current px-3 py-3 uppercase">
        Checkout with package protection
      </button> */}
      <p className="mt-2 text-center text-[11px]">+$0.00 for coverage on lost, damaged, or delayed orders.</p>
    </section>
  )
}
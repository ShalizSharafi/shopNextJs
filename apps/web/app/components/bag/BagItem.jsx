'use client'

import { removeFromCart } from "@/lib/store/cartSlice";
import { useDispatch } from "react-redux";
import QuantityControl from "./QuantityControl";
// import { showNotification } from "@/lib/store/notificationSlice";


export default function BagItem({item}) {
         const dispatch = useDispatch();

  const variant = [
    item.size,
    item.shadeName,
    item.scent,
  ].filter(Boolean).join(" · ");

  const price = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: item.currency,
  }).format(item.price / 100);
  return (
    <li className="grid grid-cols-[14%_1fr_auto] items-start gap-x-[4%] border-b border-dotted border-[#cfcdc9] py-[clamp(1rem,4vh,3rem)]">
      <img
  src={item.image}
  alt={item.name}
  className="mx-auto mt-2 aspect-[2/3] w-full rounded object-cover"
/>

      <div className="min-w-0 ">
        <h3 className="text-base font-bold uppercase tracking-wide lg:text-lg">
         {item.name}
        </h3>
        <p className="text-sm">{variant}</p>

       <div className="w-full flex gap-2.5 items-center ">
              <QuantityControl variantId={item.variantId} quantity={item.quantity}/>
        <button
  type="button"
  onClick={() => {
  dispatch(removeFromCart(item.variantId));

  
}}
  className="mt-2 cursor-pointer text-xs underline"
>
  Remove
</button>
       </div>
      </div>

      <p className="text-base font-bold lg:text-lg">{price}</p>
    </li>
  )
}
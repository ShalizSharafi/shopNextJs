import { Minus, Plus } from "lucide-react";


export default function BagItem({item}) {
  return (
    <li className="grid grid-cols-[14%_1fr_auto] items-start gap-x-[4%] border-b border-dotted border-[#cfcdc9] py-[clamp(1rem,4vh,3rem)]">
      <span
        aria-hidden="true"
        className="mx-auto mt-2 aspect-[2/3] w-1/2 rounded bg-white"
      />

      <div className="min-w-0">
        <h3 className="text-base font-bold uppercase tracking-wide lg:text-lg">
          Product name
        </h3>
        <p className="text-sm">Variant</p>

        <div className="mt-3 inline-flex items-center gap-6 rounded-full border border-current px-2.5 py-2 text-sm">
          <button
            type="button"
            aria-label="Decrease quantity"
            className="rounded-full bg-[#85827d] p-0.5 text-white"
          >
            <Minus aria-hidden="true" className="size-3" strokeWidth={4} />
          </button>

          <span>0</span>

          <button
            type="button"
            aria-label="Increase quantity"
            className="rounded-full bg-[#85827d] p-0.5 text-white"
          >
            <Plus aria-hidden="true" className="size-3" strokeWidth={4} />
          </button>
        </div>
      </div>

      <p className="text-base font-bold lg:text-lg">$0.00</p>
    </li>
  )
}

import { ChevronDown } from "lucide-react";

const pill = "w-full rounded-full border border-current px-4 py-3 uppercase";

function Choice({ label, options }) {
  return (
    <span className="relative inline-flex max-w-full items-center border-b border-current">
      <select aria-label={label} className="max-w-full appearance-none truncate bg-transparent pr-5">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-0 size-4"
      />
    </span>
  );
}

export default function ProductRoutine({ routine }) {
  return (
    <section className="mt-8 border-t border-[#c9c7c3] pt-8">
      <h2 className="font-bold uppercase">Complete your routine</h2>

      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] gap-3">
        {routine.map(([title, text, cost, option]) => (
          <li key={title} className="flex gap-3 rounded-xl bg-white p-3">
            <span className="w-1/5 shrink-0 rounded-lg bg-[#f1f0ec]" />

            <div className="min-w-0 flex-1 text-sm">
              <div className="flex justify-between gap-2">
                <h3 className="truncate font-bold uppercase">{title}</h3>
                <input
                  type="checkbox"
                  aria-label={`Select ${title}`}
                  className="size-6 shrink-0 accent-[#67645f]"
                />
              </div>

              <p>{text}</p>

              <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
                <strong>{cost}</strong>
                {option && (
                  <Choice label={`${title} option`} options={[option]} />
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          disabled
          className={`${pill} text-sm opacity-50 sm:w-auto sm:px-10`}
        >
          Select items
        </button>
      </div>
    </section>
  );
}

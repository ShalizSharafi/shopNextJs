
import { ChevronDown } from "lucide-react";

const rule = "border-[#c9c7c3]";

function Choice({ label, options }) {
  return (
    <span className="relative inline-flex max-w-full items-center border-b border-current">
      <select
        aria-label={label}
        className="max-w-full appearance-none truncate bg-transparent pr-5"
      >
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

export default function ProductVariants({ shades, sizes }) {
  return (
    <div>
      {shades && (
        <div className={`mt-6 border-t pt-6 ${rule}`}>
          <div className="flex flex-wrap items-center gap-x-2">
            Color:{" "}
            <Choice
              label="Shade"
              options={["toasted teddy - bronze terracotta"]}
            />
          </div>

          <ul className="mt-4 flex flex-wrap gap-3">
            {shades.map((color, i) => (
              <li
                key={color}
                className={`rounded-full border p-0.5 ${
                  i === 8 ? "border-current" : "border-transparent"
                }`}
              >
                <span
                  role="img"
                  aria-label={`Shade ${i + 1}`}
                  className="block size-8 rounded-full"
                  style={{ background: color }}
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      {sizes && (
        <fieldset className="mt-5">
          <legend>Select Size:</legend>

          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map(([label, note], i) => (
              <label
                key={label}
                className="cursor-pointer rounded-full border border-current px-5 py-1.5 text-center text-sm leading-tight has-[:checked]:bg-white"
              >
                <input
                  type="radio"
                  name="size"
                  defaultChecked={i === 0}
                  className="sr-only"
                />
                <strong className="block">{label}</strong>
                {note}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}

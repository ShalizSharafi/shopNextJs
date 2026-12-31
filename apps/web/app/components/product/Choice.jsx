import { ChevronDown } from "lucide-react";


export default function Choice({ label, options }) {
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
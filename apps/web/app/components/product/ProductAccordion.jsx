
import { Plus } from "lucide-react";

const rule = "border-[#c9c7c3]";

export default function ProductAccordion({ sections }) {
  return (
    <div className={`mt-8 border-t ${rule}`}>
      {sections.map((title) => (
        <details key={title} className={`group border-b last:border-b-0 ${rule}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-bold uppercase [&::-webkit-details-marker]:hidden">
            {title}
            <Plus
              aria-hidden="true"
              className="size-5 rounded-full bg-[#85827d] p-0.5 text-white transition-transform group-open:rotate-45"
              strokeWidth={3}
            />
          </summary>
          <p className="pb-4 text-sm">
            Placeholder {title.toLowerCase()} copy.
          </p>
        </details>
      ))}
    </div>
  );
}

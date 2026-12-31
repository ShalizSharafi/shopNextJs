
// import Choice from "./Choice";
const rule = "border-[#c9c7c3]";

export default function ProductVariants({ variants,selectedVariant,
  onVariantChange, }) {
   console.table(
  variants.map((val) => ({
    shadeName: val.shadeName,
    shadeColor: val.shadeColor,
  }))
);
  return (
    <div>
      {variants.some((val) => val.shadeName)  && (
        <div className={`mt-6 border-t pt-6 ${rule}`}>
          <div className="flex flex-wrap items-center gap-x-2">
            Color:{selectedVariant?.shadeName}
            {/* <Choice
              label="Shade"
              options={["toasted teddy - bronze terracotta"]}
            /> */}
          </div>

          <ul className="mt-4 flex flex-wrap gap-3">
            {variants
           .filter((val) => val.shadeName).map((val,i) => (
              <li key={val.id}>
  <button
    type="button"
    aria-label={val.shadeName}
    aria-pressed={selectedVariant?.id === val.id}
    onClick={() => onVariantChange(val)}
    className={`rounded-full border p-0.5 ${
      selectedVariant?.id === val.id
        ? "border-current"
        : "border-transparent"
    }`}
  >
    <span
      aria-hidden="true"
      className="block size-8 rounded-full"
      style={{ background: val.shadeColor }}
    />
  </button>
</li>
            ))}
          </ul>
        </div>
      )}

      {variants.some((val) => val.size) && (
        <fieldset className="mt-5">
          <legend>Select Size:</legend>

          <div className="mt-3 flex flex-wrap gap-2">
            {variants.map((val, i) => (
              <label
                key={val.id}
                className="cursor-pointer rounded-full border border-current px-5 py-1.5 text-center text-sm leading-tight has-[:checked]:bg-white"
              >
                <input
                  type="radio"
                  name="size"
                 value={val.id}
                 checked={selectedVariant?.id === val.id}
                 onChange={() => onVariantChange(val)}
                  className="sr-only"
                />
                <strong className="block">{val.size}</strong>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}

// export default function ProductVariants({ variants, selectedVariant, onVariantChange }) {
//   return (
//     <fieldset className="mt-5">
//       <legend>Select Size:</legend>

//       <div className="mt-3 flex flex-wrap gap-2">
//         {variants.map((variant) => (
//           <label
//             key={variant.id}
//             className="cursor-pointer rounded-full border border-current px-5 py-1.5 text-center text-sm leading-tight has-[:checked]:bg-white"
//           >
//             <input
//               type="radio"
//               name="size"
//               value={variant.id}
//               checked={selectedVariant?.id === variant.id}
//               onChange={() => onVariantChange(variant)}
//               className="sr-only"
//             />
//             <strong className="block">{variant.size}</strong>
//           </label>
//         ))}
//       </div>
//     </fieldset>
//   );
// }
import React from 'react'

export default function SearchSuggestions() {
       const suggestions = [
  "peptide present",
  "the winter skin set",
  "the refresh set",
  "glazing milk",
  "peptide lip boost",
  "peptide eye prep",
  "spotwear",
  "snap-on lip case",
  "contact us",
  "faq",
];
  return (
      <section
            aria-labelledby="suggestions-title"
            className="mt-[19px] text-base leading-[25.6px] lg:mt-[18px] lg:text-[19px] lg:leading-[29.5px]"
          >
            <h3 id="suggestions-title" className="font-bold">
              suggestions:
            </h3>
            <ul>
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" className="underline-offset-4 hover:underline">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </section>
  )
}

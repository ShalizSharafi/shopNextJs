import React from 'react'

export default function ShopMenuTabs() {
       const tabs = ["Holiday", "Skin", "Lip+Cheek", "Sets", "On the go", "Award winners"];
  return (
    <ul className="flex justify-center gap-11 text-sm font-bold uppercase tracking-wide">
        {tabs.map((tab, index) => (
          <li key={tab}>
            <button
              type="button"
              aria-pressed={index === 0}
              className={`border-b pb-2 font-bold uppercase tracking-wide ${
                index === 0 ? "border-current" : "border-transparent text-[#a9a7a2]"
              }`}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
  )
}

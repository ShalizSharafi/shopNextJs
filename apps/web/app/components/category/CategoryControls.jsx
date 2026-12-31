
"use client";

import Button from "@rhode-shop/ui/components/Button";
import * as Select from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";
import { categorySlug } from "../layout/header/ShopMenu/ShopMenuTabs";

export default function CategoryControls({
  category,
  sortBy,
  onSortChange,
}) {
  const sortOptions = [
    ["featured", "Featured"],
    ["price-asc", "Price: Low to High"],
    ["price-desc", "Price: High to Low"],
    ["name-asc", "Name: A–Z"],
  ];

  return (
    <div className="flex w-full items-center justify-between gap-4 px-3 py-5 lg:px-7">
      <nav className="flex flex-wrap items-center gap-3">
  {Object.entries(categorySlug).map(([label, slug]) => (
    <Button
      key={slug}
      href={`/shop/category/${slug}`}
      label={label}
      borderBg="border-[#67645f]"
      hoverBg="hover:bg-[#67645f]"
      hoverText="hover:text-white"
      focusText="focus-visible:text-white"
      focusBg="focus-visible:bg-[#67645f]"
    />
  ))}
</nav>

      <Select.Root value={sortBy} onValueChange={onSortChange}>
        <Select.Trigger
          className="inline-flex shrink-0 items-center gap-2 text-xs text-[#67645f] outline-none"
          aria-label="Sort products"
        >
          <span>Sort:</span>
          <Select.Value />
          <Select.Icon>
            <ChevronDown size={14} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={8}
            className="z-[100] min-w-[190px] rounded-xl border border-[#d8d6d0] bg-[#f1f0ec] p-2 shadow-lg"
          >
            <Select.Viewport className="flex flex-col gap-1">
              {sortOptions.map(([value, label]) => (
                <Select.Item
                  key={value}
                  value={value}
                  className="relative flex w-full lowercase cursor-pointer items-center justify-center rounded-full border border-[#67645f] px-1.5 py-2 font-[Helvetica,Arial,sans-serif] text-base  text-[#67645f] outline-none text-[14px] transition-colors duration-300 hover:bg-[#67645f] hover:text-white data-[highlighted]:bg-[#67645f] data-[highlighted]:text-white"
                >
                  <Select.ItemText>{label}</Select.ItemText>
                  <Select.ItemIndicator className="absolute right-3">
                    <Check size={13} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

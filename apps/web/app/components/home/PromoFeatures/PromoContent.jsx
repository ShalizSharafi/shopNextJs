import Button from "@rhode-shop/ui/components/Button";

export default function PromoContent({title,description,href,linkLabel,className = "",
}) {
  return (
    <div className={className}>
      <h2 className=" font-bold lowercase">{title}</h2>
      <p>{description}</p>
      <Button
  href={href}
  label={linkLabel}
  borderBg="border-current"
  hoverBg="hover:bg-[#67645f]"
  hoverText="hover:text-white"
/>
    </div>
  );
}
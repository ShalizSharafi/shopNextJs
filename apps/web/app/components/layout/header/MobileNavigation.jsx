
import ShopMenu from "./ShopMenu/ShopMenu";
export default function MobileNavigation({ isOpen }) {
  return (
    <div
      className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
        isOpen ? "max-h-[1000px]" : "max-h-0"
      }`}
    >
      <div className="bg-[#f1f0ec] lg:hidden">
        <ShopMenu />
      </div>
    </div>
  );
}

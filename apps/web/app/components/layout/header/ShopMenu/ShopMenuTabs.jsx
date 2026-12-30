
import Link from "next/link";

export const tabs = ["Skin", "Lip+Cheek", "Sets", "Award winners", "On the go", "Holiday"];
  export const nonClickableTabs = ["On the go", "Holiday"];

  export const categorySlug = {
  Skin: "skin",
  "Lip+Cheek": "lip-cheek",
  Sets: "sets",
  "Award winners": "award-winners",
};

export default function ShopMenuTabs({ activeTab, setActiveTab }) {

  return (
    <ul className="flex justify-center gap-11 text-sm font-bold uppercase tracking-wide">
      {[...tabs, ...nonClickableTabs].map((tab) => {
        const isClickable = !nonClickableTabs.includes(tab);

        return (
          <li key={tab}>
            {/* */}
            {isClickable ? (
              <Link 
              href={`/shop/${categorySlug[tab]}`}
              onClick={()=>setActiveTab(tab)}
              className={`block border-b pb-2 cursor-pointer font-bold uppercase tracking-wide ${
                  activeTab === tab
                    ? "border-current"
                    : "border-transparent text-[#a9a7a2]"
                }`}
              >
              {tab}
              </Link>
            ) 
            :
            (
               <button
               type="button"
                disabled
                className="border-b pb-2 font-bold uppercase tracking-wide text-[#a9a7a2] cursor-not-allowed"
            >
              {tab}
            </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
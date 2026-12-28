
export const tabs = [ "Skin", "Lip+Cheek", "Award winners", "Sets", "On the go","Holiday",];

export default function ShopMenuTabs({activeTab ,setActiveTab}) {
       
  return (
    <ul className="flex justify-center gap-11 text-sm font-bold uppercase tracking-wide">
        {tabs.map((tab, index) => (
          <li key={tab}>
            <button
            onClick={()=>setActiveTab(tab)}
              type="button"
              aria-pressed={activeTab === tab}
              className={`border-b pb-2 cursor-pointer font-bold uppercase tracking-wide ${
                activeTab === tab ? "border-current" : "border-transparent text-[#a9a7a2]"
              }`}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
  )
}

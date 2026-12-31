import ProductGallery from "@/app/components/product/ProductGallery";
import ProductInfo from "@/app/components/product/ProductInfo";

// UI placeholders only. Replace with real data later.
const slides = [
  { label: "Model", tone: "#a9745c" },
  { label: "Second model", tone: "#4a342c" },
  { label: "Product video", tone: "#b9a99a", video: true },
  { label: "Product", tone: "#8d8884" },
];

const skincare = {
  name: "glazing milk",
  subtitle: "Ceramide facial essence",
  reviews: "6,381",
  award: "Allure 2024",
  price: "$32.00",
  description: "The essential prep step for your skincare routine. A nutrient-rich milky essence that leaves skin hydrated and glowy while supporting the skin barrier.",
  sizes: [["big (4.2 oz)", "for your shelf"], ["little (1.7 oz)", "for on-the-go"]],
  routine: [
    ["The Rhode Kit", "Four daily skin essentials", "$117.00"],
    ["Glazing Mist", "Hydrating face spray", "$30.00", "big (2.7 oz)"],
    ["Pocket Blush", "The natural flush", "$25.00", "piggy"],
    ["Peptide Lip Tint", "Limited edition shade", "$20.00", "scented jelly bean"],
  ],
  sections: ["Benefits", "Application", "Key ingredients"],
};

const blush = {
  name: "pocket blush",
  subtitle: "The natural flush",
  reviews: "7,501",
  price: "$25.00",
  description: "An on-the-go cream blush that gives cheeks and lips a satiny, diffused flush. Lightweight, hydrating and never greasy.",
  size: "5.3 g / 0.18 oz.",
  shades: ["#d4727c", "#e57373", "#ff4f74", "#ff5340", "#cb5742", "#a65044", "#ae4351", "#b64444", "#832c28", "#872a17", "#7e1239", "#740b2a", "#9b0f20"],
  routine: [
    ["Pocket Bronze", "Long-wearing warmth", "$25.00", "anklet"],
    ["Pocket Brush", "Double-ended makeup brush", "$27.00"],
    ["Peptide Lip Shape", "The contouring lip shaper", "$24.00", "flex"],
    ["Peptide Lip Tint", "The tinted lip layer", "$20.00", "unscented espresso"],
  ],
  sections: ["Benefits", "Application", "Rhode tricks", "Ingredients"],
};

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = slug.startsWith("pocket-blush") ? blush : skincare;

  return (
    <main className="overflow-x-clip pb-6 pt-[var(--header-height,132px)] font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:px-7">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)] lg:gap-7">
        <ProductGallery key={slug} slides={slides} />
        <ProductInfo product={product} />
      </div>
    </main>
  );
}
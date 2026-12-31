
import Image from "next/image";

//Renders an image or a placeholder.
export default function Media({ slide, sizes }) {
  return slide.src ? (
    <Image src={slide.src} alt={slide.label} fill sizes={sizes} className="object-cover" />
  ) : (
    <span className="absolute inset-0 flex items-center justify-center text-xs text-white" style={{ background: slide.tone }}>
      {slide.label}
    </span>
  );
}
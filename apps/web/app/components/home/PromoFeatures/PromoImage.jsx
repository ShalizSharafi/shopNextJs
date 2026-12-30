import Image from "next/image";

export default function PromoImage({src,alt,aspectRatio,sizes,background,
}) {
  return (
    <div className={`relative w-full ${aspectRatio} ${background}`}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes={sizes}
          className="object-cover"
        />
      )}
    </div>
  );
}
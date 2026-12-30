import Image from "next/image";

export default function HeroMedia({ src, type = "video", alt = ""} ) {
  return (
    <div className="absolute inset-0 -z-10">
      {!src ? (
        <div className="h-full w-full absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/25" />
      ) :   type === "image" ? (
          <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) :(
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
       
      )}

        {type === "video" && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/10" />
      )}
    </div>
  )
}
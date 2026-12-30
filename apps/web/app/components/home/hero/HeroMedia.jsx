export default function HeroMedia({ src }) {
  return (
    <div className="absolute inset-0 -z-10">
      {!src ? (
        <div className="h-full w-full absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/25" />
      ) : (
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

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/10" />
    </div>
  )
}
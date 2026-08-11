export default function RevealLayer({
  image,
  cursorX,
  cursorY,
}: {
  image: string
  cursorX: number
  cursorY: number
}) {
  return (
    <div
      className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
      style={{
        backgroundImage: `url(${image})`,
        maskImage: `radial-gradient(circle ${260}px at ${cursorX}px ${cursorY}px, black 40%, rgba(0,0,0,0.75) 60%, rgba(0,0,0,0.4) 75%, transparent 100%)`,
        WebkitMaskImage: `radial-gradient(circle ${260}px at ${cursorX}px ${cursorY}px, black 40%, rgba(0,0,0,0.75) 60%, rgba(0,0,0,0.4) 75%, transparent 100%)`,
      }}
    />
  )
}

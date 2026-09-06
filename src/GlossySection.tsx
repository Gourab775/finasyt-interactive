export default function GlossySection({
  id,
  children,
  className = '',
  bgImage,
}: {
  id?: string
  children: React.ReactNode
  className?: string
  bgImage?: string
}) {
  return (
    <section id={id} className={`relative bg-black text-white overflow-hidden ${className}`}>
      {bgImage && (
        <>
          <div
            className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-[0.08]"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  )
}

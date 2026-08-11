export default function GlossySection({
  id,
  children,
  className = '',
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`bg-black text-white ${className}`}>
      {children}
    </section>
  )
}

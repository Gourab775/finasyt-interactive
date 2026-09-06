import { Check } from 'lucide-react'
import GlossySection from './GlossySection'

const SECTION_BG = 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600&q=80'

const plans = [
  { name: 'Prospector', price: 'Free', period: '', desc: 'Perfect for curious beginners dipping their pick into geology.', features: ['2 beginner courses', '1 field guide', 'Community forum access', 'Monthly newsletter'], cta: 'Start Free', highlighted: false },
  { name: 'Geologist', price: '$12', period: '/mo', desc: 'For dedicated learners ready to dig deeper into Earth\'s secrets.', features: ['All courses (beginner → advanced)', 'Unlimited field guides', 'Interactive 3D rock models', 'Live Q&A sessions', 'Downloadable field maps', 'Priority support'], cta: 'Subscribe', highlighted: true },
  { name: 'Researcher', price: '$29', period: '/mo', desc: 'Professional tools for educators, researchers, and serious explorers.', features: ['Everything in Geologist', 'Team / classroom seats', 'Custom field guide builder', 'API access to geological data', 'Offline mode for remote sites', 'Dedicated account manager'], cta: 'Contact Us', highlighted: false },
]

export default function PlansSection() {
  return (
    <GlossySection id="plans" bgImage={SECTION_BG} className="py-20 sm:py-28 px-5 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#e8702a] text-sm font-medium tracking-widest uppercase mb-3 section-fade">Pricing</p>
        <h2 className="font-playfair italic text-4xl sm:text-5xl md:text-6xl leading-tight mb-4 section-fade section-fade-delay-1" style={{ letterSpacing: '-0.04em' }}>
          Choose Your<br />Expedition
        </h2>
        <p className="text-white/60 max-w-xl text-base sm:text-lg mb-12 sm:mb-16 leading-relaxed section-fade section-fade-delay-2">
          From casual explorer to professional researcher — there's a path for every kind of rock enthusiast.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <div key={p.name} className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-300 section-fade section-fade-delay-${Math.min(i + 2, 3)} ${p.highlighted ? 'bg-[#e8702a]/[0.06] border-[#e8702a]/40 shadow-xl shadow-[#e8702a]/10' : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:shadow-lg'}`}>
              {p.highlighted && <span className="absolute -top-3 left-6 bg-[#e8702a] text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>}
              <h3 className="text-lg font-semibold mb-1">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-4xl font-bold">{p.price}</span>
                {p.period && <span className="text-sm text-white/40">{p.period}</span>}
              </div>
              <p className="text-sm text-white/50 mb-6 leading-relaxed">{p.desc}</p>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <Check className="w-4 h-4 text-[#e8702a] mt-0.5 shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full text-sm font-semibold transition-all hover:scale-[1.02] active:scale-95 ${p.highlighted ? 'bg-[#e8702a] text-white hover:bg-[#d2611f]' : 'bg-white/10 text-white hover:bg-white/15'}`}>{p.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </GlossySection>
  )
}

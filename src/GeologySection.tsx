import { Globe, Flame, Droplets, Wind } from 'lucide-react'
import GlossySection from './GlossySection'

const SECTION_BG = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80'

const topics = [
  { icon: <Globe className="w-7 h-7" />, title: 'Plate Tectonics', stat: '15cm/yr', statLabel: 'Pacific Plate speed', desc: 'The slow dance of tectonic plates reshapes continents, births oceans, and triggers the forces that build mountains.' },
  { icon: <Flame className="w-7 h-7" />, title: 'Igneous Origins', stat: '1,200°C', statLabel: 'Magma temperature', desc: 'From deep mantle plumes to surface eruptions — how molten rock creates new crust and sculpts the landscape.' },
  { icon: <Droplets className="w-7 h-7" />, title: 'Sedimentary Cycles', stat: '4.5 Ga', statLabel: 'Years of rock record', desc: 'Rivers carry, winds scatter, and seas settle — particles build the layered archive we call the geological record.' },
  { icon: <Wind className="w-7 h-7" />, title: 'Erosion & Weathering', stat: '0.03mm', statLabel: 'Avg. erosion per year', desc: 'Water, ice, and wind slowly dismantle mountains, carving canyons and filling basins grain by grain.' },
]

export default function GeologySection() {
  return (
    <GlossySection id="geology" bgImage={SECTION_BG} className="py-20 sm:py-28 px-5 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#e8702a] text-sm font-medium tracking-widest uppercase mb-3 section-fade">Deep Time</p>
        <h2 className="font-playfair italic text-4xl sm:text-5xl md:text-6xl leading-tight mb-4 section-fade section-fade-delay-1" style={{ letterSpacing: '-0.04em' }}>
          The Science Beneath<br />Our Feet
        </h2>
        <p className="text-white/60 max-w-xl text-base sm:text-lg mb-12 sm:mb-16 leading-relaxed section-fade section-fade-delay-2">
          Earth's story is written in stone. These are the forces and processes that authored every layer.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {topics.map((t, i) => (
            <div key={t.title} className={`group bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#e8702a]/30 hover:shadow-lg hover:shadow-[#e8702a]/5 transition-all duration-300 section-fade section-fade-delay-${Math.min(i + 2, 3)}`}>
              <div className="flex items-center gap-3 mb-5">
                <div className="text-[#e8702a]/70 group-hover:text-[#e8702a] transition-colors">{t.icon}</div>
                <h3 className="text-xl font-semibold">{t.title}</h3>
              </div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl sm:text-4xl font-bold text-[#e8702a]">{t.stat}</span>
                <span className="text-xs text-white/40">{t.statLabel}</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </GlossySection>
  )
}

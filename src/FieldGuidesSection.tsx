import { MapPin, Eye, Waves, TreePine } from 'lucide-react'
import GlossySection from './GlossySection'

const SECTION_BG = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80'

const guides = [
  { icon: <MapPin className="w-5 h-5" />, title: 'Grand Canyon Stratigraphy', location: 'Arizona, USA', desc: 'Walk through 2 billion years of Earth history as you descend through Vishnu Schist to Kaibab Limestone.', color: '#e8702a' },
  { icon: <Waves className="w-5 h-5" />, title: 'Coastal Erosion Watch', location: 'Dorset, UK', desc: 'Track real-time cliff retreat along the Jurassic Coast — a UNESCO World Heritage Site of layered time.', color: '#3b82f6' },
  { icon: <Eye className="w-5 h-5" />, title: 'Volcanic Glass Fields', location: 'Iceland', desc: 'Explore obsidian flows and tephra layers formed by fire and ice in one of Earth\'s most active volcanic zones.', color: '#a855f7' },
  { icon: <TreePine className="w-5 h-5" />, title: 'Petrified Forest Trail', location: 'Arizona, USA', desc: 'Follow ancient river channels turned to stone — massive fossil logs lying where they fell 225 million years ago.', color: '#22c55e' },
]

export default function FieldGuidesSection() {
  return (
    <GlossySection id="field-guides" bgImage={SECTION_BG} className="py-20 sm:py-28 px-5 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#e8702a] text-sm font-medium tracking-widest uppercase mb-3 section-fade">Explore</p>
        <h2 className="font-playfair italic text-4xl sm:text-5xl md:text-6xl leading-tight mb-4 section-fade section-fade-delay-1" style={{ letterSpacing: '-0.04em' }}>
          Field Guides<br />Where Stone Speaks
        </h2>
        <p className="text-white/60 max-w-xl text-base sm:text-lg mb-12 sm:mb-16 leading-relaxed section-fade section-fade-delay-2">
          Interactive guides for real-world geology expeditions — each curated with maps, mineral IDs, and deep-time context.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {guides.map((g, i) => (
            <div key={g.title} className={`group relative overflow-hidden bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-7 hover:border-white/20 hover:shadow-lg transition-all duration-300 cursor-pointer section-fade section-fade-delay-${Math.min(i + 2, 3)}`}>
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-[0.03] blur-3xl group-hover:opacity-[0.07] transition-opacity" style={{ background: g.color }} />
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${g.color}12`, color: g.color }}>{g.icon}</div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-base sm:text-lg font-semibold">{g.title}</h3>
                    <span className="text-xs text-white/30">·</span>
                    <span className="text-xs text-white/40">{g.location}</span>
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed">{g.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlossySection>
  )
}

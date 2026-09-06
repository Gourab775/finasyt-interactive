import { Play, Users, Clock, Globe2 } from 'lucide-react'
import GlossySection from './GlossySection'

const SECTION_BG = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80'

const features = [
  { icon: <Users className="w-5 h-5" />, label: 'Up to 30 participants' },
  { icon: <Clock className="w-5 h-5" />, label: '60–90 min sessions' },
  { icon: <Globe2 className="w-5 h-5" />, label: 'Join from anywhere' },
]

const upcomingTours = [
  { date: 'Aug 15, 2026', title: 'Canyon Walls: Reading the Grand Staircase', host: 'Dr. Elena Vasquez', spots: 12 },
  { date: 'Sep 3, 2026', title: 'Volcanic Glass & Obsidian Flows of Iceland', host: 'Prof. Kári Magnússon', spots: 8 },
  { date: 'Sep 22, 2026', title: 'Deep Sea Sediments: Cores That Tell Tales', host: 'Dr. Amara Okafor', spots: 20 },
]

export default function LiveTourSection() {
  return (
    <GlossySection id="live-tour" bgImage={SECTION_BG} className="py-20 sm:py-28 px-5 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#e8702a] text-sm font-medium tracking-widest uppercase mb-3 section-fade">Live Experience</p>
        <h2 className="font-playfair italic text-4xl sm:text-5xl md:text-6xl leading-tight mb-4 section-fade section-fade-delay-1" style={{ letterSpacing: '-0.04em' }}>
          Guided Tours<br />Through Deep Time
        </h2>
        <p className="text-white/60 max-w-xl text-base sm:text-lg mb-10 sm:mb-12 leading-relaxed section-fade section-fade-delay-2">
          Join expert geologists for live, interactive virtual tours through some of Earth's most iconic geological sites.
        </p>
        <div className="flex flex-wrap gap-4 mb-12 section-fade section-fade-delay-2">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-2 bg-white/[0.04] border border-white/10 rounded-full px-4 py-2 text-sm text-white/70">
              <span className="text-[#e8702a]">{f.icon}</span>{f.label}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {upcomingTours.map((t, i) => (
            <div key={t.title} className={`group bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#e8702a]/30 hover:shadow-lg hover:shadow-[#e8702a]/5 transition-all duration-300 section-fade section-fade-delay-${Math.min(i + 2, 3)}`}>
              <span className="text-xs font-medium text-[#e8702a] bg-[#e8702a]/10 px-2.5 py-1 rounded-full">{t.date}</span>
              <h3 className="text-base sm:text-lg font-semibold mt-4 mb-2 leading-snug">{t.title}</h3>
              <p className="text-sm text-white/40 mb-4">Hosted by {t.host}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">{t.spots} spots left</span>
                <button className="flex items-center gap-1.5 text-sm text-[#e8702a] hover:text-[#d2611f] font-medium transition-colors">
                  <Play className="w-3.5 h-3.5" fill="currentColor" />Reserve
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-gradient-to-r from-[#e8702a]/10 to-transparent border border-[#e8702a]/20 rounded-2xl p-6 sm:p-7 section-fade section-fade-delay-3">
          <div className="w-12 h-12 rounded-xl bg-[#e8702a]/20 flex items-center justify-center text-[#e8702a] shrink-0">
            <Play className="w-5 h-5" fill="currentColor" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold mb-1">Want a private tour?</h3>
            <p className="text-sm text-white/50">Book a custom session for your team, classroom, or group of fellow rock enthusiasts.</p>
          </div>
          <button className="bg-white/10 hover:bg-white/15 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all hover:scale-[1.02] active:scale-95 shrink-0">Request Booking</button>
        </div>
      </div>
    </GlossySection>
  )
}

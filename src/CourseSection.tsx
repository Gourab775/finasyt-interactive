import { BookOpen, Layers, Mountain, Compass } from 'lucide-react'
import GlossySection from './GlossySection'

const SECTION_BG = 'https://images.unsplash.com/photo-1509515837298-2c67a3933321?w=1600&q=80'

const courses = [
  { icon: <Layers className="w-6 h-6" />, title: 'Sedimentary Basics', level: 'Beginner', duration: '4 weeks', desc: 'Learn how layers of sand, mud, and ash build Earth\'s story, one stratum at a time.' },
  { icon: <Mountain className="w-6 h-6" />, title: 'Structural Geology', level: 'Intermediate', duration: '6 weeks', desc: 'Explore folds, faults, and fractures that shape mountain ranges and basins.' },
  { icon: <Compass className="w-6 h-6" />, title: 'Field Mapping Pro', level: 'Advanced', duration: '8 weeks', desc: 'Master compass traverses, stratigraphic columns, and cross-section sketches in the field.' },
  { icon: <BookOpen className="w-6 h-6" />, title: 'Fossil Records', level: 'All Levels', duration: '5 weeks', desc: 'Trace life through deep time — from trilobites to tyrannosaurs — embedded in stone.' },
]

export default function CourseSection() {
  return (
    <GlossySection id="course" bgImage={SECTION_BG} className="py-20 sm:py-28 px-5 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#e8702a] text-sm font-medium tracking-widest uppercase mb-3 section-fade">Learn Geology</p>
        <h2 className="font-playfair italic text-4xl sm:text-5xl md:text-6xl leading-tight mb-4 section-fade section-fade-delay-1" style={{ letterSpacing: '-0.04em' }}>
          Read the Earth,<br />Layer by Layer
        </h2>
        <p className="text-white/60 max-w-xl text-base sm:text-lg mb-12 sm:mb-16 leading-relaxed section-fade section-fade-delay-2">
          Structured courses built by geologists — designed for curious minds who want to understand the ground beneath their feet.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c, i) => (
            <div key={c.title} className={`group bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-[#e8702a]/40 hover:shadow-lg hover:shadow-[#e8702a]/5 transition-all duration-300 cursor-pointer section-fade section-fade-delay-${Math.min(i + 2, 3)}`}>
              <div className="w-11 h-11 rounded-xl bg-[#e8702a]/10 flex items-center justify-center text-[#e8702a] mb-5 group-hover:bg-[#e8702a]/20 transition-colors">{c.icon}</div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium text-[#e8702a] bg-[#e8702a]/10 px-2.5 py-0.5 rounded-full">{c.level}</span>
                <span className="text-xs text-white/40">{c.duration}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </GlossySection>
  )
}

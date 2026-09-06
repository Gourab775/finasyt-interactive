import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import RevealLayer from './RevealLayer'
import CourseSection from './CourseSection'
import FieldGuidesSection from './FieldGuidesSection'
import GeologySection from './GeologySection'
import PlansSection from './PlansSection'
import LiveTourSection from './LiveTourSection'
import Footer from './Footer'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'
const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'

const navLinks = [
  { label: 'Course', href: '#course' },
  { label: 'Field Guides', href: '#field-guides' },
  { label: 'Geology', href: '#geology' },
  { label: 'Plans', href: '#plans' },
  { label: 'Live Tour', href: '#live-tour' },
]

function App() {
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 })
  const [mobileOpen, setMobileOpen] = useState(false)
  const mouse = useRef({ x: -999, y: -999 })
  const smooth = useRef({ x: -999, y: -999 })
  const rafRef = useRef(0)

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    window.addEventListener('mousemove', onMouseMove)
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current.x = e.touches[0].clientX
        mouse.current.y = e.touches[0].clientY
      }
    }
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    const animate = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1
      setCursorPos({ x: smooth.current.x, y: smooth.current.y })
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = () => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-black tracking-[-0.02em]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
        <button onClick={scrollToTop} className="flex items-center gap-2 cursor-pointer">
          <svg width="26" height="26" viewBox="0 0 256 256" fill="#ffffff">
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-white text-2xl font-playfair italic">Lithos</span>
        </button>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-2 py-2 items-center gap-1">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
              className="text-white/70 hover:bg-white/15 hover:text-white transition-colors px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="hidden md:block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors">Sign Up</button>
          <button className="md:hidden p-2 text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileOpen && <div className="md:hidden fixed inset-0 z-[99] bg-black/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />}

      <div className={`md:hidden fixed top-0 right-0 bottom-0 z-[101] w-72 bg-black border-l border-white/10 transform transition-transform duration-300 ease-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <span className="text-white text-lg font-playfair italic">Menu</span>
          <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white p-1"><X size={20} /></button>
        </div>
        <div className="flex flex-col p-5 gap-1">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
              className="text-white/70 hover:bg-white/10 hover:text-white transition-colors px-4 py-3 rounded-xl text-base font-medium">
              {link.label}
            </a>
          ))}
        </div>
        <div className="p-5 border-t border-white/10">
          <button className="w-full bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-semibold px-6 py-3 rounded-full transition-all">Sign Up</button>
        </div>
      </div>

      <section className="relative w-full flex flex-col bg-black" style={{ height: '100dvh', minHeight: '100dvh' }}>
        <div className="absolute inset-0 bg-center bg-cover bg-no-repeat hero-zoom" style={{ backgroundImage: `url(${BG_IMAGE_1})`, zIndex: 10 }} />
        <div className="absolute inset-0 bg-black/30" style={{ zIndex: 11 }} />
        <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y} />

        <div className="relative flex-1 flex flex-col justify-center items-center text-center px-5" style={{ zIndex: 50 }}>
          <h1 className="text-white leading-[0.95] pointer-events-none">
            <span className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl lg:text-9xl hero-anim hero-reveal" style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}>Layers hold</span>
            <span className="block font-normal text-5xl sm:text-7xl md:text-8xl lg:text-9xl -mt-1 hero-anim hero-reveal" style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}>tales of time</span>
          </h1>
        </div>

        <div className="relative px-5 sm:px-8 md:px-12 lg:px-16 pb-24 sm:pb-12" style={{ zIndex: 50 }}>
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="hidden sm:block max-w-[280px] hero-anim hero-fade" style={{ animationDelay: '0.7s' }}>
              <p className="text-sm text-white/80 leading-relaxed">Every layer of sediment records a chapter of our planet, from ancient seabeds to drifting ash, layered across millions of years beneath us.</p>
            </div>
            <div className="max-w-full sm:max-w-[280px] flex flex-col items-start gap-4 hero-anim hero-fade" style={{ animationDelay: '0.85s' }}>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">Our interactive maps let you peel back the crust to trace how stones, fossils, and deep time combine to shape the ground beneath your feet.</p>
              <button onClick={() => scrollTo('#course')} className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30">Start Digging</button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 hero-anim hero-fade" style={{ zIndex: 50, animationDelay: '1.1s' }}>
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      <CourseSection />
      <FieldGuidesSection />
      <GeologySection />
      <PlansSection />
      <LiveTourSection />
      <Footer />
    </div>
  )
}

export default App

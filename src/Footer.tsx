export default function Footer() {
  return (
    <footer className="relative bg-black text-white/40 py-12 sm:py-16 px-5 sm:px-10 md:px-16 border-t border-white/[0.06] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#e8702a]/[0.02] to-transparent" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg width="22" height="22" viewBox="0 0 256 256" fill="#ffffff">
                <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
              </svg>
              <span className="text-white text-lg font-playfair italic">Lithos</span>
            </div>
            <p className="text-sm leading-relaxed">Peeling back the crust of curiosity since 2024. Explore the science beneath our feet.</p>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Learn</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#course" className="hover:text-white transition-colors">Courses</a></li>
              <li><a href="#field-guides" className="hover:text-white transition-colors">Field Guides</a></li>
              <li><a href="#geology" className="hover:text-white transition-colors">Geology Topics</a></li>
              <li><a href="#live-tour" className="hover:text-white transition-colors">Live Tours</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Mineral Database</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rock Identifier</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Geological Maps</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>&copy; 2026 Lithos. All rights reserved.</span>
          <span className="text-white/20">Made with stone & code</span>
        </div>
      </div>
    </footer>
  )
}

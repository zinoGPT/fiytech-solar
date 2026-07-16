import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Equipment', href: '#equipment' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="FIYTECH Solar"
              className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span
                className={`font-heading text-lg font-bold tracking-tight transition-colors duration-300 ${
                  scrolled ? 'text-fiy-blue' : 'text-white'
                }`}
              >
                FIYTECH
              </span>
              <span
                className={`text-[10px] font-medium tracking-wider uppercase transition-colors duration-300 ${
                  scrolled ? 'text-fiy-dark/60' : 'text-white/70'
                }`}
              >
                Solar & Power
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 hover:text-fiy-orange relative group ${
                  scrolled ? 'text-fiy-dark' : 'text-white/90'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fiy-orange transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="tel:+2348138933855"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? 'bg-fiy-blue text-white hover:bg-fiy-blue-dark'
                  : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm border border-white/20'
              }`}
            >
              <Phone size={14} />
              Call Us
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-fiy-dark' : 'text-white'
            }`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-fiy-dark font-medium hover:text-fiy-orange transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+2348138933855"
            className="flex items-center justify-center gap-2 mt-3 py-3 bg-fiy-blue text-white rounded-xl font-semibold"
          >
            <Phone size={16} />
            Call +234 813 893 3855
          </a>
        </div>
      </div>
    </nav>
  )
}

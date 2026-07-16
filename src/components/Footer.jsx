import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'

const serviceLinks = [
  'Residential Solar Installation',
  'Commercial Solar Installation',
  'Solar Inverter Systems',
  'Solar Battery Storage',
  'Energy Consultation',
  'Solar Maintenance',
]

export default function Footer() {
  return (
    <footer className="bg-fiy-dark text-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="FIYTECH Solar" className="h-10 w-auto" />
              <div>
                <p className="font-heading font-bold text-lg">FIYTECH</p>
                <p className="text-xs text-white/50 tracking-wider uppercase">
                  Solar & Power
                </p>
              </div>
            </div>
            <p className="text-white/50 leading-relaxed mb-8 max-w-sm">
              Professional solar energy, inverter, battery, and power solutions
              for homes and businesses across Ibadan, Nigeria.
            </p>
            <div className="flex gap-3">
              <a
                href="https://web.facebook.com/Fiytechsolarandpowersolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-fiy-orange/20 hover:text-fiy-orange transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-heading font-bold text-sm tracking-wider uppercase text-white/80 mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/45 hover:text-fiy-orange transition-colors duration-300 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-heading font-bold text-sm tracking-wider uppercase text-white/80 mb-6">
              Contact Us
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+2348138933855"
                className="flex items-center gap-3 text-white/50 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-fiy-orange/15">
                  <Phone size={16} className="text-fiy-orange" />
                </div>
                <div>
                  <p className="text-xs text-white/30">Phone</p>
                  <p className="text-sm font-medium">+234 813 893 3855</p>
                </div>
              </a>
              <a
                href="mailto:fiytechsolarenergies@gmail.com"
                className="flex items-center gap-3 text-white/50 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-fiy-orange/15">
                  <Mail size={16} className="text-fiy-orange" />
                </div>
                <div>
                  <p className="text-xs text-white/30">Email</p>
                  <p className="text-sm font-medium">
                    fiytechsolarenergies@gmail.com
                  </p>
                </div>
              </a>
              <div className="flex items-start gap-3 text-white/50">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-fiy-orange" />
                </div>
                <div>
                  <p className="text-xs text-white/30">Address</p>
                  <p className="text-sm font-medium leading-relaxed">
                    32 Darlington St,
                    <br />
                    Mokola Hill, Ibadan 200282,
                    <br />
                    Oyo, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} FIYTECH Solar and Power Solutions.
            All rights reserved.
          </p>
          <a
            href="#"
            className="flex items-center gap-1 text-white/30 text-sm hover:text-fiy-orange transition-colors"
          >
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}

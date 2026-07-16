import { ArrowRight, MessageCircle, Phone } from 'lucide-react'

export default function CallToAction() {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/hero-03.jpg"
          alt="Solar installation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-fiy-blue/90 backdrop-blur-sm" />
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-fiy-orange/30 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center section-fade">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
          Ready to Take Control
          <br />
          <span className="text-gradient">Of Your Power?</span>
        </h2>
        <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-12">
          Let's discuss your power needs and design a solar solution that works for
          you. Free consultation, no obligation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+2348138933855"
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-fiy-orange text-white font-bold text-lg rounded-xl hover:bg-fiy-orange-light transition-all duration-300 hover:shadow-lg hover:shadow-fiy-orange/25 hover:-translate-y-0.5"
          >
            Book a Free Consultation
            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="https://wa.me/2348138933855"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/10 text-white font-bold text-lg rounded-xl border border-white/25 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/60">
          <a
            href="tel:+2348138933855"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Phone size={16} />
            <span>+234 813 893 3855</span>
          </a>
          <span className="hidden sm:block w-1 h-1 bg-white/30 rounded-full" />
          <span>32 Darlington St, Mokola Hill, Ibadan</span>
        </div>
      </div>
    </section>
  )
}

import { Home, Building2, Zap, Battery, MessageSquare, Settings } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Residential Solar Installation',
    description:
      'Reliable solar solutions designed for homes. Power your household with clean, uninterrupted energy — and say goodbye to fuel costs.',
    image: '/family-house-solar.jpg',
    benefit: 'Lower bills, quieter home, reliable power',
  },
  {
    icon: Building2,
    title: 'Commercial Solar Installation',
    description:
      'Reduce operating costs and keep your business running with dependable solar power systems built for commercial scale.',
    image: '/solar outdoor.webp',
    benefit: 'Cut costs, stay operational, grow confidently',
  },
  {
    icon: Zap,
    title: 'Solar Inverter Systems',
    description:
      'Efficient inverter solutions that deliver uninterrupted power supply for your essential appliances and equipment.',
    image: '/inverter-01.webp',
    benefit: 'Seamless power, zero interruptions',
  },
  {
    icon: Battery,
    title: 'Solar Battery Storage',
    description:
      'Store excess energy for use during outages or nighttime. Never be left in the dark again.',
    image: '/solar-battery-01.jpg',
    benefit: 'Power day and night, rain or shine',
  },
  {
    icon: MessageSquare,
    title: 'Energy Consultation',
    description:
      'Expert guidance to help you choose the most effective and affordable solar solution for your specific needs.',
    image: '/solar technician.webp',
    benefit: 'Right solution, right budget, right first time',
  },
  {
    icon: Settings,
    title: 'Solar Maintenance',
    description:
      'Professional maintenance and support to keep your solar system performing at its best for years to come.',
    image: '/Team-Blinx-Solar-In-Action-4.webp',
    benefit: 'Long-lasting performance, total peace of mind',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 section-fade">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-fiy-orange text-sm font-semibold tracking-widest uppercase mb-4">
            What We Do
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-fiy-dark max-w-3xl mx-auto leading-tight">
            Complete Solar Solutions
            <br />
            <span className="text-fiy-blue">For Every Need</span>
          </h2>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {services.map((service, index) => {
            const Icon = service.icon
            const isReversed = index % 2 !== 0

            return (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isReversed ? 'lg:direction-rtl' : ''
                }`}
              >
                <div className={`${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="w-14 h-14 rounded-2xl bg-fiy-blue/10 flex items-center justify-center mb-6">
                    <Icon size={24} className="text-fiy-blue" />
                  </div>
                  <h3 className="font-heading text-2xl lg:text-3xl font-bold text-fiy-dark mb-4">
                    {service.title}
                  </h3>
                  <p className="text-fiy-dark/65 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fiy-orange/10 border border-fiy-orange/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-fiy-orange" />
                    <span className="text-sm font-medium text-fiy-orange">
                      {service.benefit}
                    </span>
                  </div>
                </div>

                <div className={`${isReversed ? 'lg:order-1' : ''}`}>
                  <div className="relative rounded-3xl overflow-hidden group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-fiy-blue-dark/30 to-transparent opacity-60" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

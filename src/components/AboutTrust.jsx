import { MapPin, Shield, Wrench, Users } from 'lucide-react'

const trustPoints = [
  {
    icon: Shield,
    label: 'Professional Installation',
  },
  {
    icon: Wrench,
    label: 'Ongoing Maintenance',
  },
  {
    icon: Users,
    label: 'Expert Team',
  },
  {
    icon: MapPin,
    label: 'Based in Ibadan',
  },
]

export default function AboutTrust() {
  return (
    <section className="bg-fiy-light py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-fiy-orange/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 section-fade">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <span className="inline-block text-fiy-orange text-sm font-semibold tracking-widest uppercase mb-4">
              About FIYTECH
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-fiy-dark leading-tight mb-6">
              Your Trusted Solar
              <br />
              <span className="text-fiy-blue">Energy Partner</span>
            </h2>
            <p className="text-fiy-dark/70 text-lg leading-relaxed mb-8">
              FIYTECH Solar and Power Solutions provides reliable solar energy,
              inverter, battery, and electrical power solutions for homes, shops,
              offices, and commercial facilities across Ibadan.
            </p>
            <p className="text-fiy-dark/60 leading-relaxed mb-10">
              We specialize in designing and installing quality solar systems
              tailored to your specific power needs. Our team combines technical
              expertise with a commitment to customer satisfaction, ensuring every
              installation delivers lasting performance and value.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {trustPoints.map((point) => {
                const Icon = point.icon
                return (
                  <div
                    key={point.label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-fiy-blue/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-fiy-blue" />
                    </div>
                    <span className="text-sm font-medium text-fiy-dark">
                      {point.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-fiy-blue/10">
              <img
                src="/install-01.jpg"
                alt="FIYTECH solar installation team"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fiy-blue-dark/40 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl shadow-black/5 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-fiy-orange flex items-center justify-center">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-fiy-dark/50 font-medium">
                    Located in
                  </p>
                  <p className="text-sm font-bold text-fiy-dark">
                    Mokola, Ibadan
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-fiy-orange/10 rounded-2xl rotate-12" />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { img: '/install-02.jpg', alt: 'Residential installation' },
            { img: '/install-03.png', alt: 'Commercial installation' },
            { img: '/install-04.jpg', alt: 'Battery system' },
            { img: '/install-05.jpg', alt: 'Solar panels' },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-fiy-blue/0 group-hover:bg-fiy-blue/20 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

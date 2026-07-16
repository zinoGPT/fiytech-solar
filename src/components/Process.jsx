import { MessageSquare, Lightbulb, Wrench, Headphones } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Consultation',
    description:
      'We discuss your power needs, assess your location, and understand your budget to recommend the best solution.',
    image: '/Solar-Starter-Installation-2.webp',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Solution Design',
    description:
      'Our engineers design a custom solar system tailored to your specific power requirements and property layout.',
    image: '/Solar-Team-Lifting-solar-panel-to-the-roof.webp',
  },
  {
    icon: Wrench,
    number: '03',
    title: 'Professional Installation',
    description:
      'Our expert team installs your system with precision, ensuring optimal performance and safety.',
    image: '/Team-Blinx-Solar-In-Action-4.webp',
  },
  {
    icon: Headphones,
    number: '04',
    title: 'Ongoing Support',
    description:
      'We provide maintenance and support to keep your system performing at its best for years to come.',
    image: '/solar technician.webp',
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-white py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 section-fade">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-fiy-orange text-sm font-semibold tracking-widest uppercase mb-4">
            How It Works
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-fiy-dark max-w-3xl mx-auto leading-tight">
            Getting Started Is
            <br />
            <span className="text-fiy-blue">Simple</span>
          </h2>
          <p className="mt-6 text-fiy-dark/60 text-lg max-w-2xl mx-auto">
            From consultation to installation, we make the process straightforward
            and stress-free.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isEven = index % 2 === 0

            return (
              <div
                key={step.number}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  isEven ? '' : 'lg:direction-rtl'
                }`}
              >
                <div className={`${isEven ? '' : 'lg:order-2'}`}>
                  <div className="relative rounded-3xl overflow-hidden group">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-72 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-fiy-blue-dark/40 to-transparent" />
                    <div className="absolute top-6 left-6 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center">
                      <span className="font-heading text-xl font-bold text-fiy-blue">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`${isEven ? '' : 'lg:order-1'}`}>
                  <div className="w-12 h-12 rounded-xl bg-fiy-orange/10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-fiy-orange" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-fiy-dark mb-3">
                    {step.title}
                  </h3>
                  <p className="text-fiy-dark/65 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

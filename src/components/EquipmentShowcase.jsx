export default function EquipmentShowcase() {
  const inverters = [
    { img: '/inverter-01.webp', label: 'Solar Inverter' },
    { img: '/inverter-02.webp', label: 'Inverter System' },
    { img: '/inverter-03.webp', label: 'Power Inverter' },
  ]

  const batteries = [
    { img: '/solar-battery-01.jpg', label: 'Battery Storage' },
    { img: '/solar-battery-02.jpg', label: 'Power Battery' },
    { img: '/solar-battery-03.jpg', label: 'Energy Storage' },
    { img: '/solar-battery-04.jpg', label: 'Solar Battery' },
  ]

  return (
    <section
      id="equipment"
      className="bg-fiy-light py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-fiy-orange/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 section-fade">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-fiy-orange text-sm font-semibold tracking-widest uppercase mb-4">
            Quality Equipment
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-fiy-dark max-w-3xl mx-auto leading-tight">
            Premium Products Built
            <br />
            <span className="text-fiy-blue">To Last</span>
          </h2>
          <p className="mt-6 text-fiy-dark/60 text-lg max-w-2xl mx-auto">
            We use only quality inverters, batteries, and solar panels to ensure
            your system performs reliably for years.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="font-heading text-xl font-bold text-fiy-dark mb-8 text-center">
            Inverter Systems
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {inverters.map((item, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 card-shine"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-fiy-light">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <p className="text-center font-heading font-semibold text-fiy-dark">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-xl font-bold text-fiy-dark mb-8 text-center">
            Battery Storage
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {batteries.map((item, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fiy-blue-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white font-heading font-semibold text-sm">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

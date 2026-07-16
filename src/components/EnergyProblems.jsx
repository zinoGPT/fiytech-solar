import {
  Zap,
  Fuel,
  Volume2,
  Building2,
  TrendingUp,
} from 'lucide-react'

const problems = [
  {
    icon: Zap,
    title: 'Frequent Blackouts',
    description:
      'Power goes out multiple times a day, disrupting everything from cooking to children studying.',
  },
  {
    icon: Fuel,
    title: 'Rising Fuel Costs',
    description:
      'Spending thousands weekly on petrol and diesel just to keep basic appliances running.',
  },
  {
    icon: Volume2,
    title: 'Generator Noise & Fumes',
    description:
      'Constant generator noise, toxic fumes, and the hassle of regular maintenance.',
  },
  {
    icon: Building2,
    title: 'Business Interruptions',
    description:
      'Lost customers, failed transactions, and spoiled goods when power fails at your shop or office.',
  },
  {
    icon: TrendingUp,
    title: 'Sky-High Electricity Bills',
    description:
      'Monthly bills that keep increasing even when the supply remains unreliable.',
  },
]

export default function EnergyProblems() {
  return (
    <section className="bg-fiy-blue py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-fiy-orange/30 to-transparent" />

      <div className="absolute top-10 right-0 w-80 h-80 bg-fiy-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-fiy-blue-light/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 section-fade">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-fiy-orange text-sm font-semibold tracking-widest uppercase mb-4">
            The Problem
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
            You Deserve Better Than
            <br />
            <span className="text-gradient">Unreliable Power</span>
          </h2>
          <p className="mt-6 text-white/60 text-lg max-w-2xl mx-auto">
            If any of this sounds familiar, you're not alone. Millions of
            Nigerians face the same daily power challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <div
                key={problem.title}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-fiy-orange/30 transition-all duration-500 card-shine"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-fiy-orange/15 flex items-center justify-center mb-4 group-hover:bg-fiy-orange/25 transition-colors duration-300">
                  <Icon size={22} className="text-fiy-orange" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2">
                  {problem.title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed">
                  {problem.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/70 text-lg font-medium">
            There's a better way to power your life.
          </p>
          <div className="mt-4 w-16 h-1 bg-fiy-orange mx-auto rounded-full" />
        </div>
      </div>
    </section>
  )
}

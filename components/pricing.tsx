"use client"

import { Check } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function Pricing() {
  const { t } = useLanguage()

  const plans = [
    {
      name: t("pricing.plan1.name"),
      price: t("pricing.plan1.price"),
      period: t("pricing.plan1.period"),
      description: t("pricing.plan1.desc"),
      features: [
        t("pricing.plan1.feat1"),
        t("pricing.plan1.feat2"),
        t("pricing.plan1.feat3"),
        t("pricing.plan1.feat4"),
        t("pricing.plan1.feat5"),
      ],
      highlighted: false,
    },
    {
      name: t("pricing.plan2.name"),
      price: t("pricing.plan2.price"),
      period: t("pricing.plan2.period"),
      description: t("pricing.plan2.desc"),
      features: [
        t("pricing.plan2.feat1"),
        t("pricing.plan2.feat2"),
        t("pricing.plan2.feat3"),
        t("pricing.plan2.feat4"),
        t("pricing.plan2.feat5"),
        t("pricing.plan2.feat6"),
        t("pricing.plan2.feat7"),
      ],
      highlighted: true,
    },
    {
      name: t("pricing.plan3.name"),
      price: t("pricing.plan3.price"),
      period: t("pricing.plan3.period"),
      description: t("pricing.plan3.desc"),
      features: [
        t("pricing.plan3.feat1"),
        t("pricing.plan3.feat2"),
        t("pricing.plan3.feat3"),
        t("pricing.plan3.feat4"),
        t("pricing.plan3.feat5"),
        t("pricing.plan3.feat6"),
        t("pricing.plan3.feat7"),
        t("pricing.plan3.feat8"),
      ],
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-16 px-4 sm:px-6 md:py-14 lg:px-14 bg-[rgba(255,255,255,1)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">{t("pricing.title")}</h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">{t("pricing.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`p-6 md:p-8 rounded-3xl flex flex-col transition-all duration-300 hover:translate-y-[-8px] bg-foreground ${
                plan.highlighted
                  ? "bg-black text-white shadow-[0_20px_80px_-20px_rgba(0,0,0,0.3)] hover:shadow-[0_30px_100px_-20px_rgba(0,0,0,0.4)] md:scale-105"
                  : "bg-white shadow-[0_20px_80px_-20px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_100px_-20px_rgba(0,0,0,0.2)] ring-1 ring-gray-200"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <h3 className="text-xl md:text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl md:text-5xl font-bold">{plan.price}</span>
                  <span className={`text-base md:text-lg ${plan.highlighted ? "text-gray-300" : "text-gray-600"}`}>
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`text-sm md:text-base leading-relaxed ${plan.highlighted ? "text-gray-300" : "text-gray-600"}`}
                >
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-white" : "text-black"}`}
                    />
                    <span className="text-sm md:text-base leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`w-full py-3 md:py-4 rounded-full text-center text-sm md:text-base font-semibold transition-all ${
                  plan.highlighted ? "bg-white text-black hover:bg-gray-100" : "bg-black text-white hover:bg-gray-900"
                }`}
              >
                {t("pricing.cta")}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-xs md:text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
          {t("pricing.footer")}
        </p>
      </div>
    </section>
  )
}

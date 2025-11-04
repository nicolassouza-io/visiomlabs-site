"use client"

import { useLanguage } from "@/lib/language-context"

export default function Process() {
  const { t } = useLanguage()

  const steps = [
    {
      number: "01",
      title: t("process.step1.title"),
      description: t("process.step1.desc"),
    },
    {
      number: "02",
      title: t("process.step2.title"),
      description: t("process.step2.desc"),
    },
    {
      number: "03",
      title: t("process.step3.title"),
      description: t("process.step3.desc"),
    },
    {
      number: "04",
      title: t("process.step4.title"),
      description: t("process.step4.desc"),
    },
  ]

  return (
    <section id="process" className="py-16 px-4 sm:px-6 bg-white lg:px-14 md:py-14">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{t("process.title")}</h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">{t("process.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6" style={{ animationDelay: `${index * 0.1}s` }}>
              <div
                className="text-5xl md:text-6xl font-bold text-black opacity-20 animate-pulse-number"
                style={{ animationDelay: `${index * 0.75}s` }}
              >
                {step.number}
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

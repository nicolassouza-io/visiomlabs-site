"use client"

import { useLanguage } from "@/lib/language-context"

export default function Results() {
  const { t } = useLanguage()

  const cases = [
    {
      metric: t("results.case1.metric"),
      time: t("results.case1.time"),
      client: t("results.case1.client"),
      description: t("results.case1.desc"),
    },
    {
      metric: t("results.case2.metric"),
      time: t("results.case2.time"),
      client: t("results.case2.client"),
      description: t("results.case2.desc"),
    },
    {
      metric: t("results.case3.metric"),
      time: t("results.case3.time"),
      client: t("results.case3.client"),
      description: t("results.case3.desc"),
    },
  ]

  return (
    <section id="results" className="py-16 px-4 sm:px-6 bg-black text-white md:py-14 lg:px-14">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{t("results.title")}</h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto text-[rgba(255,255,255,1)]">{t("results.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className="bg-white text-black p-6 md:p-8 rounded-3xl hover:translate-y-[-8px] transition-all duration-300 group shadow-[0_20px_80px_-20px_rgba(255,255,255,0.15)] hover:shadow-[0_30px_100px_-20px_rgba(255,255,255,0.25)]"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="space-y-3">
                <div className="text-3xl md:text-4xl font-bold leading-tight text-center whitespace-pre-line">
                  {caseStudy.metric}
                </div>
                <div className="text-sm text-gray-600 leading-snug text-center">{caseStudy.time}</div>
                <div className="text-base font-semibold leading-snug pt-2 text-center">{caseStudy.client}</div>
                <p className="text-sm text-gray-700 leading-relaxed pt-2 text-center">{caseStudy.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

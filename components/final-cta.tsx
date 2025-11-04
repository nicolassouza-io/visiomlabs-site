"use client"

import { useLanguage } from "@/lib/language-context"

export default function FinalCTA() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white md:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">{t("cta.title")}</h2>
        <p className="text-base md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto text-pretty">{t("cta.subtitle")}</p>
        <a
          href="mailto:hello@visiomlabs.com"
          className="inline-block px-8 md:px-10 py-4 md:py-5 bg-white text-black text-base md:text-lg font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
        >
          {t("cta.button")}
        </a>
      </div>
    </section>
  )
}

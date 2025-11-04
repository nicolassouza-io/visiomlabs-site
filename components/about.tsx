"use client"

import { useLanguage } from "@/lib/language-context"

export default function About() {
  const { t } = useLanguage()

  return (
    <section className="py-16 px-4 sm:px-6 bg-[rgba(243,243,243,1)] md:py-14 lg:px-14">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{t("about.title")}</h2>
        <p className="text-base md:text-lg text-gray-600 leading-relaxed">{t("about.desc")}</p>
      </div>
    </section>
  )
}

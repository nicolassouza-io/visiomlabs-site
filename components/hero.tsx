"use client"

import { useLanguage } from "@/lib/language-context"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="px-4 sm:px-6 lg:px-14 py-14 pt-24 border-[rgba(255,255,255,1)]">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in text-balance lg:text-6xl">
          {t("hero.title")}
        </h1>
        <p
          className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in text-pretty"
          style={{ animationDelay: "0.1s" }}
        >
          {t("hero.subtitle")}
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-4 bg-black text-white text-base md:text-lg rounded-full hover:bg-gray-900 transition-all duration-300 animate-fade-in shadow-lg hover:shadow-2xl hover:scale-105"
          style={{ animationDelay: "0.2s" }}
        >
          {t("hero.cta")}
        </a>
        <p className="mt-6 text-xs md:text-sm text-gray-500 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          {t("hero.social")}
        </p>
      </div>
    </section>
  )
}

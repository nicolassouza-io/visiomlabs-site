"use client"

import { useLanguage } from "@/lib/language-context"

export default function TrustedBy() {
  const { t } = useLanguage()

  const logos = ["Brand A", "Brand B", "Brand C", "Brand D", "Brand E", "Brand F"]
  const duplicatedLogos = [...logos, ...logos]

  return (
    <section className="py-12 px-4 sm:px-6 overflow-hidden bg-[rgba(243,243,243,1)] lg:px-8 md:py-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-xs md:text-sm mb-8 uppercase tracking-wider text-foreground">
          {t("trusted.title")}
        </p>
        <div className="relative">
          {/* Left fade gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          {/* Right fade gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex gap-12 md:gap-16 animate-scroll">
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="text-lg md:text-xl font-bold opacity-40 hover:opacity-100 transition-opacity duration-300 whitespace-nowrap flex-shrink-0"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

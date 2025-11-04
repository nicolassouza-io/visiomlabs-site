"use client"

import { useLanguage } from "@/lib/language-context"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-[rgba(255,255,255,1)] px-8 py-8">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <div className="text-2xl font-bold tracking-tight px-0 py-0 mx-auto">VisiomLabs</div>
        <p className="text-sm text-gray-600 max-w-md mx-auto">{t("footer.tagline")}</p>
        <p className="text-xs text-gray-500 px-0 mx-auto">© 2025 VisiomLabs. {t("footer.rights")}</p>
      </div>
    </footer>
  )
}

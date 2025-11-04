"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import LanguageSwitcher from "./language-switcher"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto sm:px-6 px-2 lg:px-6 py-0 my-0">
        <div className="flex justify-between items-center md:justify-between gap-0 mx-0 my-0 h-16">
          {/* Mobile: Menu button on left */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full hover:bg-black/5 transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Mobile: Logo in center, Desktop: Logo on left */}
          <div className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0 text-lg md:text-xl font-bold">
            VisiomLabs
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm hover:opacity-60 transition-opacity">
              {t("nav.services")}
            </a>
            <a href="#results" className="text-sm hover:opacity-60 transition-opacity">
              {t("nav.results")}
            </a>
            <a href="#process" className="text-sm hover:opacity-60 transition-opacity">
              {t("nav.process")}
            </a>
            <a href="#pricing" className="text-sm hover:opacity-60 transition-opacity">
              {t("nav.pricing")}
            </a>
            <a href="#contact" className="text-sm hover:opacity-60 transition-opacity">
              {t("nav.contact")}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            <a
              href="#contact"
              className="px-6 py-2 bg-black text-white text-sm rounded-full hover:bg-white hover:text-black transition-all shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.4)]"
            >
              {t("nav.cta")}
            </a>
          </div>

          {/* Mobile: Language switcher on right */}
          <div className="md:hidden scale-90">
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-[0_8px_20px_-4px_rgba(0,0,0,0.15)]">
          <nav className="flex flex-col p-4 gap-4">
            <a href="#services" className="text-sm py-2" onClick={() => setMobileMenuOpen(false)}>
              {t("nav.services")}
            </a>
            <a href="#results" className="text-sm py-2" onClick={() => setMobileMenuOpen(false)}>
              {t("nav.results")}
            </a>
            <a href="#process" className="text-sm py-2" onClick={() => setMobileMenuOpen(false)}>
              {t("nav.process")}
            </a>
            <a href="#pricing" className="text-sm py-2" onClick={() => setMobileMenuOpen(false)}>
              {t("nav.pricing")}
            </a>
            <a href="#contact" className="text-sm py-2" onClick={() => setMobileMenuOpen(false)}>
              {t("nav.contact")}
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-black text-white text-sm text-center rounded-full hover:bg-white hover:text-black transition-all shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("nav.cta")}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

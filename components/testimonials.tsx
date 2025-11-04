"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function Testimonials() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      quote: t("testimonials.quote1"),
      author: t("testimonials.author1"),
      role: t("testimonials.role1"),
    },
    {
      quote: t("testimonials.quote2"),
      author: t("testimonials.author2"),
      role: t("testimonials.role2"),
    },
    {
      quote: t("testimonials.quote3"),
      author: t("testimonials.author3"),
      role: t("testimonials.role3"),
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 px-4 sm:px-6 text-white md:py-14 lg:px-14 bg-foreground">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 md:mb-16 text-center">
          {t("testimonials.title")}
        </h2>

        <div className="relative">
          <div className="bg-white text-black p-8 md:p-12 rounded-3xl min-h-[400px] md:min-h-[350px] flex flex-col justify-between shadow-[0_20px_80px_-20px_rgba(255,255,255,0.15)]">
            <div className="flex-1 flex flex-col justify-center">
              <p className="text-base md:text-lg leading-relaxed mb-8">"{testimonials[currentIndex].quote}"</p>
              <div className="flex flex-col gap-1">
                <p className="font-bold text-base md:text-lg">{testimonials[currentIndex].author}</p>
                <p className="text-sm md:text-base text-gray-600">{testimonials[currentIndex].role}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={goToPrev}
              className="p-2 rounded-full hover:bg-white hover:text-black transition-colors shadow-[0_4px_20px_-4px_rgba(255,255,255,0.2)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-white w-8" : "bg-gray-600"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-2 rounded-full hover:bg-white hover:text-black transition-colors shadow-[0_4px_20px_-4px_rgba(255,255,255,0.2)]"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

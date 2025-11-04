"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "de" | "fr" | "es" | "it" | "pt"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    "nav.services": "Services",
    "nav.results": "Results",
    "nav.process": "Process",
    "nav.pricing": "Pricing",
    "nav.contact": "Contact",
    "nav.cta": "Schedule a Call",

    // Hero
    "hero.title": "Performance Marketing That Delivers Real Growth",
    "hero.subtitle":
      "We help European brands scale with data-driven Meta and Google campaigns. No fluff, just measurable results.",
    "hero.cta": "Schedule a Call",
    "hero.social": "Trusted by 50+ European brands • €2M+ in ad spend managed",

    // Trusted By
    "trusted.title": "Trusted by Leading European Brands",

    // Results
    "results.title": "Real Results That Speak.",
    "results.subtitle": "We don't just run ads—we drive measurable business growth.",
    "results.case1.metric": "+320% ROI\nGrowth",
    "results.case1.time": "in 60 days",
    "results.case1.client": "Swiss fintech campaign",
    "results.case1.desc":
      "Transformed their digital presence with data-driven Meta and Google campaigns, delivering measurable growth across all KPIs and exceptional returns.",
    "results.case2.metric": "€2.4M in\nRevenue",
    "results.case2.time": "in Q1 2024",
    "results.case2.client": "German e-commerce brand",
    "results.case2.desc":
      "Scaled their online sales through optimized Meta campaigns and strategic audience targeting with full-funnel approach and dynamic product ads.",
    "results.case3.metric": "45% CPA\nReduction",
    "results.case3.time": "within 90 days",
    "results.case3.client": "French SaaS company",
    "results.case3.desc":
      "Reduced customer acquisition costs while maintaining lead quality through advanced campaign optimization and strategic audience refinement.",

    // Process
    "process.title": "A Clear, Proven Process.",
    "process.subtitle": "From strategy to execution, we handle everything.",
    "process.step1.title": "Discovery & Strategy",
    "process.step1.desc": "We analyze your business, audience, and competitors to build a custom growth plan.",
    "process.step2.title": "Campaign Setup",
    "process.step2.desc": "We create high-converting ads and set up tracking for full transparency.",
    "process.step3.title": "Launch & Optimize",
    "process.step3.desc": "We launch campaigns and continuously optimize for maximum ROI.",
    "process.step4.title": "Scale & Report",
    "process.step4.desc": "We scale what works and provide clear, actionable reports every week.",

    // Testimonials
    "testimonials.title": "What Clients Say.",
    "testimonials.quote1":
      "Working with VisiomLabs completely transformed our digital marketing approach. Their data-driven strategies and deep understanding of the European market helped us achieve a 320% ROI in just two months. The team is professional, responsive, and truly invested in our success. They don't just run campaigns—they become a strategic partner in your growth.",
    "testimonials.author1": "Marcus Weber",
    "testimonials.role1": "CEO, TechFlow Solutions",
    "testimonials.quote2":
      "The results speak for themselves. VisiomLabs helped us scale from €50K to €2.4M in quarterly revenue through Meta and Google campaigns. Their expertise in audience targeting and creative optimization is unmatched. What impressed me most was their transparency and weekly reporting—we always knew exactly where our budget was going and what returns we were getting.",
    "testimonials.author2": "Sophie Dubois",
    "testimonials.role2": "Marketing Director, StyleHub Paris",
    "testimonials.quote3":
      "After working with three other agencies, VisiomLabs was the first to actually deliver on their promises. They reduced our CPA by 45% while improving lead quality. Their understanding of the European market nuances and compliance requirements saved us from costly mistakes. I highly recommend them to any serious business looking to scale.",
    "testimonials.author3": "Thomas Schneider",
    "testimonials.role3": "Founder, CloudMetrics GmbH",

    // Pricing
    "pricing.title": "Choose Your Growth Plan",
    "pricing.subtitle": "Tailored marketing solutions for European brands ready to scale.",
    "pricing.plan1.name": "Starter",
    "pricing.plan1.price": "€350",
    "pricing.plan1.period": "/month",
    "pricing.plan1.desc": "Perfect for small businesses testing performance marketing",
    "pricing.plan1.feat1": "Meta Ads OR Google Ads management",
    "pricing.plan1.feat2": "Up to €2,000 monthly ad spend",
    "pricing.plan1.feat3": "Monthly performance reports",
    "pricing.plan1.feat4": "Email support",
    "pricing.plan1.feat5": "Basic conversion tracking",
    "pricing.plan2.name": "Growth",
    "pricing.plan2.price": "€650",
    "pricing.plan2.period": "/month",
    "pricing.plan2.desc": "For growing brands ready to scale their campaigns",
    "pricing.plan2.feat1": "Meta Ads AND Google Ads management",
    "pricing.plan2.feat2": "Up to €10,000 monthly ad spend",
    "pricing.plan2.feat3": "Bi-weekly performance reports",
    "pricing.plan2.feat4": "Priority email & call support",
    "pricing.plan2.feat5": "Advanced conversion tracking & analytics",
    "pricing.plan2.feat6": "A/B testing & creative optimization",
    "pricing.plan2.feat7": "Audience research & segmentation",
    "pricing.plan3.name": "Premium",
    "pricing.plan3.price": "€1,000",
    "pricing.plan3.period": "/month",
    "pricing.plan3.desc": "For established brands seeking maximum growth",
    "pricing.plan3.feat1": "Full-funnel Meta & Google Ads strategy",
    "pricing.plan3.feat2": "Unlimited monthly ad spend",
    "pricing.plan3.feat3": "Weekly performance reports & strategy calls",
    "pricing.plan3.feat4": "Dedicated account manager",
    "pricing.plan3.feat5": "Advanced analytics & custom dashboards",
    "pricing.plan3.feat6": "Continuous A/B testing & optimization",
    "pricing.plan3.feat7": "Landing page optimization consulting",
    "pricing.plan3.feat8": "Competitor analysis & market insights",
    "pricing.cta": "Get Started",
    "pricing.footer":
      "All plans include professional ad creative guidance, compliance support for European markets, and transparent monthly reporting.",

    // About
    "about.title": "Why VisiomLabs?",
    "about.desc":
      "We're a European performance marketing agency specializing in Meta and Google Ads. We combine data-driven strategies with deep market knowledge to help brands scale profitably.",

    // Final CTA
    "cta.title": "Ready to Scale Your Business?",
    "cta.subtitle": "Let's discuss how we can help you achieve measurable growth.",
    "cta.button": "Schedule a Call",

    // Footer
    "footer.tagline": "Performance marketing for European brands.",
    "footer.rights": "All rights reserved.",
  },
  de: {
    // Header
    "nav.services": "Leistungen",
    "nav.results": "Ergebnisse",
    "nav.process": "Prozess",
    "nav.pricing": "Preise",
    "nav.contact": "Kontakt",
    "nav.cta": "Termin vereinbaren",

    // Hero
    "hero.title": "Performance Marketing mit echtem Wachstum",
    "hero.subtitle":
      "Wir helfen europäischen Marken mit datengesteuerten Meta- und Google-Kampagnen zu skalieren. Keine leeren Versprechen, nur messbare Ergebnisse.",
    "hero.cta": "Termin vereinbaren",
    "hero.social": "Vertraut von 50+ europäischen Marken • €2M+ verwaltetes Werbebudget",

    // Trusted By
    "trusted.title": "Vertraut von führenden europäischen Marken",

    // Results
    "results.title": "Echte Ergebnisse, die sprechen.",
    "results.subtitle": "Wir schalten nicht nur Anzeigen – wir treiben messbares Geschäftswachstum voran.",
    "results.case1.metric": "+320% ROI\nWachstum",
    "results.case1.time": "in 60 Tagen",
    "results.case1.client": "Schweizer Fintech-Kampagne",
    "results.case1.desc":
      "Transformation ihrer digitalen Präsenz durch datengesteuerte Meta- und Google-Kampagnen mit messbarem Wachstum über alle KPIs und außergewöhnlichen Ergebnissen.",
    "results.case2.metric": "€2,4M an\nUmsatz",
    "results.case2.time": "im Q1 2024",
    "results.case2.client": "Deutsche E-Commerce-Marke",
    "results.case2.desc":
      "Skalierung des Online-Umsatzes durch optimierte Meta-Kampagnen und strategisches Zielgruppen-Targeting mit Full-Funnel-Ansatz und dynamischen Produktanzeigen.",
    "results.case3.metric": "45% CPA\nReduzierung",
    "results.case3.time": "innerhalb von 90 Tagen",
    "results.case3.client": "Französisches SaaS-Unternehmen",
    "results.case3.desc":
      "Reduzierung der Kundenakquisitionskosten bei gleichbleibender Lead-Qualität durch fortschrittliche Kampagnenoptimierung und strategische Zielgruppenverfeinerung.",

    // Process
    "process.title": "Ein klarer, bewährter Prozess.",
    "process.subtitle": "Von der Strategie bis zur Umsetzung kümmern wir uns um alles.",
    "process.step1.title": "Analyse & Strategie",
    "process.step1.desc":
      "Wir analysieren Ihr Unternehmen, Ihre Zielgruppe und Wettbewerber für einen maßgeschneiderten Wachstumsplan.",
    "process.step2.title": "Kampagnen-Setup",
    "process.step2.desc": "Wir erstellen hochkonvertierende Anzeigen und richten Tracking für volle Transparenz ein.",
    "process.step3.title": "Start & Optimierung",
    "process.step3.desc": "Wir starten Kampagnen und optimieren kontinuierlich für maximalen ROI.",
    "process.step4.title": "Skalierung & Reporting",
    "process.step4.desc": "Wir skalieren, was funktioniert, und liefern jede Woche klare, umsetzbare Berichte.",

    // Testimonials
    "testimonials.title": "Was Kunden sagen.",
    "testimonials.quote1":
      "Die Zusammenarbeit mit VisiomLabs hat unseren digitalen Marketing-Ansatz komplett transformiert. Ihre datengesteuerten Strategien und tiefes Verständnis des europäischen Marktes halfen uns, einen 320% ROI in nur zwei Monaten zu erreichen. Das Team ist professionell, reaktionsschnell und wirklich an unserem Erfolg interessiert.",
    "testimonials.author1": "Marcus Weber",
    "testimonials.role1": "CEO, TechFlow Solutions",
    "testimonials.quote2":
      "Die Ergebnisse sprechen für sich. VisiomLabs half uns, von €50K auf €2,4M Quartalsumsatz durch Meta- und Google-Kampagnen zu skalieren. Ihre Expertise im Zielgruppen-Targeting und kreativer Optimierung ist unübertroffen. Am meisten beeindruckte mich ihre Transparenz und wöchentliches Reporting.",
    "testimonials.author2": "Sophie Dubois",
    "testimonials.role2": "Marketing Director, StyleHub Paris",
    "testimonials.quote3":
      "Nach der Zusammenarbeit mit drei anderen Agenturen war VisiomLabs die erste, die ihre Versprechen tatsächlich einhielt. Sie reduzierten unseren CPA um 45% bei verbesserter Lead-Qualität. Ihr Verständnis der europäischen Marktnuancen rettete uns vor kostspieligen Fehlern.",
    "testimonials.author3": "Thomas Schneider",
    "testimonials.role3": "Gründer, CloudMetrics GmbH",

    // Pricing
    "pricing.title": "Wählen Sie Ihren Wachstumsplan",
    "pricing.subtitle": "Maßgeschneiderte Marketing-Lösungen für europäische Marken.",
    "pricing.plan1.name": "Starter",
    "pricing.plan1.price": "€350",
    "pricing.plan1.period": "/Monat",
    "pricing.plan1.desc": "Perfekt für kleine Unternehmen, die Performance Marketing testen",
    "pricing.plan1.feat1": "Meta Ads ODER Google Ads Management",
    "pricing.plan1.feat2": "Bis zu €2.000 monatliches Werbebudget",
    "pricing.plan1.feat3": "Monatliche Performance-Berichte",
    "pricing.plan1.feat4": "E-Mail-Support",
    "pricing.plan1.feat5": "Basis Conversion-Tracking",
    "pricing.plan2.name": "Growth",
    "pricing.plan2.price": "€650",
    "pricing.plan2.period": "/Monat",
    "pricing.plan2.desc": "Für wachsende Marken bereit zum Skalieren",
    "pricing.plan2.feat1": "Meta Ads UND Google Ads Management",
    "pricing.plan2.feat2": "Bis zu €10.000 monatliches Werbebudget",
    "pricing.plan2.feat3": "Zweiwöchentliche Performance-Berichte",
    "pricing.plan2.feat4": "Prioritäts-E-Mail & Telefon-Support",
    "pricing.plan2.feat5": "Erweitertes Conversion-Tracking & Analytics",
    "pricing.plan2.feat6": "A/B-Testing & kreative Optimierung",
    "pricing.plan2.feat7": "Zielgruppenforschung & Segmentierung",
    "pricing.plan3.name": "Premium",
    "pricing.plan3.price": "€1.000",
    "pricing.plan3.period": "/Monat",
    "pricing.plan3.desc": "Für etablierte Marken mit maximalem Wachstum",
    "pricing.plan3.feat1": "Full-Funnel Meta & Google Ads Strategie",
    "pricing.plan3.feat2": "Unbegrenztes monatliches Werbebudget",
    "pricing.plan3.feat3": "Wöchentliche Berichte & Strategie-Calls",
    "pricing.plan3.feat4": "Dedizierter Account Manager",
    "pricing.plan3.feat5": "Erweiterte Analytics & Custom Dashboards",
    "pricing.plan3.feat6": "Kontinuierliches A/B-Testing & Optimierung",
    "pricing.plan3.feat7": "Landing Page Optimierungs-Beratung",
    "pricing.plan3.feat8": "Wettbewerbsanalyse & Markteinblicke",
    "pricing.cta": "Jetzt starten",
    "pricing.footer":
      "Alle Pläne beinhalten professionelle Anzeigen-Kreativ-Beratung, Compliance-Support für europäische Märkte und transparentes monatliches Reporting.",

    // About
    "about.title": "Warum VisiomLabs?",
    "about.desc":
      "Wir sind eine europäische Performance-Marketing-Agentur spezialisiert auf Meta und Google Ads. Wir kombinieren datengesteuerte Strategien mit tiefem Marktwissen, um Marken profitabel zu skalieren.",

    // Final CTA
    "cta.title": "Bereit, Ihr Geschäft zu skalieren?",
    "cta.subtitle": "Lassen Sie uns besprechen, wie wir Ihnen zu messbarem Wachstum verhelfen können.",
    "cta.button": "Termin vereinbaren",

    // Footer
    "footer.tagline": "Performance Marketing für europäische Marken.",
    "footer.rights": "Alle Rechte vorbehalten.",
  },
  fr: {
    // Header
    "nav.services": "Services",
    "nav.results": "Résultats",
    "nav.process": "Processus",
    "nav.pricing": "Tarifs",
    "nav.contact": "Contact",
    "nav.cta": "Planifier un appel",

    // Hero
    "hero.title": "Marketing de Performance qui Génère une Croissance Réelle",
    "hero.subtitle":
      "Nous aidons les marques européennes à se développer avec des campagnes Meta et Google basées sur les données. Pas de blabla, juste des résultats mesurables.",
    "hero.cta": "Planifier un appel",
    "hero.social": "Approuvé par 50+ marques européennes • €2M+ de budget publicitaire géré",

    // Trusted By
    "trusted.title": "Approuvé par les Grandes Marques Européennes",

    // Results
    "results.title": "De Vrais Résultats qui Parlent.",
    "results.subtitle": "Nous ne faisons que diffuser des annonces—nous générons une croissance commerciale mesurable.",
    "results.case1.metric": "+320% ROI\nCroissance",
    "results.case1.time": "en 60 jours",
    "results.case1.client": "Campagne fintech suisse",
    "results.case1.desc":
      "Transformation de leur présence digitale avec des campagnes Meta et Google basées sur les données, générant une croissance mesurable sur tous les KPI et des résultats exceptionnels.",
    "results.case2.metric": "€2,4M de\nRevenus",
    "results.case2.time": "au T1 2024",
    "results.case2.client": "Marque e-commerce allemande",
    "results.case2.desc":
      "Augmentation des ventes en ligne grâce à des campagnes Meta optimisées et un ciblage d'audience stratégique avec approche full-funnel et annonces produits dynamiques.",
    "results.case3.metric": "45% CPA\nRéduction",
    "results.case3.time": "en 90 jours",
    "results.case3.client": "Entreprise SaaS française",
    "results.case3.desc":
      "Réduction des coûts d'acquisition client tout en maintenant la qualité des leads grâce à une optimisation avancée des campagnes et un raffinement stratégique de l'audience.",

    // Process
    "process.title": "Un Processus Clair et Éprouvé.",
    "process.subtitle": "De la stratégie à l'exécution, nous gérons tout.",
    "process.step1.title": "Découverte & Stratégie",
    "process.step1.desc":
      "Nous analysons votre entreprise, votre audience et vos concurrents pour créer un plan de croissance personnalisé.",
    "process.step2.title": "Configuration de Campagne",
    "process.step2.desc":
      "Nous créons des annonces à fort taux de conversion et configurons le suivi pour une transparence totale.",
    "process.step3.title": "Lancement & Optimisation",
    "process.step3.desc": "Nous lançons les campagnes et optimisons continuellement pour un ROI maximal.",
    "process.step4.title": "Échelle & Rapport",
    "process.step4.desc":
      "Nous développons ce qui fonctionne et fournissons des rapports clairs et exploitables chaque semaine.",

    // Testimonials
    "testimonials.title": "Ce que Disent les Clients.",
    "testimonials.quote1":
      "Travailler avec VisiomLabs a complètement transformé notre approche du marketing digital. Leurs stratégies basées sur les données et leur compréhension approfondie du marché européen nous ont aidés à atteindre un ROI de 320% en seulement deux mois. L'équipe est professionnelle, réactive et vraiment investie dans notre succès.",
    "testimonials.author1": "Marcus Weber",
    "testimonials.role1": "PDG, TechFlow Solutions",
    "testimonials.quote2":
      "Les résultats parlent d'eux-mêmes. VisiomLabs nous a aidés à passer de 50K€ à 2,4M€ de revenus trimestriels grâce aux campagnes Meta et Google. Leur expertise en ciblage d'audience et optimisation créative est inégalée. Ce qui m'a le plus impressionné, c'est leur transparence et leurs rapports hebdomadaires.",
    "testimonials.author2": "Sophie Dubois",
    "testimonials.role2": "Directrice Marketing, StyleHub Paris",
    "testimonials.quote3":
      "Après avoir travaillé avec trois autres agences, VisiomLabs a été la première à vraiment tenir ses promesses. Ils ont réduit notre CPA de 45% tout en améliorant la qualité des leads. Leur compréhension des nuances du marché européen nous a évité des erreurs coûteuses.",
    "testimonials.author3": "Thomas Schneider",
    "testimonials.role3": "Fondateur, CloudMetrics GmbH",

    // Pricing
    "pricing.title": "Choisissez Votre Plan de Croissance",
    "pricing.subtitle": "Solutions marketing sur mesure pour les marques européennes prêtes à se développer.",
    "pricing.plan1.name": "Starter",
    "pricing.plan1.price": "€350",
    "pricing.plan1.period": "/mois",
    "pricing.plan1.desc": "Parfait pour les petites entreprises testant le marketing de performance",
    "pricing.plan1.feat1": "Gestion Meta Ads OU Google Ads",
    "pricing.plan1.feat2": "Jusqu'à €2 000 de budget publicitaire mensuel",
    "pricing.plan1.feat3": "Rapports de performance mensuels",
    "pricing.plan1.feat4": "Support par e-mail",
    "pricing.plan1.feat5": "Suivi de conversion de base",
    "pricing.plan2.name": "Growth",
    "pricing.plan2.price": "€650",
    "pricing.plan2.period": "/mois",
    "pricing.plan2.desc": "Pour les marques en croissance prêtes à développer leurs campagnes",
    "pricing.plan2.feat1": "Gestion Meta Ads ET Google Ads",
    "pricing.plan2.feat2": "Jusqu'à €10 000 de budget publicitaire mensuel",
    "pricing.plan2.feat3": "Rapports de performance bimensuels",
    "pricing.plan2.feat4": "Support prioritaire par e-mail et téléphone",
    "pricing.plan2.feat5": "Suivi de conversion et analytics avancés",
    "pricing.plan2.feat6": "Tests A/B et optimisation créative",
    "pricing.plan2.feat7": "Recherche et segmentation d'audience",
    "pricing.plan3.name": "Premium",
    "pricing.plan3.price": "€1 000",
    "pricing.plan3.period": "/mois",
    "pricing.plan3.desc": "Pour les marques établies recherchant une croissance maximale",
    "pricing.plan3.feat1": "Stratégie Meta & Google Ads full-funnel",
    "pricing.plan3.feat2": "Budget publicitaire mensuel illimité",
    "pricing.plan3.feat3": "Rapports hebdomadaires et appels stratégiques",
    "pricing.plan3.feat4": "Gestionnaire de compte dédié",
    "pricing.plan3.feat5": "Analytics avancés et tableaux de bord personnalisés",
    "pricing.plan3.feat6": "Tests A/B et optimisation continus",
    "pricing.plan3.feat7": "Conseil en optimisation de landing page",
    "pricing.plan3.feat8": "Analyse concurrentielle et insights marché",
    "pricing.cta": "Commencer",
    "pricing.footer":
      "Tous les plans incluent des conseils créatifs publicitaires professionnels, un support de conformité pour les marchés européens et des rapports mensuels transparents.",

    // About
    "about.title": "Pourquoi VisiomLabs?",
    "about.desc":
      "Nous sommes une agence européenne de marketing de performance spécialisée dans Meta et Google Ads. Nous combinons des stratégies basées sur les données avec une connaissance approfondie du marché pour aider les marques à se développer de manière rentable.",

    // Final CTA
    "cta.title": "Prêt à Développer Votre Entreprise?",
    "cta.subtitle": "Discutons de la façon dont nous pouvons vous aider à atteindre une croissance mesurable.",
    "cta.button": "Planifier un appel",

    // Footer
    "footer.tagline": "Marketing de performance pour les marques européennes.",
    "footer.rights": "Tous droits réservés.",
  },
  es: {
    // Header
    "nav.services": "Servicios",
    "nav.results": "Resultados",
    "nav.process": "Proceso",
    "nav.pricing": "Precios",
    "nav.contact": "Contacto",
    "nav.cta": "Agendar una llamada",

    // Hero
    "hero.title": "Marketing de Rendimiento que Genera Crecimiento Real",
    "hero.subtitle":
      "Ayudamos a marcas europeas a escalar con campañas de Meta y Google basadas en datos. Sin palabrería, solo resultados medibles.",
    "hero.cta": "Agendar una llamada",
    "hero.social": "Confiado por 50+ marcas europeas • €2M+ en presupuesto publicitario gestionado",

    // Trusted By
    "trusted.title": "Confiado por Marcas Europeas Líderes",

    // Results
    "results.title": "Resultados Reales que Hablan.",
    "results.subtitle": "No solo ejecutamos anuncios—impulsamos crecimiento empresarial medible.",
    "results.case1.metric": "+320% ROI\nCrecimiento",
    "results.case1.time": "en 60 días",
    "results.case1.client": "Campaña fintech suiza",
    "results.case1.desc":
      "Transformamos su presencia digital con campañas de Meta y Google basadas en datos, generando crecimiento medible en todos los KPI y resultados excepcionales.",
    "results.case2.metric": "€2,4M en\nIngresos",
    "results.case2.time": "en Q1 2024",
    "results.case2.client": "Marca e-commerce alemana",
    "results.case2.desc":
      "Escalamos sus ventas online mediante campañas Meta optimizadas y targeting estratégico de audiencia con enfoque full-funnel y anuncios dinámicos de productos.",
    "results.case3.metric": "45% CPA\nReducción",
    "results.case3.time": "en 90 días",
    "results.case3.client": "Empresa SaaS francesa",
    "results.case3.desc":
      "Redujimos los costos de adquisición de clientes manteniendo la calidad de leads mediante optimización avanzada de campañas y refinamiento estratégico de audiencia.",

    // Process
    "process.title": "Un Proceso Claro y Probado.",
    "process.subtitle": "Desde la estrategia hasta la ejecución, nos encargamos de todo.",
    "process.step1.title": "Descubrimiento y Estrategia",
    "process.step1.desc":
      "Analizamos su negocio, audiencia y competidores para crear un plan de crecimiento personalizado.",
    "process.step2.title": "Configuración de Campaña",
    "process.step2.desc": "Creamos anuncios de alta conversión y configuramos el seguimiento para total transparencia.",
    "process.step3.title": "Lanzamiento y Optimización",
    "process.step3.desc": "Lanzamos campañas y optimizamos continuamente para máximo ROI.",
    "process.step4.title": "Escala e Informes",
    "process.step4.desc": "Escalamos lo que funciona y proporcionamos informes claros y accionables cada semana.",

    // Testimonials
    "testimonials.title": "Lo que Dicen los Clientes.",
    "testimonials.quote1":
      "Trabajar con VisiomLabs transformó completamente nuestro enfoque de marketing digital. Sus estrategias basadas en datos y profundo conocimiento del mercado europeo nos ayudaron a lograr un ROI del 320% en solo dos meses. El equipo es profesional, receptivo y verdaderamente comprometido con nuestro éxito.",
    "testimonials.author1": "Marcus Weber",
    "testimonials.role1": "CEO, TechFlow Solutions",
    "testimonials.quote2":
      "Los resultados hablan por sí mismos. VisiomLabs nos ayudó a escalar de €50K a €2,4M en ingresos trimestrales mediante campañas de Meta y Google. Su experiencia en targeting de audiencia y optimización creativa es inigualable. Lo que más me impresionó fue su transparencia y reportes semanales.",
    "testimonials.author2": "Sophie Dubois",
    "testimonials.role2": "Directora de Marketing, StyleHub Paris",
    "testimonials.quote3":
      "Después de trabajar con tres agencias, VisiomLabs fue la primera en cumplir realmente sus promesas. Redujeron nuestro CPA en un 45% mejorando la calidad de leads. Su comprensión de los matices del mercado europeo nos salvó de errores costosos.",
    "testimonials.author3": "Thomas Schneider",
    "testimonials.role3": "Fundador, CloudMetrics GmbH",

    // Pricing
    "pricing.title": "Elija Su Plan de Crecimiento",
    "pricing.subtitle": "Soluciones de marketing personalizadas para marcas europeas listas para escalar.",
    "pricing.plan1.name": "Starter",
    "pricing.plan1.price": "€350",
    "pricing.plan1.period": "/mes",
    "pricing.plan1.desc": "Perfecto para pequeñas empresas probando marketing de rendimiento",
    "pricing.plan1.feat1": "Gestión de Meta Ads O Google Ads",
    "pricing.plan1.feat2": "Hasta €2.000 de presupuesto publicitario mensual",
    "pricing.plan1.feat3": "Informes de rendimiento mensuales",
    "pricing.plan1.feat4": "Soporte por correo electrónico",
    "pricing.plan1.feat5": "Seguimiento de conversión básico",
    "pricing.plan2.name": "Growth",
    "pricing.plan2.price": "€650",
    "pricing.plan2.period": "/mes",
    "pricing.plan2.desc": "Para marcas en crecimiento listas para escalar sus campañas",
    "pricing.plan2.feat1": "Gestión de Meta Ads Y Google Ads",
    "pricing.plan2.feat2": "Hasta €10.000 de presupuesto publicitario mensual",
    "pricing.plan2.feat3": "Informes de rendimiento quincenales",
    "pricing.plan2.feat4": "Soporte prioritario por correo y teléfono",
    "pricing.plan2.feat5": "Seguimiento de conversión y analytics avanzados",
    "pricing.plan2.feat6": "Pruebas A/B y optimización creativa",
    "pricing.plan2.feat7": "Investigación y segmentación de audiencia",
    "pricing.plan3.name": "Premium",
    "pricing.plan3.price": "€1.000",
    "pricing.plan3.period": "/mes",
    "pricing.plan3.desc": "Para marcas establecidas que buscan máximo crecimiento",
    "pricing.plan3.feat1": "Estrategia Meta & Google Ads full-funnel",
    "pricing.plan3.feat2": "Presupuesto publicitario mensual ilimitado",
    "pricing.plan3.feat3": "Informes semanales y llamadas estratégicas",
    "pricing.plan3.feat4": "Gestor de cuenta dedicado",
    "pricing.plan3.feat5": "Analytics avanzados y dashboards personalizados",
    "pricing.plan3.feat6": "Pruebas A/B y optimización continua",
    "pricing.plan3.feat7": "Consultoría de optimización de landing page",
    "pricing.plan3.feat8": "Análisis competitivo e insights de mercado",
    "pricing.cta": "Comenzar",
    "pricing.footer":
      "Todos los planes incluyen orientación creativa publicitaria profesional, soporte de cumplimiento para mercados europeos e informes mensuales transparentes.",

    // About
    "about.title": "¿Por qué VisiomLabs?",
    "about.desc":
      "Somos una agencia europea de marketing de rendimiento especializada en Meta y Google Ads. Combinamos estrategias basadas en datos con profundo conocimiento del mercado para ayudar a las marcas a escalar de manera rentable.",

    // Final CTA
    "cta.title": "¿Listo para Escalar Su Negocio?",
    "cta.subtitle": "Hablemos sobre cómo podemos ayudarle a lograr un crecimiento medible.",
    "cta.button": "Agendar una llamada",

    // Footer
    "footer.tagline": "Marketing de rendimiento para marcas europeas.",
    "footer.rights": "Todos los derechos reservados.",
  },
  it: {
    // Header
    "nav.services": "Servizi",
    "nav.results": "Risultati",
    "nav.process": "Processo",
    "nav.pricing": "Prezzi",
    "nav.contact": "Contatto",
    "nav.cta": "Prenota una chiamata",

    // Hero
    "hero.title": "Performance Marketing che Genera Crescita Reale",
    "hero.subtitle":
      "Aiutiamo i brand europei a scalare con campagne Meta e Google basate sui dati. Niente chiacchiere, solo risultati misurabili.",
    "hero.cta": "Prenota una chiamata",
    "hero.social": "Scelto da 50+ brand europei • €2M+ di budget pubblicitario gestito",

    // Trusted By
    "trusted.title": "Scelto dai Principali Brand Europei",

    // Results
    "results.title": "Risultati Reali che Parlano.",
    "results.subtitle": "Non ci limitiamo a pubblicare annunci—generiamo crescita aziendale misurabile.",
    "results.case1.metric": "+320% ROI\nCrescita",
    "results.case1.time": "in 60 giorni",
    "results.case1.client": "Campagna fintech svizzera",
    "results.case1.desc":
      "Trasformato la loro presenza digitale con campagne Meta e Google basate sui dati, generando crescita misurabile su tutti i KPI e risultati eccezionali.",
    "results.case2.metric": "€2,4M di\nFatturato",
    "results.case2.time": "nel Q1 2024",
    "results.case2.client": "Brand e-commerce tedesco",
    "results.case2.desc":
      "Scalato le vendite online attraverso campagne Meta ottimizzate e targeting strategico del pubblico con approccio full-funnel e annunci dinamici di prodotto.",
    "results.case3.metric": "45% CPA\nRiduzione",
    "results.case3.time": "entro 90 giorni",
    "results.case3.client": "Azienda SaaS francese",
    "results.case3.desc":
      "Ridotto i costi di acquisizione clienti mantenendo la qualità dei lead attraverso ottimizzazione avanzata delle campagne e raffinamento strategico del pubblico.",

    // Process
    "process.title": "Un Processo Chiaro e Collaudato.",
    "process.subtitle": "Dalla strategia all'esecuzione, gestiamo tutto.",
    "process.step1.title": "Scoperta e Strategia",
    "process.step1.desc":
      "Analizziamo la tua azienda, il pubblico e i concorrenti per creare un piano di crescita personalizzato.",
    "process.step2.title": "Configurazione Campagna",
    "process.step2.desc": "Creiamo annunci ad alta conversione e configuriamo il tracking per totale trasparenza.",
    "process.step3.title": "Lancio e Ottimizzazione",
    "process.step3.desc": "Lanciamo le campagne e ottimizziamo continuamente per massimo ROI.",
    "process.step4.title": "Scala e Report",
    "process.step4.desc": "Scaliamo ciò che funziona e forniamo report chiari e attuabili ogni settimana.",

    // Testimonials
    "testimonials.title": "Cosa Dicono i Clienti.",
    "testimonials.quote1":
      "Lavorare con VisiomLabs ha completamente trasformato il nostro approccio al marketing digitale. Le loro strategie basate sui dati e la profonda comprensione del mercato europeo ci hanno aiutato a raggiungere un ROI del 320% in soli due mesi. Il team è professionale, reattivo e veramente investito nel nostro successo.",
    "testimonials.author1": "Marcus Weber",
    "testimonials.role1": "CEO, TechFlow Solutions",
    "testimonials.quote2":
      "I risultati parlano da soli. VisiomLabs ci ha aiutato a scalare da €50K a €2,4M di fatturato trimestrale attraverso campagne Meta e Google. La loro esperienza nel targeting del pubblico e nell'ottimizzazione creativa è impareggiabile. Ciò che mi ha colpito di più è stata la loro trasparenza e i report settimanali.",
    "testimonials.author2": "Sophie Dubois",
    "testimonials.role2": "Direttore Marketing, StyleHub Paris",
    "testimonials.quote3":
      "Dopo aver lavorato con tre altre agenzie, VisiomLabs è stata la prima a mantenere davvero le promesse. Hanno ridotto il nostro CPA del 45% migliorando la qualità dei lead. La loro comprensione delle sfumature del mercato europeo ci ha salvato da errori costosi.",
    "testimonials.author3": "Thomas Schneider",
    "testimonials.role3": "Fondatore, CloudMetrics GmbH",

    // Pricing
    "pricing.title": "Scegli il Tuo Piano di Crescita",
    "pricing.subtitle": "Soluzioni di marketing su misura per brand europei pronti a scalare.",
    "pricing.plan1.name": "Starter",
    "pricing.plan1.price": "€350",
    "pricing.plan1.period": "/mese",
    "pricing.plan1.desc": "Perfetto per piccole imprese che testano il performance marketing",
    "pricing.plan1.feat1": "Gestione Meta Ads O Google Ads",
    "pricing.plan1.feat2": "Fino a €2.000 di budget pubblicitario mensile",
    "pricing.plan1.feat3": "Report di performance mensili",
    "pricing.plan1.feat4": "Supporto via email",
    "pricing.plan1.feat5": "Tracking conversioni base",
    "pricing.plan2.name": "Growth",
    "pricing.plan2.price": "€650",
    "pricing.plan2.period": "/mese",
    "pricing.plan2.desc": "Per brand in crescita pronti a scalare le campagne",
    "pricing.plan2.feat1": "Gestione Meta Ads E Google Ads",
    "pricing.plan2.feat2": "Fino a €10.000 di budget pubblicitario mensile",
    "pricing.plan2.feat3": "Report di performance bisettimanali",
    "pricing.plan2.feat4": "Supporto prioritario via email e telefono",
    "pricing.plan2.feat5": "Tracking conversioni e analytics avanzati",
    "pricing.plan2.feat6": "Test A/B e ottimizzazione creativa",
    "pricing.plan2.feat7": "Ricerca e segmentazione del pubblico",
    "pricing.plan3.name": "Premium",
    "pricing.plan3.price": "€1.000",
    "pricing.plan3.period": "/mese",
    "pricing.plan3.desc": "Per brand affermati che cercano massima crescita",
    "pricing.plan3.feat1": "Strategia Meta & Google Ads full-funnel",
    "pricing.plan3.feat2": "Budget pubblicitario mensile illimitato",
    "pricing.plan3.feat3": "Report settimanali e chiamate strategiche",
    "pricing.plan3.feat4": "Account manager dedicato",
    "pricing.plan3.feat5": "Analytics avanzati e dashboard personalizzati",
    "pricing.plan3.feat6": "Test A/B e ottimizzazione continua",
    "pricing.plan3.feat7": "Consulenza ottimizzazione landing page",
    "pricing.plan3.feat8": "Analisi competitiva e insights di mercato",
    "pricing.cta": "Inizia",
    "pricing.footer":
      "Tutti i piani includono consulenza creativa pubblicitaria professionale, supporto conformità per mercati europei e reporting mensile trasparente.",

    // About
    "about.title": "Perché VisiomLabs?",
    "about.desc":
      "Siamo un'agenzia europea di performance marketing specializzata in Meta e Google Ads. Combiniamo strategie basate sui dati con profonda conoscenza del mercato per aiutare i brand a scalare in modo redditizio.",

    // Final CTA
    "cta.title": "Pronto a Scalare il Tuo Business?",
    "cta.subtitle": "Parliamo di come possiamo aiutarti a raggiungere una crescita misurabile.",
    "cta.button": "Prenota una chiamata",

    // Footer
    "footer.tagline": "Performance marketing per brand europei.",
    "footer.rights": "Tutti i diritti riservati.",
  },
  pt: {
    // Header
    "nav.services": "Serviços",
    "nav.results": "Resultados",
    "nav.process": "Processo",
    "nav.pricing": "Preços",
    "nav.contact": "Contato",
    "nav.cta": "Agendar uma chamada",

    // Hero
    "hero.title": "Marketing de Performance que Gera Crescimento Real",
    "hero.subtitle":
      "Ajudamos marcas europeias a escalar com campanhas Meta e Google baseadas em dados. Sem enrolação, apenas resultados mensuráveis.",
    "hero.cta": "Agendar uma chamada",
    "hero.social": "Confiado por 50+ marcas europeas • €2M+ em orçamento publicitário gerenciado",

    // Trusted By
    "trusted.title": "Confiado pelas Principais Marcas Europeias",

    // Results
    "results.title": "Resultados Reais que Falam.",
    "results.subtitle": "Não apenas veiculamos anúncios—geramos crescimento empresarial mensurável.",
    "results.case1.metric": "+320% ROI\nCrescimento",
    "results.case1.time": "em 60 dias",
    "results.case1.client": "Campanha fintech suíça",
    "results.case1.desc":
      "Transformamos sua presença digital com campanhas Meta e Google baseadas em dados, gerando crescimento mensurável em todos os KPIs e resultados excepcionais.",
    "results.case2.metric": "€2,4M em\nReceita",
    "results.case2.time": "no Q1 2024",
    "results.case2.client": "Marca e-commerce alemã",
    "results.case2.desc":
      "Escalamos suas vendas online através de campanhas Meta otimizadas e segmentação estratégica de público com abordagem full-funnel e anúncios dinâmicos de produtos.",
    "results.case3.metric": "45% redução\nCPA",
    "results.case3.time": "em 90 dias",
    "results.case3.client": "Empresa SaaS francesa",
    "results.case3.desc":
      "Reduzimos os custos de aquisição de clientes mantendo a qualidade dos leads através de otimização avançada de campanhas e refinamento estratégico de público.",

    // Process
    "process.title": "Um Processo Claro e Comprovado.",
    "process.subtitle": "Da estratégia à execução, cuidamos de tudo.",
    "process.step1.title": "Descoberta e Estratégia",
    "process.step1.desc":
      "Analisamos seu negócio, público e concorrentes para criar um plano de crescimento personalizado.",
    "process.step2.title": "Configuração de Campanha",
    "process.step2.desc": "Criamos anúncios de alta conversão e configuramos rastreamento para total transparência.",
    "process.step3.title": "Lançamento e Otimização",
    "process.step3.desc": "Lançamos campanhas e otimizamos continuamente para máximo ROI.",
    "process.step4.title": "Escala e Relatórios",
    "process.step4.desc": "Escalamos o que funciona e fornecemos relatórios claros e acionáveis toda semana.",

    // Testimonials
    "testimonials.title": "O que os Clientes Dizem.",
    "testimonials.quote1":
      "Trabalhar com a VisiomLabs transformou completamente nossa abordagem de marketing digital. Suas estratégias baseadas em dados e profundo entendimento do mercado europeu nos ajudaram a alcançar um ROI de 320% em apenas dois meses. A equipe é profissional, responsiva e verdadeiramente investida em nosso sucesso.",
    "testimonials.author1": "Marcus Weber",
    "testimonials.role1": "CEO, TechFlow Solutions",
    "testimonials.quote2":
      "Os resultados falam por si. A VisiomLabs nos ajudou a escalar de €50K para €2,4M em receita trimestral através de campanhas Meta e Google. Sua expertise em segmentação de público e otimização criativa é incomparável. O que mais me impressionou foi sua transparência e relatórios semanais.",
    "testimonials.author2": "Sophie Dubois",
    "testimonials.role2": "Diretora de Marketing, StyleHub Paris",
    "testimonials.quote3":
      "Depois de trabalhar com três outras agências, a VisiomLabs foi a primeira a realmente cumprir suas promessas. Eles reduziram nosso CPA em 45% melhorando a qualidade dos leads. Seu entendimento das nuances do mercado europeu nos salvou de erros custosos.",
    "testimonials.author3": "Thomas Schneider",
    "testimonials.role3": "Fundador, CloudMetrics GmbH",

    // Pricing
    "pricing.title": "Escolha Seu Plano de Crescimento",
    "pricing.subtitle": "Soluções de marketing personalizadas para marcas europeias prontas para escalar.",
    "pricing.plan1.name": "Starter",
    "pricing.plan1.price": "€350",
    "pricing.plan1.period": "/mês",
    "pricing.plan1.desc": "Perfeito para pequenas empresas testando marketing de performance",
    "pricing.plan1.feat1": "Gestão de Meta Ads OU Google Ads",
    "pricing.plan1.feat2": "Até €2.000 de orçamento publicitário mensal",
    "pricing.plan1.feat3": "Relatórios de performance mensais",
    "pricing.plan1.feat4": "Suporte por e-mail",
    "pricing.plan1.feat5": "Rastreamento de conversão básico",
    "pricing.plan2.name": "Growth",
    "pricing.plan2.price": "€650",
    "pricing.plan2.period": "/mês",
    "pricing.plan2.desc": "Para marcas em crescimento prontas para escalar suas campanhas",
    "pricing.plan2.feat1": "Gestão de Meta Ads E Google Ads",
    "pricing.plan2.feat2": "Até €10.000 de orçamento publicitário mensal",
    "pricing.plan2.feat3": "Relatórios de performance quinzenais",
    "pricing.plan2.feat4": "Suporte prioritário por e-mail e telefone",
    "pricing.plan2.feat5": "Rastreamento de conversão e analytics avançados",
    "pricing.plan2.feat6": "Testes A/B e otimização criativa",
    "pricing.plan2.feat7": "Pesquisa e segmentação de público",
    "pricing.plan3.name": "Premium",
    "pricing.plan3.price": "€1.000",
    "pricing.plan3.period": "/mês",
    "pricing.plan3.desc": "Para marcas estabelecidas buscando crescimento máximo",
    "pricing.plan3.feat1": "Estratégia Meta & Google Ads full-funnel",
    "pricing.plan3.feat2": "Orçamento publicitário mensal ilimitado",
    "pricing.plan3.feat3": "Relatórios semanais e chamadas estratégicas",
    "pricing.plan3.feat4": "Gerente de conta dedicado",
    "pricing.plan3.feat5": "Analytics avançados e dashboards personalizados",
    "pricing.plan3.feat6": "Testes A/B e otimização contínua",
    "pricing.plan3.feat7": "Consultoria de otimização de landing page",
    "pricing.plan3.feat8": "Análise competitiva e insights de mercado",
    "pricing.cta": "Começar",
    "pricing.footer":
      "Todos os planos incluem orientação criativa publicitária profissional, suporte de conformidade para mercados europeus e relatórios mensais transparentes.",

    // About
    "about.title": "Por que VisiomLabs?",
    "about.desc":
      "Somos uma agência europeia de marketing de performance especializada em Meta e Google Ads. Combinamos estratégias baseadas em dados com profundo conhecimento de mercado para ajudar marcas a escalar de forma lucrativa.",

    // Final CTA
    "cta.title": "Pronto para Escalar Seu Negócio?",
    "cta.subtitle": "Vamos discutir como podemos ajudá-lo a alcançar crescimento mensurável.",
    "cta.button": "Agendar uma chamada",

    // Footer
    "footer.tagline": "Marketing de performance para marcas europeias.",
    "footer.rights": "Todos os direitos reservados.",
  },
}

const detectBrowserLanguage = (): Language => {
  if (typeof window === "undefined") return "en"

  const browserLang = navigator.language.toLowerCase().split("-")[0]
  const supportedLangs: Language[] = ["en", "de", "fr", "es", "it", "pt"]

  return supportedLangs.includes(browserLang as Language) ? (browserLang as Language) : "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const detectedLang = detectBrowserLanguage()
    setLanguage(detectedLang)
  }, [])

  const t = (key: string): string => {
    return translations[language]?.[key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "kh"

interface Translations {
  [key: string]: {
    en: string
    kh: string
  }
}

export const translations: Translations = {
  nav_home: { en: "Home", kh: "ទំព័រដើម" },
  nav_about: { en: "About", kh: "អំពីខ្ញុំ" },
  nav_experience: { en: "Experience", kh: "បទពិសោធន៍" },
  nav_projects: { en: "Projects", kh: "គម្រោង" },
  nav_contact: { en: "Contact", kh: "ទំនាក់ទំនង" },
  hero_greeting: { en: "Hi, I'm", kh: "សួស្តី ខ្ញុំគឺ" },
  hero_name: { en: "Kong Dev", kh: "គង់ ដេវ" },
  hero_role: { en: "Full Stack Developer", kh: "អ្នកអភិវឌ្ឍន៍ Full Stack" },
  hero_description: {
    en: "I'm a passionate Software Engineer currently working at Chip Mong Bank. I specialize in building robust, scalable, and secure applications with modern web technologies.",
    kh: "ខ្ញុំគឺជាវិស្វករកម្មវិធីដែលមានចំណង់ចំណូលចិត្ត បច្ចុប្បន្នកំពុងធ្វើការនៅធនាគារ ជីប ម៉ុង។ ខ្ញុំមានជំនាញក្នុងការកសាងកម្មវិធីដែលរឹងមាំ អាចពង្រីកបាន និងមានសុវត្ថិភាព ជាមួយនឹងបច្ចេកវិទ្យាបណ្ដាញទំនើប។",
  },
  hero_hire_me: { en: "Hire me", kh: "ជួលខ្ញុំ" },
  hero_lets_talk: { en: "Let's talk", kh: "និយាយជាមួយគ្នា" },
  contact_title: { en: "Get In Touch", kh: "ទាក់ទងមកខ្ញុំ" },
  contact_subtitle: {
    en: "Let's collaborate on the next big banking innovation.",
    kh: "តោះសហការគ្នាលើការច្នៃប្រឌិតធនាគារដ៏អស្ចារ្យបន្ទាប់។",
  },
  contact_name: { en: "Name", kh: "ឈ្មោះ" },
  contact_email: { en: "Email", kh: "អ៊ីមែល" },
  contact_message: { en: "Message", kh: "សារ" },
  contact_send: { en: "Send Message", kh: "ផ្ញើសារ" },
  about_title: { en: "About Me", kh: "អំពីខ្ញុំ" },
  about_desc: {
    en: "I am a passionate Programmer at Chip Mong Bank with a focus on building robust, scalable, and secure applications. My expertise lies in modern web technologies and banking systems.",
    kh: "ខ្ញុំគឺជាអ្នកសរសេរកម្មវិធីដែលមានចំណង់ចំណូលចិត្តនៅធនាគារ ជីប ម៉ុង ដោយផ្តោតលើការកសាងកម្មវិធីដែលរឹងមាំ អាចពង្រីកបាន និងមានសុវត្ថិភាព។ ជំនាញរបស់ខ្ញុំគឺស្ថិតនៅលើបច្ចេកវិទ្យាបណ្ដាញទំនើប និងប្រព័ន្ធធនាគារ។",
  },
  exp_title: { en: "Professional Experience", kh: "បទពិសោធន៍ការងារ" },
  exp_bank_role: { en: "Full Stack Programmer", kh: "អ្នកសរសេរកម្មវិធី Full Stack" },
  exp_bank_desc: {
    en: "Developing and maintaining core banking features, ensuring high security standards and seamless user experience for digital banking customers.",
    kh: "អភិវឌ្ឍ និងថែទាំមុខងារស្នូលរបស់ធនាគារ ដោយធានានូវស្តង់ដារសុវត្ថិភាពខ្ពស់ និងបទពិសោធន៍អ្នកប្រើប្រាស់ដ៏រលូនសម្រាប់អតិថិជនធនាគារឌីជីថល។",
  },
  projects_title: { en: "Featured Projects", kh: "គម្រោងសំខាន់ៗ" },
  project_banking_app: { en: "Next-Gen Mobile Banking", kh: "កម្មវិធីធនាគារចល័តជំនាន់ថ្មី" },
  project_internal_tool: { en: "Internal Operations Dashboard", kh: "ផ្ទាំងគ្រប់គ្រងប្រតិបត្តិការផ្ទៃក្នុង" },
  theme_light: { en: "Light", kh: "ពន្លឺ" },
  theme_dark: { en: "Dark", kh: "ងងឹត" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLang = localStorage.getItem("pref-lang") as Language
    if (savedLang && (savedLang === "en" || savedLang === "kh")) {
      setLanguage(savedLang)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("pref-lang", lang)
  }

  const t = (key: string) => {
    return translations[key]?.[language] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

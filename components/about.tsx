"use client"
import { useLanguage } from "@/components/language-provider"

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 bg-muted/50 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 space-y-8 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t("about_title")}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{t("about_desc")}</p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Front-end</h4>
                <p className="text-sm text-muted-foreground">Next.js, React, Tailwind CSS, TypeScript</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Back-end</h4>
                <p className="text-sm text-muted-foreground">Node.js, PostgreSQL, REST APIs, Microservices</p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square bg-primary/5 rounded-2xl border border-primary/10 flex items-center justify-center p-12">
              <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
              <div className="relative text-primary text-9xl font-bold opacity-20">CB</div>
              <div className="absolute bottom-4 right-4 text-xs font-mono text-primary/40">SECURE_BY_DESIGN</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

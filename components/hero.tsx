"use client"
import { useLanguage } from "@/components/language-provider"
import { Github, Linkedin, Twitter, Send } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="relative order-2 lg:order-1 lg:h-[600px] flex items-center justify-center animate-scale-in">
          <div className="relative z-10 w-full max-w-[450px] aspect-square rounded-full overflow-hidden border-8 border-primary/10 shadow-2xl">
            <Image
              src="/images/image.png"
              alt="Kong Dev Profile"
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-[100px] -z-10" />
        </div>

        <div className="space-y-8 animate-fade-in relative z-10 order-1 lg:order-2">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-medium text-foreground/80 tracking-tight">
              {t("hero_greeting")}
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1]">
              <span className="text-primary block">{t("hero_name")}</span>
            </h1>
            <div className="flex items-center text-xl md:text-2xl font-mono text-foreground/60">
              <span className="animate-typewriter">Junior Developer</span>
            </div>
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed font-medium">
            {t("hero_description")}
          </p>

          <div className="flex gap-6 pt-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a
              href="https://t.me/Kong_KEAT"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
            >
              <Send className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

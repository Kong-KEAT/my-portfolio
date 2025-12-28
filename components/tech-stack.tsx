"use client"

import { useLanguage } from "@/components/language-provider"
import { motion } from "framer-motion"

const technologies = [
  { name: "Kotlin", icon: "/images/image.png" }, // Using provided image as source for icons
  { name: "Go", icon: "/go-programming-language-logo.jpg" },
  { name: "Dart", icon: "/dart-logo.png" },
  { name: "HTML5", icon: "/html5-logo.png" },
  { name: "CSS3", icon: "/css3-logo.png" },
  { name: "JavaScript", icon: "/javascript-logo.png" },
  { name: "TypeScript", icon: "/typescript-logo.png" },
  { name: "React", icon: "/react-logo.png" },
  { name: "Node.js", icon: "/nodejs-logo.png" },
  { name: "Python", icon: "/python-logo.png" },
  { name: "C++", icon: "/cpp-logo.jpg" },
  { name: "Java", icon: "/java-logo.png" },
  { name: "PHP", icon: "/php-logo.png" },
  { name: "Swift", icon: "/swift-logo.png" },
]

export function TechStack() {
  const { language } = useLanguage()

  return (
    <section className="py-24 overflow-hidden bg-background">
      <div className="container px-4 mx-auto mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
          {language === "en" ? "Technical Expertise" : "ជំនាញបច្ចេកទេស"}
        </h2>
        <p className="text-muted-foreground max-w-[700px] mx-auto">
          {language === "en"
            ? "I leverage a modern technology stack to build robust financial solutions."
            : "ខ្ញុំប្រើប្រាស់បច្ចេកវិទ្យាទំនើប ដើម្បីកសាងដំណោះស្រាយហិរញ្ញវត្ថុដ៏រឹងមាំ។"}
        </p>
      </div>

      <div className="relative flex flex-col gap-10">
        {/* Infinite Scrolling Marquee */}
        <div className="flex overflow-hidden select-none gap-10 group">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{
              duration: 30,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="flex flex-nowrap shrink-0 gap-10 min-w-full"
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-4 w-32 h-32 shrink-0 group/icon"
              >
                <div className="w-20 h-20 rounded-full bg-white dark:bg-white shadow-lg border-2 border-transparent group-hover/icon:border-primary/50 transition-all duration-300 flex items-center justify-center p-4">
                  <img src={tech.icon || "/placeholder.svg"} alt={tech.name} className="w-full h-full object-contain" />
                </div>
                <span className="text-sm font-medium opacity-70 group-hover/icon:opacity-100 transition-opacity">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Second row in reverse */}
        <div className="flex overflow-hidden select-none gap-10 group">
          <motion.div
            initial={{ x: "-50%" }}
            animate={{ x: 0 }}
            transition={{
              duration: 40,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="flex flex-nowrap shrink-0 gap-10 min-w-full"
          >
            {[...technologies.reverse(), ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-4 w-32 h-32 shrink-0 group/icon"
              >
                <div className="w-20 h-20 rounded-full bg-white dark:bg-white shadow-lg border-2 border-transparent group-hover/icon:border-primary/50 transition-all duration-300 flex items-center justify-center p-4">
                  <img src={tech.icon || "/placeholder.svg"} alt={tech.name} className="w-full h-full object-contain" />
                </div>
                <span className="text-sm font-medium opacity-70 group-hover/icon:opacity-100 transition-opacity">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

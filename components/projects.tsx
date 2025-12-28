"use client"
import { useLanguage } from "@/components/language-provider"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Projects() {
  const { t } = useLanguage()

  const projects = [
    {
      title: t("project_banking_app"),
      description: "A high-performance mobile banking application with biometric authentication.",
      image: "/mobile-banking-app-dashboard-design.jpg",
      tags: ["React Native", "TypeScript", "Node.js"],
      link: "#",
    },
    {
      title: t("project_internal_tool"),
      description: "Comprehensive dashboard for internal bank operations and risk management.",
      image: "/financial-dashboard-admin-panel.jpg",
      tags: ["Next.js", "D3.js", "PostgreSQL"],
      link: "#",
    },
  ]

  return (
    <section id="projects" className="py-24 bg-muted/50 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-16 text-center">{t("projects_title")}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <Card
              key={i}
              className="overflow-hidden border-none shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between border-t pt-6 bg-muted/20">
                <div className="flex gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </Link>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

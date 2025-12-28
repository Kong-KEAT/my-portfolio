"use client"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t("contact_title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("contact_subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8 animate-slide-in-right">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold">Email</h4>
                <p className="text-muted-foreground">dev@chipmongbank.com.kh</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold">Phone</h4>
                <p className="text-muted-foreground">+855 23 999 999</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold">Location</h4>
                <p className="text-muted-foreground">Phnom Penh, Cambodia</p>
              </div>
            </div>
          </div>

          <Card className="border-none shadow-2xl bg-muted/30 animate-scale-in">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("contact_name")}</label>
                  <Input placeholder="John Doe" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("contact_email")}</label>
                  <Input type="email" placeholder="john@example.com" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("contact_message")}</label>
                  <Textarea placeholder="How can I help you?" className="min-h-[120px] bg-background" />
                </div>
                <Button className="w-full h-12 rounded-xl text-base font-bold">{t("contact_send")}</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

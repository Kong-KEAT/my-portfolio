"use client"

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-muted-foreground text-sm font-medium">
          © {new Date().getFullYear()} Kong Dev. All rights reserved.
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Built with <span className="text-primary">Next.js</span> & <span className="text-primary">Tailwind</span>
        </div>
      </div>
    </footer>
  )
}

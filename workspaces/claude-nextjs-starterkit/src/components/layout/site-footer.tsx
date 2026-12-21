import { siteConfig } from "@/config/site"

export function SiteFooter() {
  return (
    <footer className="border-t py-6">
      <div className="text-muted-foreground mx-auto max-w-6xl px-4 text-center text-sm">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  )
}

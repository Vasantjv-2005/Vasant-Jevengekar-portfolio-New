"use client"

import Link from "next/link"
import { Home, User, Briefcase, FolderDot, BookOpen, Send } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "Home", href: "#", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderDot },
  { label: "Research", href: "#publications", icon: BookOpen },
  { label: "Contact", href: "#contact", icon: Send },
]

export function Navbar() {
  return (
    <header className="sticky top-3 sm:top-5 z-50 w-full max-w-4xl mx-auto px-4 sm:px-6">
      <div className="flex items-center justify-between gap-2 p-1.5 sm:p-2 rounded-full liquid-glass-pill transition-all duration-300">
        {/* Left: Brand / Name */}
        <Link
          href="#"
          className="flex items-center gap-2.5 pl-1.5 sm:pl-2.5 group focus:outline-none"
        >
          <div className="size-8 rounded-full liquid-glass-btn flex items-center justify-center font-bold text-xs text-foreground group-hover:scale-105 transition-transform">
            VJ
          </div>
          <span className="font-semibold text-xs sm:text-sm tracking-wider uppercase text-foreground/90 group-hover:text-foreground transition-colors hidden min-[400px]:inline-block">
            Vasant Jevengekar
          </span>
        </Link>

        {/* Center: Floating Pill Navigation */}
        <nav
          aria-label="Main Navigation"
          className="flex items-center gap-0.5 sm:gap-1 bg-white/40 dark:bg-white/[0.04] p-1 rounded-full border border-white/60 dark:border-white/10 shadow-inner"
        >
          {navLinks.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/80 dark:hover:bg-white/15 hover:shadow-sm transition-all duration-200"
              >
                <Icon className="size-3.5" />
                <span className="hidden md:inline">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Right: Theme Toggle */}
        <div className="pr-0.5">
          <ThemeToggle isStandalone={false} />
        </div>
      </div>
    </header>
  )
}

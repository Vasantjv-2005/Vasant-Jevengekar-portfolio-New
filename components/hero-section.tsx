"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Mail, FileText, ArrowUpRight, Sparkles, MapPin, ShieldCheck } from "lucide-react"

export function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section className="relative pt-10 sm:pt-14 pb-10 px-4 max-w-4xl mx-auto">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="liquid-glass-card rounded-[2.25rem] p-6 sm:p-10 md:p-12 flex flex-col gap-8 relative z-10 overflow-hidden"
      >
        {/* Subtle ambient glass corner reflection */}
        <div className="absolute -top-24 -right-24 size-64 rounded-full bg-sky-300/20 dark:bg-sky-400/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 size-64 rounded-full bg-indigo-300/20 dark:bg-indigo-400/10 blur-3xl pointer-events-none" />

        {/* Top Header Row: Avatar + Greeting & Role */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 relative z-10">
          {/* Avatar with visionOS glass frame and live status ring */}
          <div className="relative group shrink-0">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-sky-400/40 via-indigo-400/30 to-purple-400/40 blur-md opacity-75 group-hover:opacity-100 transition duration-500" />
            <div className="relative size-24 sm:size-28 md:size-32 rounded-full overflow-hidden border-2 border-white/80 dark:border-white/25 shadow-xl ring-1 ring-black/5 dark:ring-white/10">
              <Image
                src="/images/vasant.jpg.jpeg"
                alt="Vasant Jevengekar"
                fill
                sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </div>
            {/* Live Status indicator */}
            <div
              className="absolute bottom-1 right-1 flex items-center justify-center size-5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-white/80 dark:border-white/20 shadow-md"
              title="Available for opportunities"
            >
              <span className="relative flex size-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500"></span>
              </span>
            </div>
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium liquid-glass-pill text-indigo-700 dark:text-sky-300">
              <Sparkles className="size-3" />
              <span>Available for opportunities</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
              Hi, <span className="gradient-text">Vasant</span> here
            </h1>

            <p className="flex flex-wrap items-center gap-2 text-sm sm:text-base text-muted-foreground font-medium">
              <span>Full-Stack Engineer &amp; AI Researcher</span>
              <span className="text-muted-foreground/40">•</span>
              <span className="inline-flex items-center gap-1 text-foreground/85">
                <MapPin className="size-3.5 text-sky-500 dark:text-sky-400" />
                India
              </span>
            </p>
          </div>
        </motion.div>

        {/* Bio Paragraph */}
        <motion.div variants={item} className="space-y-4 max-w-2xl relative z-10">
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            I build cinematic web experiences, intelligent AI frameworks, and scalable full-stack applications.
            I enjoy solving complex engineering problems from first principles, designing intuitive interfaces,
            and building fast, reliable software that people actually use.
          </p>

          {/* Completed Project Line */}
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-muted-foreground pt-1">
            <span>Completed</span>
            <a
              href="https://lifeflow-3gyo.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/12 dark:bg-emerald-400/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 backdrop-blur-md hover:bg-emerald-500/20 hover:scale-105 transition-all shadow-sm group"
            >
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">Life-Flow</span>
              <span className="text-[11px] text-muted-foreground hidden sm:inline">— AI Decision Simulation</span>
              <ArrowUpRight className="size-3 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Passport Number & Global Readiness */}
          <div className="pt-1 space-y-1.5">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span>Passport No:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 backdrop-blur-md tracking-wider shadow-sm">
                <ShieldCheck className="size-3.5 text-emerald-500" />
                BF438386
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground/90">
              Open to global opportunities, international relocation, and cross-border engineering collaborations.
            </p>
          </div>
        </motion.div>

        {/* Action Buttons: Get in touch & Resume/CV */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 relative z-10">
          {/* Get in touch */}
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full font-semibold text-sm liquid-glass-btn-primary hover:scale-[1.03] active:scale-95"
          >
            <Mail className="size-4 transition-transform group-hover:-translate-y-0.5" />
            <span>Get in touch</span>
          </Link>

          {/* Resume / CV */}
          <a
            href="/Vasant%20Jevengekar%20(2).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full font-semibold text-sm text-foreground liquid-glass-btn hover:scale-[1.03] active:scale-95"
          >
            <FileText className="size-4 text-sky-600 dark:text-sky-400 transition-transform group-hover:scale-110" />
            <span>Resume / CV</span>
          </a>
        </motion.div>

        {/* Social Links Row */}
        <motion.div variants={item} className="flex items-center gap-5 sm:gap-6 pt-4 text-muted-foreground/85 border-t border-black/5 dark:border-white/10 relative z-10">
          {/* X (Twitter) */}
          <a
            href="https://x.com/VasantJeve78956"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="p-2 rounded-full hover:bg-white/60 dark:hover:bg-white/10 hover:text-foreground transition-all duration-200 hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5 stroke-[1.6]" fill="none" stroke="currentColor">
              <path d="M4 4l16 16m0-16L4 20" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/j-vasant-3226612b5/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full hover:bg-white/60 dark:hover:bg-white/10 hover:text-foreground transition-all duration-200 hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5 stroke-[1.6]" fill="none" stroke="currentColor">
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <line x1="8" y1="11" x2="8" y2="17" />
              <line x1="8" y1="8" x2="8" y2="8.01" />
              <path d="M12 17v-3.5a2.5 2.5 0 0 1 5 0V17" />
              <line x1="12" y1="11" x2="12" y2="17" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Vasantjv-2005"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full hover:bg-white/60 dark:hover:bg-white/10 hover:text-foreground transition-all duration-200 hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5 stroke-[1.6]" fill="none" stroke="currentColor">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {/* Peerlist */}
          <a
            href="https://peerlist.io/vasantjv2005"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vasant Jevengekar on Peerlist"
            className="p-2 rounded-full hover:bg-white/60 dark:hover:bg-white/10 hover:text-foreground transition-all duration-200 hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5 stroke-[1.6]" fill="none" stroke="currentColor">
              <circle cx="6" cy="12" r="3" />
              <ellipse cx="12" cy="12" rx="2.5" ry="4" />
              <ellipse cx="18" cy="12" rx="1.5" ry="5" />
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:vasantjv2005@gmail.com"
            aria-label="Email"
            className="p-2 rounded-full hover:bg-white/60 dark:hover:bg-white/10 hover:text-foreground transition-all duration-200 hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5 stroke-[1.6]" fill="none" stroke="currentColor">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

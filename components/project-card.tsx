"use client"

import { ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { MagicCard } from "./ui/magic-card"
import { CardContent } from "./ui/card"

interface ProjectCardProps {
  title: string
  description: string
  longDescription: string
  image: string
  liveLink?: string
  githubLink?: string
  link?: string
  technologies: { name: string; src: string; invertDark?: boolean }[]
  statusBadge?: React.ReactNode
}

export function ProjectCard({ title, description, longDescription, image, liveLink, githubLink, link, technologies, statusBadge }: ProjectCardProps) {
  return (
    <MagicCard className="group h-full flex flex-col rounded-3xl liquid-glass-card overflow-hidden transition-all duration-300 hover:-translate-y-1" glareColor="rgba(165, 180, 252, 0.25)">
      <div className="relative w-[calc(100%-1.5rem)] h-56 mx-3 mt-3 rounded-2xl overflow-hidden border border-white/60 dark:border-white/10 shadow-sm">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
      </div>
      
      <CardContent className="flex-grow flex flex-col pt-6 px-6 pb-6 relative z-20 bg-transparent">
        <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">{title}</h3>
        <p className="text-sm font-medium text-muted-foreground mb-3">{description}</p>
        
        {statusBadge && (
          <div className="mb-3">
            {statusBadge}
          </div>
        )}
        
        <p className="text-muted-foreground mb-6 text-sm leading-relaxed flex-grow">
          {longDescription}
        </p>
        
        <div className="flex flex-wrap items-center gap-2.5 mb-6 p-3 bg-white/45 dark:bg-white/[0.04] backdrop-blur-md rounded-2xl border border-white/60 dark:border-white/10">
          {technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2, scale: 1.1 }}
              className="relative w-7 h-7"
              title={tech.name}
            >
              <Image 
                src={tech.src} 
                alt={tech.name} 
                fill 
                className={`object-contain drop-shadow-md ${tech.invertDark ? 'dark:invert' : ''}`} 
              />
            </motion.div>
          ))}
        </div>
        
        <div className="flex flex-col gap-3">
          {liveLink && (
            <a 
              href={liveLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 px-4 liquid-glass-btn-primary rounded-full font-semibold hover:scale-[1.02] active:scale-95"
            >
              Live Project
              <ExternalLink className="ml-2 size-4" />
            </a>
          )}
          {githubLink && (
            <a 
              href={githubLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 px-4 liquid-glass-btn text-foreground rounded-full font-semibold hover:scale-[1.02] active:scale-95"
            >
              GitHub Link
              <ExternalLink className="ml-2 size-4" />
            </a>
          )}
          {link && !liveLink && !githubLink && (
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 px-4 liquid-glass-btn-primary rounded-full font-semibold hover:scale-[1.02] active:scale-95"
            >
              View Project
              <ExternalLink className="ml-2 size-4" />
            </a>
          )}
        </div>
      </CardContent>
    </MagicCard>
  )
}

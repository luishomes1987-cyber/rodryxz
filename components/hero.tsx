'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Terminal } from 'lucide-react'
import { ParticlesBackground } from './particles-background'

const services = [
  { n: '01', label: 'Websites & Interfaces' },
  { n: '02', label: 'Bots de Discord' },
  { n: '03', label: 'Automação & Scripts' },
  { n: '04', label: 'Projetos de Esports' },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <ParticlesBackground />
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-semibold tracking-widest text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            DISPONÍVEL PARA PROJETOS
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4 font-mono text-sm font-semibold tracking-widest text-primary"
          >
            PORTFÓLIO DIGITAL • RODRYXZ
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Desenvolvimento{' '}
            <span className="text-primary text-glow">Web & Bots.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground"
          >
            Crio websites modernos, bots personalizados em JavaScript,
            automações e soluções digitais para comunidades, empresas e
            organizações de esports.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_30px_-6px_var(--primary)]"
            >
              Ver Projetos
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-secondary"
            >
              <Terminal className="size-4" />
              Ver Serviços
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative"
        >
          <div className="animate-float">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-primary/20 blur-3xl" />
            <div className="rounded-3xl border border-border glass p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-lg font-bold tracking-tight text-foreground">
                  RODRYXZ
                </span>
                <span className="font-mono text-xs font-semibold tracking-widest text-muted-foreground">
                  DEV / BOTS / WEB
                </span>
              </div>

              <div className="my-6 flex justify-center">
                <div className="relative size-40 overflow-hidden rounded-2xl border-2 border-primary/60 shadow-[0_0_30px_-8px_var(--primary)]">
                  <Image
                    src="/rodryxz-avatar.png"
                    alt="Rodryxz, Full Stack Developer"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <ul className="flex flex-col gap-3">
                {services.map((s) => (
                  <li
                    key={s.n}
                    className="flex items-center gap-4 rounded-xl border border-border bg-secondary/40 px-4 py-3 transition-colors hover:border-primary/40 hover:bg-secondary/70"
                  >
                    <span className="font-mono text-sm font-bold text-primary">
                      {s.n}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {s.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { Code2, MessageCircle, Mail, ArrowRight } from 'lucide-react'
import { Reveal } from './reveal'

const channels = [
  {
    icon: MessageCircle,
    label: 'Discord',
    value: '',
    href: 'https://discord.gg/B6aWbXjZA6',
  },
]

export function Contact() {
  return (
    <section id="contacto" className="relative py-28">
      <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto size-[420px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-mono text-sm text-primary">03 — Contacto</p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Vamos Trabalhar Juntos
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Tens uma ideia ou um projeto? Vamos conversar.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} direction="up" delay={i * 0.1}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border glass p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_40px_-14px_var(--primary)]"
              >
                <span className="inline-flex rounded-xl border border-primary/30 bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:scale-110">
                  <c.icon className="size-6" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {c.label}
                </span>
                <span className="font-mono text-sm text-muted-foreground">
                  {c.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={0.2}>
          <a
            href="mailto:ola@rodryxz.dev"
            className="group mt-12 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_40px_-8px_var(--primary)]"
          >
            Entrar em Contacto
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

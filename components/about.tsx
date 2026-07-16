'use client'

import { Code2, Server, Bot, Sparkles } from 'lucide-react'
import { Reveal } from './reveal'

const cards = [
  {
    icon: Code2,
    title: 'Front-End',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    icon: Server,
    title: 'Back-End',
    items: ['Node.js', 'Express', 'APIs REST', 'Bases de Dados'],
  },
  {
    icon: Bot,
    title: 'Discord Bots',
    items: ['Discord.js', 'Automações', 'Bots de vendas', 'Orgs de esports'],
  },
  {
    icon: Sparkles,
    title: 'UI / UX',
    items: ['Interfaces modernas', 'Responsividade', 'Animações', 'Performance'],
  },
]

export function About() {
  return (
    <section id="sobre" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-sm text-primary">01 — Sobre</p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Sobre Mim
          </h2>
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Sou um Full Stack Developer especializado em JavaScript, React e
            Node.js. Desenvolvo interfaces modernas, aplicações web escaláveis e
            bots personalizados para Discord. Atualmente trabalho principalmente
            com projetos relacionados com comunidades de esports, Fortnite,
            automação e plataformas web, criando soluções rápidas, intuitivas e
            de alta qualidade.
          </p>
        </Reveal>

        <div id="servicos" className="mt-14 grid scroll-mt-24 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <Reveal key={card.title} direction="up" delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_40px_-12px_var(--primary)]">
                <div className="absolute -right-8 -top-8 size-24 rounded-full bg-primary/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
                <div className="inline-flex rounded-xl border border-primary/30 bg-primary/10 p-3 text-primary">
                  <card.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {card.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="size-1.5 rounded-full bg-primary/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

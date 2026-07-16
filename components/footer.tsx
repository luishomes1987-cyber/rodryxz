import { Code2, MessageCircle, Mail } from 'lucide-react'

const quickLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contacto', href: '#contacto' },
]

const socials = [
  { icon: Code2, href: 'https://github.com', label: 'GitHub' },
  { icon: MessageCircle, href: '#', label: 'Discord' },
  { icon: Mail, href: 'mailto:ola@rodryxz.dev', label: 'Email' },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-12 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <a href="#inicio" className="font-mono text-lg font-bold text-foreground">
            Rodry<span className="text-primary">xz</span>
          </a>
          <p className="mt-2 text-sm text-muted-foreground">
            Rodryxz &copy; 2026 — Full Stack Developer
          </p>
        </div>

        <nav aria-label="Links rápidos">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.label}
              className="inline-flex rounded-lg border border-border bg-secondary/50 p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
            >
              <s.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

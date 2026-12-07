import { Menu } from 'lucide-react'
import { whatsappLink } from '@/lib/whatsapp'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#cursos', label: 'Cursos' },
  { href: '#contato', label: 'Contato' },
]

export function Header() {
  return (
    <header id="inicio" className="site-header">
      <div className="container header-inner">
        <a
          href="#inicio"
          className="brand"
          aria-label="Studio Luxury Hair, início"
        >
          <img className="luxury-brand-image" src="/images/studio-luxury-hair-logo-transparente.webp" alt="Studio Luxury Hair — Especialistas em Mega Hair" width={1600} height={533} />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          className="header-contact"
          href={whatsappLink('general')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale pelo WhatsApp"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/whatsapp/mono.svg"
            alt=""
            width={22}
            height={22}
          />
          <span>Agende pelo WhatsApp</span>
        </a>
        <details className="mobile-menu">
          <summary aria-label="Menu de contato">
            <Menu size={24} aria-hidden="true" />
          </summary>
          <nav className="mobile-menu-panel" aria-label="Navegação no celular">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="/agendamento">Agendar atendimento</a>
            <a
              href={whatsappLink('contact')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale conosco
            </a>
            <a
              href={whatsappLink('hours')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Horário de atendimento
            </a>
            <div className="mobile-menu-social">
              <a
                href={whatsappLink('general')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp do Studio"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/whatsapp/mono.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              </a>
            </div>
          </nav>
        </details>
      </div>
    </header>
  )
}

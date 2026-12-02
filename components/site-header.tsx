import { Menu } from 'lucide-react'
import { instagramUrl } from '@/lib/site'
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
          aria-label="Studio Michelle Fonseca, início"
        >
          <span className="brand-monogram">MF</span>
          <span className="brand-name">
            STUDIO <strong>MICHELLE FONSECA</strong>
            <small>MEGA HAIR & EXTENSÕES CAPILARES</small>
          </span>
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
        </a>
        <details className="mobile-menu">
          <summary aria-label="Menu de contato">
            <Menu size={24} aria-hidden="true" />
          </summary>
          <nav className="mobile-menu-panel" aria-label="Contato no celular">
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
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do Studio"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/instagram/mono.svg"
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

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
      </div>
    </header>
  )
}

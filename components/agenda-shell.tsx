import Link from "next/link";
import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export function AgendaShell({
  children,
  admin = false,
}: {
  children: ReactNode;
  admin?: boolean;
}) {
  return (
    <div className={admin ? "agenda" : "agenda agenda-public"}>
      <header className="agenda-nav">
        <div className="agenda-container agenda-nav-inner">
          <Link href="/" aria-label="Studio Luxury Hair, início">
            <img
              src="/images/studio-luxury-hair-logo-transparente.webp"
              alt="Studio Luxury Hair"
              width={1600}
              height={533}
            />
          </Link>
          {admin ? (
            <Link href="/agendamento">Ver agendamento</Link>
          ) : (
            <>
              <nav
                className="booking-nav-links"
                aria-label="Navegação principal"
              >
                <Link href="/">Início</Link>
                <Link href="/#servicos">Serviços</Link>
                <Link href="/agendamento" aria-current="page">
                  Agendamento
                </Link>
                <Link href="/#resultados">Galeria</Link>
                <Link href="/#contato">Contato</Link>
              </nav>
              <a
                className="booking-nav-contact"
                href={whatsappLink("booking")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />{" "}
                <span>Fale no WhatsApp</span>
              </a>
            </>
          )}
        </div>
      </header>
      {children}
    </div>
  );
}

export function AgendaNotice({
  children,
  success = false,
}: {
  children: ReactNode;
  success?: boolean;
}) {
  return (
    <p
      className={success ? "agenda-notice agenda-success" : "agenda-notice"}
      role="status"
    >
      {children}
    </p>
  );
}

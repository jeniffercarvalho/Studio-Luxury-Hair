import Link from "next/link";
import type { ReactNode } from "react";

export function AgendaShell({
  children,
  admin = false,
}: {
  children: ReactNode;
  admin?: boolean;
}) {
  return (
    <div className="agenda">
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
          <Link href={admin ? "/agendamento" : "/"}>
            {admin ? "Ver agendamento" : "Voltar ao site"}
          </Link>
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

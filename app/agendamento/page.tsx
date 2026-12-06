import type { Metadata } from "next";
import { CalendarDays, Clock3, Gem, Heart, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AgendaNotice, AgendaShell } from "@/components/agenda-shell";
import { BookingWizard } from "@/components/booking-wizard";
import { servicesForBooking, slotLabel, upcomingSlots } from "@/lib/agenda";
import { developerInstagramUrl } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import "../agenda.css";

export const metadata: Metadata = {
  title: "Agendamento | Studio Luxury Hair",
  alternates: { canonical: "/agendamento" },
};
export const dynamic = "force-dynamic";

const notices: Record<string, string> = {
  ok: "Agendamento confirmado. Guarde o dia e o horário que você escolheu.",
  dados: "Confira seu nome, WhatsApp e o serviço selecionado.",
  ocupado: "Este horário não está mais disponível. Escolha outro horário.",
  limite: "Aguarde alguns minutos antes de tentar novamente.",
  indisponivel:
    "Não foi possível concluir a reserva. Tente novamente em instantes.",
};
const benefits = [
  { icon: CalendarDays, label: "Agendamento prático" },
  { icon: ShieldCheck, label: "Serviços com qualidade e segurança" },
  { icon: Gem, label: "Resultado natural e sofisticado" },
  { icon: Heart, label: "Atendimento personalizado" },
];

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const availability = await upcomingSlots().catch(() => null);
  const slots =
    availability
      ?.filter((slot) => !slot.reservation)
      .map(({ at }) => ({ at, label: slotLabel(at) })) ?? null;
  const notice =
    status && Object.hasOwn(notices, status) ? notices[status] : null;

  return (
    <AgendaShell>
      <main className="agenda-container booking-main">
        <div className="agenda-booking">
          <section className="agenda-intro" aria-labelledby="booking-title">
            <p className="agenda-kicker">
              <span className="booking-desktop-copy">Studio Luxury Hair</span>
              <span className="booking-mobile-copy">Agendamento online</span>
            </p>
            <h1 id="booking-title">
              <span className="booking-desktop-copy">
                Agende seu <em>atendimento</em>
              </span>
              <span className="booking-mobile-copy">
                Seu próximo momento de beleza
              </span>
            </h1>
            <span className="booking-gold-rule" aria-hidden="true" />
            <p>
              <span className="booking-desktop-copy">
                Escolha o serviço e reserve um horário para cuidar do seu
                cabelo.
              </span>
              <span className="booking-mobile-copy">
                Escolha seu serviço e reserve um horário.
              </span>
            </p>
            <p className="booking-timezone">
              <Clock3 size={17} aria-hidden="true" /> Horário de Brasília
            </p>
          </section>
          <div className="booking-reservation">
            <section className="agenda-card" aria-labelledby="reserve-title">
              <div className="agenda-card-heading">
                <CalendarDays size={34} aria-hidden="true" />
                <h2 id="reserve-title">Reserve seu horário</h2>
              </div>
              {notice && (
                <AgendaNotice success={status === "ok"}>{notice}</AgendaNotice>
              )}
              {status !== "ok" && (
                <BookingWizard services={servicesForBooking} slots={slots} />
              )}
            </section>
            <ul
              className="booking-benefits"
              aria-label="Diferenciais do Studio"
            >
              {benefits.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={24} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <footer className="booking-footer">
        <div className="agenda-container booking-footer-inner">
          <p>
            Desenvolvido por <strong>SD Soluções Digitais</strong>
          </p>
          <Link
            className="booking-footer-brand"
            href="/"
            aria-label="Studio Luxury Hair, início"
          >
            <img
              src="/images/studio-luxury-hair-logo-transparente.webp"
              alt="Studio Luxury Hair"
              width={1600}
              height={533}
            />
            <span>Projeto conceitual de portfólio.</span>
          </Link>
          <div className="booking-footer-links">
            <a
              className="booking-footer-social"
              href={developerInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da SD Soluções Digitais"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/instagram/mono.svg"
                width={19}
                height={19}
                alt=""
              />
            </a>
            <span
              className="booking-footer-social"
              role="img"
              aria-label="Facebook, perfil não informado"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/facebook/mono.svg"
                width={19}
                height={19}
                alt=""
              />
            </span>
            <a
              className="booking-footer-social"
              href={whatsappLink("booking")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp para agendamento"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/whatsapp/mono.svg"
                width={19}
                height={19}
                alt=""
              />
            </a>
          </div>
        </div>
      </footer>
    </AgendaShell>
  );
}

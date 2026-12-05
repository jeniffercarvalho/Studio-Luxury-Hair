import type { Metadata } from "next";
import {
  CalendarDays,
  Clock3,
  Gem,
  Heart,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { AgendaNotice, AgendaShell } from "@/components/agenda-shell";
import { BookingWizard } from "@/components/booking-wizard";
import { servicesForBooking, slotLabel, upcomingSlots } from "@/lib/agenda";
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
            <p className="agenda-kicker">STUDIO LUXURY HAIR</p>
            <h1 id="booking-title">
              Agende seu <em>atendimento</em>
            </h1>
            <span className="booking-gold-rule" aria-hidden="true" />
            <p>
              Escolha o serviço e reserve um horário para cuidar do seu cabelo.
            </p>
            <p className="booking-timezone">
              <Clock3 size={17} aria-hidden="true" /> Horário de Brasília
            </p>
          </section>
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
        </div>
        <ul className="booking-benefits" aria-label="Diferenciais do Studio">
          {benefits.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={24} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </main>
      <footer className="booking-footer">
        <div className="agenda-container booking-footer-inner">
          <Link href="/" aria-label="Studio Luxury Hair, início">
            <img
              src="/images/studio-luxury-hair-logo-transparente.webp"
              alt="Studio Luxury Hair"
              width={1600}
              height={533}
            />
          </Link>
          <span>
            <Clock3 size={18} aria-hidden="true" /> Horário de Brasília
          </span>
          <a
            className="booking-nav-contact"
            href={whatsappLink("booking")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> Fale no WhatsApp
          </a>
        </div>
      </footer>
    </AgendaShell>
  );
}

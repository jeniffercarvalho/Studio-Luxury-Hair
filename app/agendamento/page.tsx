import type { Metadata } from "next";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { AgendaNotice, AgendaShell } from "@/components/agenda-shell";
import { servicesForBooking, slotLabel, upcomingSlots } from "@/lib/agenda";
import { bookSlot } from "../agenda-actions";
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

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const availability = await upcomingSlots().catch(() => null);
  const slots = availability?.filter((slot) => !slot.reservation);
  const notice =
    status && Object.hasOwn(notices, status) ? notices[status] : null;

  return (
    <AgendaShell>
      <main className="agenda-container agenda-booking">
        <section className="agenda-intro" aria-labelledby="booking-title">
          <p className="agenda-kicker">STUDIO LUXURY HAIR</p>
          <h1 id="booking-title">Agende seu atendimento</h1>
          <p>
            Escolha o serviço e reserve um horário para cuidar do seu cabelo.
          </p>
          <ul className="agenda-details">
            <li>
              <MapPin size={17} aria-hidden="true" /> Duque de Caxias, RJ
            </li>
            <li>
              <Clock3 size={17} aria-hidden="true" /> Horário de Brasília
            </li>
          </ul>
        </section>
        <section className="agenda-card" aria-labelledby="reserve-title">
          <div className="agenda-card-heading">
            <CalendarDays size={22} aria-hidden="true" />
            <h2 id="reserve-title">Reserve seu horário</h2>
          </div>
          {notice && (
            <AgendaNotice success={status === "ok"}>{notice}</AgendaNotice>
          )}
          {slots?.length ? (
            <form action={bookSlot} className="agenda-form">
              <label>
                Serviço
                <select name="service" defaultValue="" required>
                  <option disabled value="">
                    Selecione um serviço
                  </option>
                  {servicesForBooking.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </label>
              <label>
                Dia e horário
                <select name="slot" defaultValue="" required>
                  <option disabled value="">
                    Selecione um horário
                  </option>
                  {slots.map((slot) => (
                    <option key={slot.at} value={slot.at}>
                      {slotLabel(slot.at)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="agenda-fields">
                <label>
                  Nome
                  <input
                    name="name"
                    autoComplete="name"
                    minLength={2}
                    maxLength={80}
                    required
                  />
                </label>
                <label>
                  WhatsApp
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="(21) 99999-9999"
                    maxLength={22}
                    required
                  />
                </label>
              </div>
              <button className="agenda-primary" type="submit">
                Confirmar agendamento
              </button>
              <small>
                Seu WhatsApp será usado para contato sobre este atendimento.
              </small>
            </form>
          ) : (
            <p className="agenda-empty">
              {availability
                ? "Ainda não há horários disponíveis. Consulte novamente em breve."
                : "A agenda está indisponível no momento. Tente novamente em instantes."}
            </p>
          )}
        </section>
      </main>
    </AgendaShell>
  );
}

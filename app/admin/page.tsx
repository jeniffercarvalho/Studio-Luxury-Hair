import { redirect } from "next/navigation";
import Link from "next/link";
import { CalendarDays, CalendarPlus, Check, Clock3, LogOut, MessageCircle, Settings } from "lucide-react";
import { AgendaNotice } from "@/components/agenda-shell";
import { slotLabel, todayInStudio, upcomingSlots, type Slot } from "@/lib/agenda";
import { adminUser } from "@/lib/agenda-session";
import { manageSlot, signOut } from "../agenda-actions";
import "./salon-panel.css";

const notices: Record<string, string> = {
  added: "Novos horários publicados. Os horários já cadastrados foram preservados.",
  unchanged: "Nenhum novo horário foi publicado. Confira se já estavam cadastrados.",
  invalid: "Confira a data e use horários futuros no formato HH:MM.",
  confirm: "Reserva confirmada. Use o botão WhatsApp para avisar a cliente.",
  remove: "Horário retirado da agenda.",
  cancel: "Reserva cancelada e horário liberado novamente.",
  erro: "O horário ou a reserva mudou. Atualize a página e confira o status.",
  indisponivel: "A agenda está temporariamente indisponível.",
};

function confirmationLink(at: string, reservation: NonNullable<Slot["reservation"]>) {
  const phone = reservation.phone.replace(/\D/g, "");
  if (!/^(?:55)?\d{10,11}$/.test(phone)) return null;
  const number = phone.length <= 11 ? "55" + phone : phone;
  const message = `Olá, ${reservation.name}! Seu agendamento de ${reservation.service} no Studio Luxury Hair está confirmado para ${slotLabel(at)} (horário de Brasília). Até breve!`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default async function AdminPage({ searchParams }: {
  searchParams: Promise<{ status?: string }>;
}) {
  if (!(await adminUser().catch(() => null))) redirect("/admin/login");
  const { status } = await searchParams;
  const slots = await upcomingSlots().catch(() => null);
  const available = slots?.filter(({ reservation }) => !reservation) ?? [];
  const reservations = slots?.flatMap(({ at, reservation }) => reservation ? [{ at, reservation }] : []) ?? [];
  const pending = reservations.filter(({ reservation }) => reservation.confirmedAt === null).length;
  const notice = status && Object.hasOwn(notices, status) ? notices[status] : null;
  return (
    <div className="salon-panel">
      <aside className="salon-sidebar">
        <Link href="/" className="salon-brand">
          <img src="/images/studio-luxury-hair-logo-transparente.webp" width={1600} height={533} alt="Studio Luxury Hair" />
        </Link>
        <nav aria-label="Painel administrativo">
          <a href="#reservas"><CalendarDays size={19} /> Agendamentos</a>
          <a href="#horarios"><Clock3 size={19} /> Horários</a>
          <Link href="/admin/acessos"><Settings size={19} /> Acesso</Link>
        </nav>
        <div className="salon-sidebar-end">
          <Link href="/agendamento">Ver site de agendamento</Link>
          <form action={signOut}><button type="submit"><LogOut size={17} /> Sair</button></form>
        </div>
      </aside>
      <main className="salon-content">
        <header className="salon-heading">
          <p>Studio Luxury Hair</p>
          <h1>Agenda do Studio</h1>
          <span>Gerencie horários, reservas e confirmações.</span>
        </header>
        {notice && <AgendaNotice success={["added", "confirm", "remove", "cancel"].includes(status ?? "")}>{notice}</AgendaNotice>}
        <dl className="salon-metrics">
          <div><dt>Reservas futuras</dt><dd>{slots ? reservations.length : "—"}</dd></div>
          <div><dt>Aguardando confirmação</dt><dd>{slots ? pending : "—"}</dd></div>
          <div><dt>Horários disponíveis</dt><dd>{slots ? available.length : "—"}</dd></div>
        </dl>
        <section className="salon-card" id="reservas" aria-labelledby="reservas-title">
          <h2 id="reservas-title"><CalendarDays size={20} /> Agendamentos</h2>
          {reservations.length ? <ul className="salon-list">
            {reservations.map(({ at, reservation }) => {
              const isPending = reservation.confirmedAt === null;
              const whatsapp = isPending ? null : confirmationLink(at, reservation);
              return <li key={reservation.id}>
                <div><strong>{reservation.name}</strong><span>{reservation.service}</span><span>{reservation.phone}</span></div>
                <div><time dateTime={at + ":00-03:00"}>{slotLabel(at)}</time>
                  <span className="salon-status" data-pending={isPending}>{isPending ? "Aguardando confirmação" : "Confirmado"}</span></div>
                <div className="salon-actions">
                  {isPending && <form action={manageSlot}>
                    <input type="hidden" name="slot" value={at} /><input type="hidden" name="reservationId" value={reservation.id} />
                    <button className="agenda-primary" name="operation" value="confirm"><Check size={16} /> Confirmar</button>
                  </form>}
                  {whatsapp && <a className="salon-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a>}
                  <form action={manageSlot}>
                    <input type="hidden" name="slot" value={at} /><input type="hidden" name="reservationId" value={reservation.id} />
                    <button className="agenda-outline" name="operation" value="cancel">Cancelar reserva</button>
                  </form>
                </div>
              </li>;
            })}
          </ul> : <p className="agenda-empty">{slots ? "Nenhuma reserva futura." : "Não foi possível carregar as reservas."}</p>}
        </section>
        <section className="salon-card" id="horarios" aria-labelledby="horarios-title">
          <h2 id="horarios-title"><CalendarPlus size={20} /> Horários disponíveis</h2>
          <form className="agenda-form salon-batch" action={manageSlot}>
            <label>Dia <input type="date" name="day" min={todayInStudio()} required /></label>
            <label>Horários do dia <textarea name="times" maxLength={720} rows={2} placeholder="09:00, 10:30, 14:00" aria-describedby="times-help" required /></label>
            <p id="times-help">Use HH:MM e separe por vírgula ou quebra de linha. Horário de Brasília.</p>
            <button className="agenda-primary" name="operation" value="add-batch">Publicar horários</button>
          </form>
          {available.length > 0 && <ul className="salon-list salon-available">
            {available.map(({ at }) => <li key={at}>
              <time dateTime={at + ":00-03:00"}>{slotLabel(at)}</time>
              <form action={manageSlot}><input type="hidden" name="slot" value={at} />
                <button className="agenda-outline" name="operation" value="remove">Remover</button></form>
            </li>)}
          </ul>}
        </section>
      </main>
    </div>
  );
}

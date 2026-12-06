import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Bell, CalendarDays, CalendarPlus, Check, Clock3, LogOut, MessageCircle, Plus, Scissors, UserRound, Users, Zap } from "lucide-react";
import { AgendaNotice } from "@/components/agenda-shell";
import { DailyTimeFields } from "@/components/daily-time-fields";
import { SalonCalendar } from "@/components/salon-calendar";
import { parseSlot, servicesForBooking, slotLabel, todayInStudio, upcomingSlots, type Slot } from "@/lib/agenda";
import { adminUser } from "@/lib/agenda-session";
import { bookFromPanel, manageSlot, signOut } from "../agenda-actions";
import "./salon-panel.css";

const notices: Record<string, string> = {
  booked: "Agendamento criado. Confira a confirmação na lista.",
  "invalid-booking": "Confira o nome, o serviço, o WhatsApp e o horário.",
  added: "Novos horários publicados. Os horários já cadastrados foram preservados.",
  unchanged: "Nenhum novo horário foi publicado. Confira se já estavam cadastrados.",
  invalid: "Confira a data e use horários futuros no formato HH:MM.",
  confirm: "Reserva confirmada. Use o botão WhatsApp para avisar a cliente.",
  remove: "Horário retirado da agenda.",
  cancel: "Reserva cancelada e horário liberado novamente.",
  erro: "O horário ou a reserva mudou. Atualize a página e confira o status.",
  indisponivel: "A agenda está temporariamente indisponível.",
};
const panels = {
  agenda: "Agenda do Studio",
  agendamentos: "Agendamentos",
  horarios: "Horários",
  servicos: "Serviços",
  clientes: "Clientes",
  novo: "Novo Agendamento",
} as const;

const quickLinks = [
  { href: "/admin?aba=servicos", title: "Serviços", detail: "Consulte os serviços oferecidos", Icon: Scissors },
  { href: "/admin?aba=horarios", title: "Horários", detail: "Organize sua disponibilidade", Icon: Clock3 },
  { href: "/admin?aba=clientes", title: "Clientes", detail: "Consulte os contatos das reservas", Icon: Users },
  { href: "/agendamento", title: "Site de agendamento", detail: "Veja como a cliente reserva", Icon: CalendarDays },
];

function confirmationLink(at: string, reservation: NonNullable<Slot["reservation"]>) {
  const phone = reservation.phone.replace(/\D/g, "");
  if (!/^(?:55)?\d{10,11}$/.test(phone)) return null;
  const number = phone.length <= 11 ? "55" + phone : phone;
  const message = `Olá, ${reservation.name}! Seu agendamento de ${reservation.service} no Studio Luxury Hair está confirmado para ${slotLabel(at)} (horário de Brasília). Até breve!`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default async function AdminPage({ searchParams }: {
  searchParams: Promise<{ status?: string; dia?: string; aba?: string }>;
}) {
  if (!(await adminUser().catch(() => null))) redirect("/admin/login");
  const { status, dia, aba } = await searchParams;
  const panel = aba && Object.hasOwn(panels, aba) ? aba as keyof typeof panels : "agenda";
  const today = todayInStudio();
  const validDate = dia && /^\d{4}-\d{2}-\d{2}$/.test(dia) && Number.isFinite(parseSlot(dia + "T12:00"));
  const selected = panel === "agendamentos" || dia === "todos" ? "" : validDate ? dia : today;
  const slots = await upcomingSlots(true).catch(() => null);
  const now = Date.now();
  const available = slots?.filter(({ at, reservation }) => !reservation && parseSlot(at) > now) ?? [];
  const reservations = slots?.flatMap(({ at, reservation }) => reservation ? [{ at, reservation }] : []) ?? [];
  const shown = selected ? reservations.filter(({ at }) => at.startsWith(selected))
    : reservations.filter(({ at }) => parseSlot(at) > now);
  const monday = new Date(today + "T12:00:00Z");
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  const weekStart = monday.toISOString().slice(0,10);
  const weekEnd = new Date(monday.getTime() + 7 * 86400000).toISOString().slice(0,10);
  const clients = Array.from(new Map(reservations.map(({ reservation }) => [
    reservation.phone.replace(/^55(?=\d{10,11}$)/, ""), reservation,
  ])).values());
  const pending = reservations.filter(({ at, reservation }) => parseSlot(at) > now && reservation.confirmedAt === null).length;
  const dayLabel = selected ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "full", timeZone: "UTC" }).format(new Date(selected + "T12:00:00Z")) : "Próximas reservas";
  const notice = status && Object.hasOwn(notices, status) ? notices[status] : null;
  return (
    <div className="salon-panel">
      <aside className="salon-sidebar">
        <Link href="/" className="salon-brand">
          <span className="salon-brand-mark" aria-hidden="true" />
          <span className="salon-brand-name"><span>Studio</span> Luxury Hair</span>
        </Link>
        <nav aria-label="Painel administrativo">
          <Link aria-current={panel === "agenda" ? "page" : undefined} href="/admin"><CalendarDays size={19} /> Agenda</Link>
          <Link aria-current={panel === "agendamentos" ? "page" : undefined} href="/admin?aba=agendamentos"><CalendarDays size={19} /> Agendamentos</Link>
          <Link aria-current={panel === "servicos" ? "page" : undefined} href="/admin?aba=servicos"><Scissors size={19} /> Serviços</Link>
          <Link aria-current={panel === "horarios" ? "page" : undefined} href="/admin?aba=horarios"><Clock3 size={19} /> Horários</Link>
          <Link aria-current={panel === "clientes" ? "page" : undefined} href="/admin?aba=clientes"><Users size={19} /> Clientes</Link>
        </nav>
        <div className="salon-sidebar-end">
          <form action={signOut}><button type="submit"><LogOut size={17} /> Sair</button></form>
        </div>
      </aside>
      <main className="salon-content">
        <div className="salon-topbar">
          <div><strong>Olá, Studio Luxury Hair.</strong><span>Gerencie os agendamentos do seu studio.</span></div>
          <div className="salon-account">
            <Link href="/admin?aba=agendamentos" aria-label={pending + " reservas aguardando confirmação"} className="salon-bell">
              <Bell size={21} />{pending > 0 && <i aria-hidden="true" />}
            </Link>
            <span><UserRound size={20} /> Administrador</span>
          </div>
        </div>
        <header className="salon-heading">
          <div><h1>{panels[panel]}</h1>{panel === "agenda" && <span>Visualize, gerencie e organize seus agendamentos.</span>}</div>
          {panel !== "novo" && <Link className="agenda-primary salon-new" href="/admin?aba=novo"><Plus size={20} /> Novo Agendamento</Link>}
        </header>
        {notice && <AgendaNotice success={["added", "confirm", "remove", "cancel", "booked"].includes(status ?? "")}>{notice}</AgendaNotice>}
        {panel === "agenda" && <dl className="salon-metrics">
          <div><CalendarDays /><dt>Agendamentos hoje</dt><dd>{slots ? reservations.filter(({ at }) => at.startsWith(today)).length : "—"}</dd></div>
          <div><CalendarDays /><dt>Agendamentos na semana</dt><dd>{slots ? reservations.filter(({ at }) => at.slice(0,10) >= weekStart && at.slice(0,10) < weekEnd).length : "—"}</dd></div>
          <div><Users /><dt>Clientes cadastrados</dt><dd>{slots ? clients.length : "—"}</dd></div>
          <div><Scissors /><dt>Serviços ativos</dt><dd>{servicesForBooking.length}</dd></div>
        </dl>}
        {(panel === "agenda" || panel === "agendamentos") && <div className={panel === "agenda" ? "salon-overview" : undefined}>
          {panel === "agenda" && <SalonCalendar day={selected} today={today} marked={new Set(reservations.map(({ at }) => at.slice(0,10)))} />}
          <section className="salon-card" id="reservas" aria-labelledby="reservas-title">
            <h2 id="reservas-title"><CalendarDays size={20} /> {selected === today ? "Agendamentos de hoje" : "Agendamentos"}</h2>
            <p className="salon-date-label">{dayLabel}</p>
            {shown.length ? <ul className="salon-list">
              {shown.map(({ at, reservation }) => {
                const isPending = reservation.confirmedAt === null;
                const future = parseSlot(at) > now;
                const whatsapp = isPending ? null : confirmationLink(at, reservation);
                return <li key={reservation.id}>
                  <time className="salon-time-pill" dateTime={at + ":00-03:00"}>{at.slice(11)}</time>
                  <div><strong>{reservation.name}</strong><span>{reservation.service}</span>
                    {!selected && <span>{slotLabel(at)}</span>}</div>
                  <span className="salon-status" data-pending={isPending}>{isPending ? "Aguardando" : "Confirmado"}</span>
                  <details className="salon-row-menu">
                    <summary aria-label={"Opções de " + reservation.name}>•••</summary>
                    <div className="salon-actions">
                      <p>{reservation.phone}</p>
                      {isPending && future && <form action={manageSlot}>
                        <input type="hidden" name="slot" value={at} /><input type="hidden" name="reservationId" value={reservation.id} />
                        <input type="hidden" name="panel" value={panel} />
                        <button className="agenda-primary" name="operation" value="confirm"><Check size={16} /> Confirmar</button>
                      </form>}
                      {whatsapp && <a className="salon-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a>}
                      {future && <form action={manageSlot}>
                        <input type="hidden" name="slot" value={at} /><input type="hidden" name="reservationId" value={reservation.id} />
                        <input type="hidden" name="panel" value={panel} />
                        <button className="agenda-outline" name="operation" value="cancel">Cancelar reserva</button>
                      </form>}
                    </div>
                  </details>
                </li>;
              })}
            </ul> : <p className="agenda-empty">{slots ? "Nenhum agendamento para este período." : "Não foi possível carregar as reservas."}</p>}
          </section>
        </div>}
        {panel === "agenda" && <section className="salon-card salon-quick">
          <h2><Zap size={21} /> Gestão rápida</h2>
          <div>{quickLinks.map(({ href, title, detail, Icon }) => <a href={href} key={href}>
            <Icon /><strong>{title}</strong><span>{detail}</span><ArrowRight />
          </a>)}</div>
        </section>}
        {panel === "novo" && <section className="salon-card" id="novo">
          <h2><Plus size={21} /> Novo Agendamento</h2>
          {available.length ? <form className="agenda-form salon-batch" action={bookFromPanel}>
            <label>Nome <input name="name" minLength={2} maxLength={80} required /></label>
            <label>WhatsApp <input name="phone" type="tel" maxLength={22} required /></label>
            <label>Serviço <select name="service" required>{servicesForBooking.map(service => <option key={service}>{service}</option>)}</select></label>
            <label>Horário <select name="slot" required><option value="">Selecione</option>{available.map(({at}) => <option key={at} value={at}>{slotLabel(at)}</option>)}</select></label>
            <button className="agenda-primary">Adicionar reserva</button>
          </form> : <p className="agenda-empty"><Link href="/admin?aba=horarios">Publique um horário disponível</Link> para criar uma reserva.</p>}
        </section>}
        {panel === "horarios" && <section className="salon-card" id="horarios" aria-labelledby="horarios-title">
          <h2 id="horarios-title"><CalendarPlus size={20} /> Horários disponíveis</h2>
          <form className="agenda-form salon-batch" action={manageSlot}>
            <label>Dia <input type="date" name="day" min={today} required /></label>
            <DailyTimeFields />
            <p id="times-help">Use o botão + para incluir mais horários. Horário de Brasília.</p>
            <button className="agenda-primary" name="operation" value="add-batch">Publicar horários</button>
          </form>
          {available.length > 0 && <ul className="salon-list salon-available">
            {available.map(({ at }) => <li key={at}>
              <time dateTime={at + ":00-03:00"}>{slotLabel(at)}</time>
              <form action={manageSlot}><input type="hidden" name="slot" value={at} />
                <button className="agenda-outline" name="operation" value="remove">Remover</button></form>
            </li>)}
          </ul>}
        </section>}
        {(panel === "servicos" || panel === "clientes") && <div className="salon-directory">
          {panel === "servicos" && <section className="salon-card" id="servicos"><h2><Scissors size={20} /> Serviços</h2><ul>{servicesForBooking.map(service => <li key={service}>{service}</li>)}</ul></section>}
          {panel === "clientes" && <section className="salon-card" id="clientes"><h2><Users size={20} /> Clientes</h2>
            {clients.length ? <ul>{clients.map(client => <li key={client.phone}><strong>{client.name}</strong> · {client.phone}</li>)}</ul> : <p className="agenda-empty">Nenhum cliente nas reservas.</p>}
          </section>}
        </div>}
      </main>
    </div>
  );
}

import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

const months = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });
const dates = new Intl.DateTimeFormat("pt-BR", { dateStyle: "full", timeZone: "UTC" });

export function SalonCalendar({ day, today, marked }: { day: string; today: string; marked: Set<string> }) {
  const chosen = new Date((day || today) + "T12:00:00Z");
  const first = new Date(chosen);
  first.setUTCDate(1);
  const monthDate = (offset: number) => new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + offset, 1, 12));
  const count = new Date(monthDate(1).getTime() - 86400000).getUTCDate();
  const toDay = (date: Date) => date.toISOString().slice(0, 10);
  return <section className="salon-card salon-calendar" aria-labelledby="calendar-title">
    <h2 id="calendar-title"><CalendarDays size={21} /> Calendário</h2>
    <nav aria-label="Navegar por mês" className="salon-calendar-month">
      <Link href={`/admin?dia=${toDay(monthDate(-1))}`} aria-label="Mês anterior"><ChevronLeft size={19} /></Link>
      <strong>{months.format(first)}</strong>
      <Link href={`/admin?dia=${toDay(monthDate(1))}`} aria-label="Próximo mês"><ChevronRight size={19} /></Link>
    </nav>
    <div className="salon-calendar-grid">
      {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(label => <span key={label}>{label}</span>)}
      {Array.from({ length: first.getUTCDay() }, (_, index) => <span key={`empty-${index}`} />)}
      {Array.from({ length: count }, (_, index) => {
        const date = new Date(first);
        date.setUTCDate(index + 1);
        const key = toDay(date);
        return <Link href={`/admin?dia=${key}`} key={key} aria-current={key === day ? "date" : undefined}
          aria-label={dates.format(date) + (marked.has(key) ? ", tem agendamentos" : "")} data-marked={marked.has(key)}>
          {index + 1}
        </Link>;
      })}
    </div>
    <Link className="salon-calendar-today" href="/admin">Voltar para hoje</Link>
  </section>;
}

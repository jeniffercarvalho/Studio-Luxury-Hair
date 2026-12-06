import { redirect } from "next/navigation";
import Link from "next/link";
import { CalendarPlus, LogOut } from "lucide-react";
import { AgendaNotice } from "@/components/agenda-shell";
import { slotLabel, todayInStudio, upcomingSlots } from "@/lib/agenda";
import { adminUser, ownerUser } from "@/lib/agenda-session";
import { manageSlot, signOut } from "../agenda-actions";

const notices: Record<string, string> = {
  add: "Horário publicado na agenda.",
  remove: "Horário retirado da agenda.",
  cancel: "Reserva cancelada e horário liberado novamente.",
  erro: "Não foi possível alterar esse horário. Confira se a data é futura e se o horário ainda está disponível.",
  indisponivel: "A agenda está temporariamente indisponível.",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await adminUser().catch(() => null);
  if (!user) redirect("/admin/login");
  const { status } = await searchParams;
  const slots = await upcomingSlots().catch(() => null);
  const notice =
    status && Object.hasOwn(notices, status) ? notices[status] : null;

  return (
    <main className="agenda-container agenda-admin">
      <div className="agenda-admin-heading">
        <div>
          <p className="agenda-kicker">ADMINISTRAÇÃO</p>
          <h1>Agenda do Studio</h1>
        </div>
        <div className="management-actions">
          {user === ownerUser && (
            <Link className="agenda-outline" href="/admin/acessos">
              Gerenciar acessos
            </Link>
          )}
          <form action={signOut}>
            <button className="agenda-outline" type="submit">
              <LogOut size={16} aria-hidden="true" /> Sair
            </button>
          </form>
        </div>
      </div>
      {notice && (
        <AgendaNotice
          success={
            status === "add" || status === "remove" || status === "cancel"
          }
        >
          {notice}
        </AgendaNotice>
      )}
      <div className="agenda-admin-grid">
        <section className="agenda-card" aria-labelledby="availability-title">
          <div className="agenda-card-heading">
            <CalendarPlus size={22} aria-hidden="true" />
            <h2 id="availability-title">Novo horário</h2>
          </div>
          <p className="agenda-muted">
            Escolha um dia e um horário para liberar na agenda.
          </p>
          <form action={manageSlot} className="agenda-form">
            <input type="hidden" name="operation" value="add" />
            <div className="agenda-fields">
              <label>
                Dia
                <input name="day" type="date" min={todayInStudio()} required />
              </label>
              <label>
                Horário
                <input name="time" type="time" required />
              </label>
            </div>
            <small>
              Horário de Brasília. Datas disponíveis para os próximos 120 dias.
            </small>
            <button className="agenda-primary" type="submit">
              Publicar horário
            </button>
          </form>
        </section>
        <section className="agenda-card" aria-labelledby="slots-title">
          <h2 id="slots-title">Próximos horários</h2>
          {slots?.length ? (
            <ul className="agenda-slots">
              {slots.map(({ at, reservation }) => (
                <li key={at}>
                  <div>
                    <strong>{slotLabel(at)}</strong>
                    <span
                      className={
                        reservation
                          ? "agenda-badge agenda-reserved"
                          : "agenda-badge"
                      }
                    >
                      {reservation ? "Reservado" : "Disponível"}
                    </span>
                    {reservation && (
                      <p>
                        {reservation.name} · {reservation.service}
                        <br />
                        WhatsApp {reservation.phone}
                      </p>
                    )}
                  </div>
                  <form action={manageSlot}>
                    <input
                      type="hidden"
                      name="operation"
                      value={reservation ? "cancel" : "remove"}
                    />
                    <input type="hidden" name="slot" value={at} />
                    {reservation && (
                      <input
                        type="hidden"
                        name="reservationId"
                        value={reservation.id}
                      />
                    )}
                    <button className="agenda-outline" type="submit">
                      {reservation ? "Cancelar reserva" : "Remover"}
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          ) : (
            <p className="agenda-empty">
              {slots
                ? "Nenhum horário futuro cadastrado."
                : "Não foi possível carregar a agenda."}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

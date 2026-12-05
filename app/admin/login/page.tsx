import { LockKeyhole } from "lucide-react";
import { redirect } from "next/navigation";
import { AgendaNotice } from "@/components/agenda-shell";
import { isAdmin } from "@/lib/agenda-session";
import { signIn } from "../../agenda-actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  if (await isAdmin().catch(() => false)) redirect("/admin");
  const { status } = await searchParams;

  return (
    <main className="agenda-container agenda-login">
      <section className="agenda-card" aria-labelledby="login-title">
        <p className="agenda-kicker">ÁREA ADMINISTRATIVA</p>
        <div className="agenda-card-heading">
          <LockKeyhole size={23} aria-hidden="true" />
          <h1 id="login-title">Entrar no painel</h1>
        </div>
        <p className="agenda-muted">
          Gerencie os horários e as reservas do Studio.
        </p>
        {status && (
          <AgendaNotice>
            {status === "limite"
              ? "Limite de tentativas atingido. Tente novamente em alguns minutos."
              : status === "indisponivel"
                ? "O login está temporariamente indisponível."
                : "Usuário ou senha incorretos."}
          </AgendaNotice>
        )}
        <form action={signIn} className="agenda-form">
          <label>
            Usuário
            <input
              name="user"
              autoComplete="username"
              maxLength={100}
              required
            />
          </label>
          <label>
            Senha
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              maxLength={200}
              required
            />
          </label>
          <button className="agenda-primary" type="submit">
            Entrar
          </button>
        </form>
      </section>
    </main>
  );
}

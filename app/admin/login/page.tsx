import { ArrowLeft, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { AgendaNotice } from "@/components/agenda-shell";
import { isAdmin } from "@/lib/agenda-session";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  if (await isAdmin().catch(() => false)) redirect("/admin");
  const { status } = await searchParams;
  return (
    <main className="studio-login">
      <div className="studio-login-content">
        <Link
          href="/"
          className="studio-login-brand"
          aria-label="Studio Luxury Hair, início"
        >
          <img
            src="/images/studio-luxury-hair-logo-transparente.webp"
            alt="Studio Luxury Hair"
            width={1600}
            height={533}
          />
        </Link>
        <section
          className="agenda-card studio-login-card"
          aria-labelledby="login-title"
        >
          <CircleUserRound
            className="studio-login-icon"
            size={54}
            strokeWidth={1.4}
            aria-hidden="true"
          />
          <h1 id="login-title">Acesso ao Sistema</h1>
          <p className="agenda-muted">
            Entre com seus dados para gerenciar os horários e as reservas do
            Studio.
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
          <AdminLoginForm />
        </section>
        <Link href="/agendamento" className="studio-login-back">
          <ArrowLeft size={16} aria-hidden="true" /> Voltar ao agendamento
        </Link>
      </div>
    </main>
  );
}

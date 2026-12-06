import { ArrowLeft, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { AgendaNotice } from "@/components/agenda-shell";
import { isAdmin } from "@/lib/agenda-session";

const messages: Record<string, string> = {
  limite: "Limite de tentativas atingido. Tente novamente em alguns minutos.",
  indisponivel: "O acesso está temporariamente indisponível.",
  credenciais: "Usuário ou senha incorretos.",
  senha: "As senhas precisam coincidir e ter pelo menos 12 caracteres.",
  codigo: "O código está inválido, expirou ou já foi usado.",
  criado: "Acesso criado. Entre com seu usuário e senha.",
  redefinido: "Senha redefinida. Entre com a nova senha.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; modo?: string }>;
}) {
  if (await isAdmin().catch(() => false)) redirect("/admin");
  const { status, modo } = await searchParams;
  const mode =
    modo === "criar" ? "create" : modo === "redefinir" ? "reset" : "login";
  const title = {
    login: "Login de gestão",
    create: "Criar acesso",
    reset: "Redefinir senha",
  }[mode];
  const description = {
    login: "Entre para gerenciar a agenda e os atendimentos do Studio.",
    create: "Use o convite recebido para cadastrar seu usuário e sua senha.",
    reset:
      "Use o código de recuperação gerado em Gerenciar acessos para definir uma nova senha.",
  }[mode];
  return (
    <main className="studio-login">
      <div className="studio-login-content">
        <Link
          href="/"
          className="studio-login-brand"
          aria-label="Studio Luxury Hair, início"
        >
          <span className="studio-login-monogram" aria-hidden="true" />
          <span className="studio-login-brand-label">Studio</span>
          <span className="studio-login-brand-name">Luxury Hair</span>
          <span className="studio-login-brand-tagline">
            Especialistas em Mega Hair
          </span>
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
          <h1 id="login-title">{title}</h1>
          <p className="agenda-muted">{description}</p>
          {status && Object.hasOwn(messages, status) && (
            <AgendaNotice
              success={status === "criado" || status === "redefinido"}
            >
              {messages[status]}
            </AgendaNotice>
          )}
          <AdminLoginForm key={mode} mode={mode} />
          <nav aria-label="Opções de acesso" className="studio-login-options">
            {mode === "login" ? (
              <>
                <Link href="/admin/login?modo=criar">Criar acesso</Link>
                <Link href="/admin/login?modo=redefinir">Redefinir senha</Link>
              </>
            ) : (
              <Link href="/admin/login">Voltar ao login</Link>
            )}
          </nav>
        </section>
        <Link href="/agendamento" className="studio-login-back">
          <ArrowLeft size={16} aria-hidden="true" /> Voltar ao agendamento
        </Link>
      </div>
    </main>
  );
}

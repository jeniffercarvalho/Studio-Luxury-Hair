import Link from "next/link";
import { redirect } from "next/navigation";
import { ManagementCodeForm } from "@/components/management-code-form";
import { AdminLoginForm } from "@/components/admin-login-form";
import { AgendaNotice } from "@/components/agenda-shell";
import { adminUser, ownerUser } from "@/lib/agenda-session";

const messages: Record<string, string> = {
  criado: "Acesso criado. A conta já pode entrar pelo login.",
  usuario: "Escolha um nome de usuário válido e disponível.",
  senha: "As senhas precisam coincidir e ter pelo menos 12 caracteres.",
  indisponivel: "Não foi possível criar o acesso. Tente novamente.",
};

export default async function ManagementAccessPage({ searchParams }: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await adminUser().catch(() => null);
  if (!user) redirect("/admin/login");
  if (user !== ownerUser) redirect("/admin");
  const { status } = await searchParams;
  return (
    <main className="agenda-container agenda-login">
      <section className="agenda-card" aria-labelledby="admin-access-title">
        <p className="agenda-kicker">GESTÃO DO STUDIO</p>
        <h1 id="admin-access-title">Gerenciar acessos</h1>
        <h2>Criar acesso para a equipe</h2>
        {status && Object.hasOwn(messages, status) && (
          <AgendaNotice success={status === "criado"}>{messages[status]}</AgendaNotice>
        )}
        <AdminLoginForm mode="create" />
        <h2>Redefinir senha</h2>
        <p className="agenda-muted">Gere um código de recuperação para um usuário existente.</p>
        <ManagementCodeForm />
        <Link className="management-back" href="/admin">
          Voltar à agenda
        </Link>
      </section>
    </main>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { ManagementCodeForm } from "@/components/management-code-form";
import { adminUser, ownerUser } from "@/lib/agenda-session";

export default async function ManagementAccessPage() {
  const user = await adminUser().catch(() => null);
  if (!user) redirect("/admin/login");
  if (user !== ownerUser) redirect("/admin");
  return (
    <main className="agenda-container agenda-login">
      <section className="agenda-card" aria-labelledby="admin-access-title">
        <p className="agenda-kicker">GESTÃO DO STUDIO</p>
        <h1 id="admin-access-title">Gerenciar acessos</h1>
        <p className="agenda-muted">
          Gere um código para convidar alguém da equipe ou redefinir a senha de
          um usuário existente.
        </p>
        <ManagementCodeForm />
        <Link className="management-back" href="/admin">
          Voltar à agenda
        </Link>
      </section>
    </main>
  );
}

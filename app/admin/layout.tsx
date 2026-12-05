import type { Metadata } from "next";
import { AgendaShell } from "@/components/agenda-shell";
import "../agenda.css";

export const metadata: Metadata = {
  title: "Administração | Studio Luxury Hair",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AgendaShell admin>{children}</AgendaShell>;
}

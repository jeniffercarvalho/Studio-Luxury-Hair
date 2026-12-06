"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { addDailySlots, allowAttempt, changeSlot, servicesForBooking } from "@/lib/agenda";
import {
  consumeAccessCode,
  endAdminSession,
  isAdmin,
  issueAccessCode,
  startAdminSession,
  verifyCredentials,
} from "@/lib/agenda-session";

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function clientIp() {
  const request = await headers();
  return request.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "local";
}

function bookingFields(data: FormData) {
  const at = field(data, "slot");
  const name = field(data, "name");
  const phone = field(data, "phone").replace(/\D/g, "");
  const service = field(data, "service");
  if (
    name.length < 2 ||
    name.length > 80 ||
    !/^(55)?\d{10,11}$/.test(phone) ||
    !servicesForBooking.includes(service)
  ) {
    return null;
  }
  return { at, name, phone, service };
}

export async function bookSlot(data: FormData) {
  const booking = bookingFields(data);
  if (!booking) redirect("/agendamento?status=dados");
  const { at, name, phone, service } = booking;

  let status: string;
  try {
    const allowed = await allowAttempt("booking", await clientIp(), 10, 900);
    status = !allowed
      ? "limite"
      : (await changeSlot("book", at, { name, phone, service }))
        ? "ok"
        : "ocupado";
  } catch {
    status = "indisponivel";
  }
  redirect("/agendamento?status=" + status);
}

export async function bookFromPanel(data: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const booking = bookingFields(data);
  if (!booking) redirect("/admin?aba=novo&status=invalid-booking");
  const { at, name, phone, service } = booking;
  let status = "indisponivel";
  try {
    status = (await changeSlot("book", at, { name, phone, service })) ? "booked" : "erro";
  } catch {
    // Report a storage failure without exposing private details.
  }
  if (status !== "booked") redirect(`/admin?aba=novo&status=${status}`);
  redirect(`/admin?status=${status}&dia=${encodeURIComponent(at.slice(0, 10))}#reservas`);
}

export async function signIn(data: FormData) {
  let status = "credenciais";
  let loggedIn = false;
  const user = field(data, "user").toLowerCase();
  try {
    if (!(await allowAttempt("login", await clientIp(), 8, 900))) {
      status = "limite";
    } else {
      const credential = await verifyCredentials(
        user,
        String(data.get("password") ?? ""),
      );
      if (credential) {
        await startAdminSession(
          user,
          credential,
          data.get("remember") === "on",
        );
        loggedIn = true;
      }
    }
  } catch {
    status = "indisponivel";
  }
  redirect(loggedIn ? "/admin" : "/admin/login?status=" + status);
}

export async function generateManagementCode(
  _previous: { code?: string; message?: string },
  data: FormData,
): Promise<{ code?: string; message?: string }> {
  const operation = field(data, "operation");
  const user = field(data, "user").toLowerCase();
  if (operation !== "reset")
    return { message: "Selecione o tipo de acesso." };
  try {
    const code = await issueAccessCode(user, operation);
    return code
      ? { code }
      : { message: "Confira o nome de usuário e o tipo de código escolhido." };
  } catch {
    return {
      message: "Não foi possível gerar o código agora. Tente novamente.",
    };
  }
}

export async function saveManagementCredentials(data: FormData) {
  const operation = field(data, "operation");
  if (operation !== "reset") redirect("/admin/login");
  const user = field(data, "user").toLowerCase();
  const password = data.get("password");
  const confirmation = data.get("confirm");
  const page = "/admin/login?modo=redefinir&";
  if (
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 200 ||
    password !== confirmation
  ) {
    redirect(page + "status=senha");
  }
  let status: string;
  try {
    const allowed = await allowAttempt("access-code", await clientIp(), 8, 900);
    status = !allowed
      ? "limite"
      : (await consumeAccessCode(
            user,
            operation,
            field(data, "code"),
            password,
          ))
        ? "ok"
        : "codigo";
  } catch {
    status = "indisponivel";
  }
  redirect(
    status === "ok"
      ? "/admin/login?status=redefinido"
      : page + "status=" + status,
  );
}

export async function signOut() {
  await endAdminSession();
  redirect("/admin/login");
}

export async function manageSlot(data: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const action = field(data, "operation");
  if (action !== "add" && action !== "add-batch" && action !== "remove" && action !== "cancel" && action !== "confirm")
    redirect("/admin?status=erro");
  const at =
    action === "add"
      ? field(data, "day") + "T" + field(data, "time")
      : field(data, "slot");
  let status: string;
  try {
    if (action === "add-batch") {
      status = await addDailySlots(field(data, "day"), data.getAll("times").join(" "));
    } else {
      status = (await changeSlot(
        action,
        at,
        undefined,
        field(data, "reservationId"),
      )) ? action : "erro";
    }
  } catch {
    status = "indisponivel";
  }
  const reservationAction = action === "confirm" || action === "cancel";
  const panel = field(data, "panel") === "agendamentos" ? "agendamentos" : "agenda";
  const day = /^\d{4}-\d{2}-\d{2}T/.test(at) ? at.slice(0, 10) : "";
  if (!reservationAction) redirect(`/admin?aba=horarios&status=${status}`);
  redirect(`/admin?aba=${panel}&status=${status}&dia=${day}#reservas`);
}

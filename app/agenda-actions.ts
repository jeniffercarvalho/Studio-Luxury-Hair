"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { allowAttempt, changeSlot, servicesForBooking } from "@/lib/agenda";
import {
  endAdminSession,
  isAdmin,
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

export async function bookSlot(data: FormData) {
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
    redirect("/agendamento?status=dados");
  }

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

export async function signIn(data: FormData) {
  let status = "credenciais";
  let loggedIn = false;
  try {
    if (!(await allowAttempt("login", await clientIp(), 8, 900)))
      status = "limite";
    else if (
      await verifyCredentials(
        field(data, "user").toLowerCase(),
        String(data.get("password") ?? ""),
      )
    ) {
      await startAdminSession(data.get("remember") === "on");
      loggedIn = true;
    }
  } catch {
    status = "indisponivel";
  }
  redirect(loggedIn ? "/admin" : "/admin/login?status=" + status);
}

export async function signOut() {
  await endAdminSession();
  redirect("/admin/login");
}

export async function manageSlot(data: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const action = field(data, "operation");
  if (action !== "add" && action !== "remove" && action !== "cancel")
    redirect("/admin?status=erro");
  const at =
    action === "add"
      ? field(data, "day") + "T" + field(data, "time")
      : field(data, "slot");
  let status: string;
  try {
    status = (await changeSlot(
      action,
      at,
      undefined,
      field(data, "reservationId"),
    ))
      ? action
      : "erro";
  } catch {
    status = "indisponivel";
  }
  redirect("/admin?status=" + status);
}

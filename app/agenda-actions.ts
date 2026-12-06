"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { allowAttempt, changeSlot, servicesForBooking } from "@/lib/agenda";
import {
  consumeAccessCode,
  createTeamAccount,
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
  if (operation !== "create" && operation !== "reset") redirect("/admin/login");
  const user = field(data, "user").toLowerCase();
  const password = data.get("password");
  const confirmation = data.get("confirm");
  const page = operation === "create" ? "/admin/acessos?" : "/admin/login?modo=redefinir&";
  if (
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 200 ||
    password !== confirmation
  ) {
    redirect(page + "status=senha");
  }
  if (operation === "create") {
    let status = "indisponivel";
    try {
      status = (await createTeamAccount(user, password)) ? "criado" : "usuario";
    } catch {
      // The management page reports persistence failures.
    }
    redirect(page + "status=" + status);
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

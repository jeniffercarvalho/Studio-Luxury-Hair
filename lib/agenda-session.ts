import {
  createHmac,
  randomBytes,
  scrypt as deriveKey,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";

const scrypt = promisify(deriveKey);
const cookieName = "luxury_agenda_session";
const duration = 8 * 60 * 60;

function passwordHash() {
  return process.env.AGENDA_ADMIN_PASSWORD_HASH?.trim() || "";
}

function signature(payload: string) {
  return createHmac("sha256", passwordHash())
    .update("studio-agenda:" + payload)
    .digest();
}

export async function verifyCredentials(user: string, password: string) {
  const [salt, hash] = passwordHash().split(":");
  if (!salt || !/^[a-f\d]{128}$/.test(hash || "") || password.length > 200)
    return false;
  const actual = (await scrypt(password, salt, 64)) as Buffer;
  return (
    timingSafeEqual(actual, Buffer.from(hash, "hex")) &&
    user === (process.env.AGENDA_ADMIN_USER || "admin")
  );
}

export async function isAdmin() {
  const token = (await cookies()).get(cookieName)?.value;
  if (
    !passwordHash() ||
    !token ||
    !/^\d{13}\.[a-zA-Z0-9_-]{22}\.[a-zA-Z0-9_-]{43}$/.test(token)
  )
    return false;
  const [expires, nonce, signed] = token.split(".");
  return (
    Number(expires) > Date.now() &&
    timingSafeEqual(
      Buffer.from(signed, "base64url"),
      signature(`${expires}.${nonce}`),
    )
  );
}

export async function startAdminSession(remember: boolean) {
  const payload = `${Date.now() + duration * 1000}.${randomBytes(16).toString("base64url")}`;
  const token = payload + "." + signature(payload).toString("base64url");
  const jar = await cookies();
  jar.set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: remember ? duration : undefined,
  });
}

export async function endAdminSession() {
  const jar = await cookies();
  jar.set(cookieName, "", { path: "/admin", maxAge: 0 });
}

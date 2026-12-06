import {
  createHash,
  createHmac,
  randomBytes,
  scrypt as deriveKey,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { readPrivate, updatePrivate } from "./agenda";

const scrypt = promisify(deriveKey);
const cookieName = "luxury_agenda_session";
const duration = 8 * 60 * 60;
const path = "agenda/accounts.json";
const empty = { accounts: {}, codes: {} } as AccountStore;

export type AccessMode = "create" | "reset";
type AccountStore = {
  accounts: Record<string, string>;
  codes: Record<string, { user: string; mode: AccessMode; expires: number }>;
};

export const ownerUser = (process.env.AGENDA_ADMIN_USER || "admin")
  .trim()
  .toLowerCase();

function initialHash() {
  return process.env.AGENDA_ADMIN_PASSWORD_HASH?.trim() || "";
}

export function validUsername(user: string) {
  return /^[a-z0-9][a-z0-9._-]{2,31}$/.test(user);
}

function hashFor(store: AccountStore, user: string) {
  if (Object.hasOwn(store.accounts, user)) return store.accounts[user];
  return user === ownerUser ? initialHash() : "";
}

async function userHash(user: string) {
  if (!validUsername(user) || !initialHash()) return "";
  return hashFor((await readPrivate(path, empty)).data, user);
}

function signature(payload: string, credential: string) {
  return createHmac("sha256", initialHash())
    .update("studio-agenda:" + payload + ":" + credential)
    .digest();
}

export async function verifyCredentials(user: string, password: string) {
  if (password.length > 200) return null;
  const stored = await userHash(user);
  const [salt, hash] = (stored || initialHash()).split(":");
  if (!salt || !/^[a-f\d]{128}$/.test(hash || "")) return null;
  const actual = (await scrypt(password, salt, 64)) as Buffer;
  return timingSafeEqual(actual, Buffer.from(hash, "hex")) && stored
    ? stored
    : null;
}

export async function adminUser() {
  const token = (await cookies()).get(cookieName)?.value;
  if (
    !initialHash() ||
    !token ||
    !/^\d{13}\.[a-z0-9._-]+\.[a-zA-Z0-9_-]{22}\.[a-zA-Z0-9_-]{43}$/.test(token)
  )
    return null;
  const separator = token.lastIndexOf(".");
  const payload = token.slice(0, separator);
  const userStart = payload.indexOf(".") + 1;
  const user = payload.slice(userStart, payload.lastIndexOf("."));
  if (Number(payload.slice(0, userStart - 1)) <= Date.now()) return null;
  const stored = await userHash(user);
  return stored &&
    timingSafeEqual(
      Buffer.from(token.slice(separator + 1), "base64url"),
      signature(payload, stored),
    )
    ? user
    : null;
}

export async function isAdmin() {
  return !!(await adminUser());
}

export async function startAdminSession(
  user: string,
  credential: string,
  remember: boolean,
) {
  const payload = `${Date.now() + duration * 1000}.${user}.${randomBytes(16).toString("base64url")}`;
  const token =
    payload + "." + signature(payload, credential).toString("base64url");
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
  (await cookies()).set(cookieName, "", { path: "/admin", maxAge: 0 });
}

function digestCode(code: string) {
  return createHash("sha256").update(code).digest("hex");
}

function validCode(
  store: AccountStore,
  key: string,
  user: string,
  mode: AccessMode,
) {
  const token = store.codes[key];
  return (
    token?.user === user && token.mode === mode && token.expires > Date.now()
  );
}

export async function issueAccessCode(user: string, mode: AccessMode) {
  if (!validUsername(user) || (await adminUser()) !== ownerUser) return null;
  const code = randomBytes(18).toString("base64url");
  const updated = await updatePrivate(path, empty, (store) => {
    if (Boolean(hashFor(store, user)) !== (mode === "reset")) return null;
    const now = Date.now();
    const codes = Object.fromEntries(
      Object.entries(store.codes).filter(
        ([, value]) =>
          value.expires > now && !(value.user === user && value.mode === mode),
      ),
    );
    codes[digestCode(code)] = { user, mode, expires: now + 30 * 60 * 1000 };
    return { ...store, codes };
  });
  return updated ? code : null;
}

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + ((await scrypt(password, salt, 64)) as Buffer).toString("hex");
}

export async function createTeamAccount(user: string, password: string) {
  if (
    !validUsername(user) || password.length < 12 || password.length > 200 ||
    (await adminUser()) !== ownerUser
  ) return false;

  const credential = await hashPassword(password);
  return updatePrivate(path, empty, (store) => {
    if (hashFor(store, user)) return null;
    return { ...store, accounts: { ...store.accounts, [user]: credential } };
  });
}

export async function consumeAccessCode(
  user: string,
  mode: AccessMode,
  code: string,
  password: string,
) {
  if (
    !validUsername(user) ||
    !/^[a-zA-Z0-9_-]{24}$/.test(code) ||
    password.length < 12 ||
    password.length > 200 ||
    !initialHash()
  )
    return false;
  const key = digestCode(code);
  const { data: store } = await readPrivate(path, empty);
  if (!validCode(store, key, user, mode)) return false;

  const credential = await hashPassword(password);
  return updatePrivate(path, empty, (store) => {
    if (
      !validCode(store, key, user, mode) ||
      Boolean(hashFor(store, user)) !== (mode === "reset")
    )
      return null;
    const codes = { ...store.codes };
    delete codes[key];
    return {
      ...store,
      accounts: { ...store.accounts, [user]: credential },
      codes,
    };
  });
}

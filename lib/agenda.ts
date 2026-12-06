import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { createHash, randomUUID } from "node:crypto";

type Reservation = { name: string; phone: string; service: string };
export type Slot = { at: string; reservation?: Reservation & { id: string } };
type Attempt = { count: number; expires: number };

export const servicesForBooking = [
  "Avaliação de Mega Hair",
  "Fita Adesiva",
  "Ponto Americano",
  "Tecimento Próprio Exclusivo",
];

const calendarPath = "agenda/slots.json";

export async function readPrivate<T>(path: string, initial: T) {
  const blob = await get(path, { access: "private", useCache: false });
  if (!blob) return { data: initial, etag: undefined };
  if (blob.statusCode !== 200) throw new Error("Armazenamento indisponível");
  return {
    data: (await new Response(blob.stream).json()) as T,
    etag: blob.blob.etag,
  };
}

export async function updatePrivate<T>(
  path: string,
  initial: T,
  next: (data: T) => T | null,
) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data, etag } = await readPrivate(path, initial);
    const revision = next(data);
    if (!revision) return false;
    try {
      await put(path, JSON.stringify(revision), {
        access: "private",
        allowOverwrite: !!etag,
        ifMatch: etag,
        contentType: "application/json",
      });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) continue;
      // Only retry an initial creation if another request created the file.
      if (!etag && (await readPrivate(path, initial)).etag) continue;
      throw error;
    }
  }
  throw new Error("Muitas atualizações simultâneas");
}

export function parseSlot(at: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at)) return NaN;
  const date = new Date(at + ":00-03:00");
  if (!Number.isFinite(date.getTime())) return NaN;
  const wallTime = new Date(date.getTime() - 3 * 3600000)
    .toISOString()
    .slice(0, 16);
  return wallTime === at ? date.getTime() : NaN;
}

export function slotLabel(at: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  }).format(parseSlot(at));
}

export function todayInStudio() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo",
  }).format();
}

export async function upcomingSlots() {
  const { data } = await readPrivate<Slot[]>(calendarPath, []);
  return data
    .filter((slot) => parseSlot(slot.at) > Date.now())
    .sort((a, b) => a.at.localeCompare(b.at));
}

export async function changeSlot(
  action: "add" | "remove" | "book" | "cancel",
  at: string,
  reservation?: Reservation,
  reservationId?: string,
) {
  const score = parseSlot(at);
  if (!Number.isFinite(score) || score > Date.now() + 120 * 86400000)
    return false;
  const booking = reservation && { ...reservation, id: randomUUID() };
  return updatePrivate<Slot[]>(calendarPath, [], (slots) => {
    if (score <= Date.now()) return null;

    const current = slots.find((slot) => slot.at === at);
    if (action === "add") return current ? null : [...slots, { at }];
    if (!current) return null;
    if (action === "cancel")
      return reservationId && current.reservation?.id === reservationId
        ? slots.map((slot) => (slot.at === at ? { at } : slot))
        : null;
    if (current.reservation) return null;
    if (action === "remove") return slots.filter((slot) => slot.at !== at);
    return booking
      ? slots.map((slot) =>
          slot.at === at ? { at, reservation: booking } : slot,
        )
      : null;
  });
}

export async function allowAttempt(
  name: string,
  identifier: string,
  limit: number,
  window: number,
) {
  const digest = createHash("sha256").update(identifier).digest("hex");
  // Separate shards keep unrelated requests from writing the same limiter document.
  const path = `agenda/limits/${name}-${digest.slice(0, 2)}.json`;
  return updatePrivate<Record<string, Attempt>>(path, {}, (attempts) => {
    const now = Date.now();
    const active = Object.fromEntries(
      Object.entries(attempts).filter(([, value]) => value.expires > now),
    );
    const previous = active[digest] ?? {
      count: 0,
      expires: now + window * 1000,
    };
    if (previous.count >= limit) return null;
    active[digest] = { ...previous, count: previous.count + 1 };
    return active;
  });
}

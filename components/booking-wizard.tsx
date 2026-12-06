"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Layers,
  LockKeyhole,
  Package,
  Sparkles,
  Waves,
} from "lucide-react";
import { bookSlot } from "@/app/agenda-actions";

const steps = ["Serviço", "Data e horário", "Confirmação"];
const details = [
  { title: "Mega Hair", description: "Alongamento e volume", icon: Waves },
  { description: "Praticidade e resultado natural", icon: Package },
  { description: "Volume e segurança", icon: Sparkles },
  { description: "Personalizado e integrado", icon: Layers },
];

function SubmitBooking() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="agenda-primary" disabled={pending}>
      {pending ? "Confirmando…" : "Confirmar agendamento"}
    </button>
  );
}

export function BookingWizard({
  services,
  slots,
}: {
  services: string[];
  slots: { at: string; label: string }[] | null;
}) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(services[0] ?? "");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const changed = useRef(false);
  const days = [...new Set(slots?.map(({ at }) => at.slice(0, 10)))];

  useEffect(() => {
    if (changed.current) {
      heading.current?.focus({
        preventScroll: window.matchMedia("(max-width: 760px)").matches,
      });
    }
  }, [step]);

  function go(next: number) {
    changed.current = true;
    setStep(next);
  }

  return (
    <>
      <ol className="booking-steps" aria-label="Etapas do agendamento">
        {steps.map((label, index) => (
          <li
            key={label}
            aria-current={step === index ? "step" : undefined}
            data-done={step > index}
          >
            <span>{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <h3 className="booking-step-title" tabIndex={-1} ref={heading}>
        {
          [
            "Escolha o serviço",
            "Escolha a data e o horário",
            "Confirme seu agendamento",
          ][step]
        }
      </h3>
      {step === 0 && (
        <p className="booking-mobile-copy booking-service-hint">
          Selecione o procedimento desejado.
        </p>
      )}
      {step === 0 && (
        <div
          className="booking-service-grid"
          role="radiogroup"
          aria-label="Serviço"
        >
          {services.map((value, index) => {
            const info = details[index];
            const Icon = info?.icon ?? Sparkles;
            return (
              <label className="booking-choice" key={value}>
                <input
                  type="radio"
                  name="service-choice"
                  value={value}
                  checked={service === value}
                  onChange={() => setService(value)}
                />
                <Icon size={28} aria-hidden="true" />
                <span>
                  <strong>{info?.title ?? value}</strong>
                  <small>{info?.description}</small>
                </span>
              </label>
            );
          })}
        </div>
      )}
      {step === 1 &&
        (slots?.length ? (
          <div className="agenda-form">
            <label>
              Data
              <select
                value={day}
                onChange={(event) => {
                  setDay(event.target.value);
                  setSlot("");
                }}
              >
                <option value="">Selecione uma data</option>
                {days.map((date) => (
                  <option key={date} value={date}>
                    {date.split("-").reverse().join("/")}
                  </option>
                ))}
              </select>
            </label>
            {day && (
              <div
                className="booking-time-grid"
                role="radiogroup"
                aria-label="Horário"
              >
                {slots
                  .filter(({ at }) => at.startsWith(day + "T"))
                  .map(({ at }) => (
                    <label className="booking-time" key={at}>
                      <input
                        type="radio"
                        name="time-choice"
                        value={at}
                        checked={slot === at}
                        onChange={() => setSlot(at)}
                      />
                      <span>{at.slice(11)}</span>
                    </label>
                  ))}
              </div>
            )}
          </div>
        ) : (
          <p className="agenda-empty">
            {slots
              ? "Ainda não há horários disponíveis. Consulte novamente em breve."
              : "A agenda está indisponível no momento. Tente novamente em instantes."}
          </p>
        ))}
      {step === 0 && (
        <p className="booking-desktop-copy booking-desktop-notice">
          <CalendarDays size={21} aria-hidden="true" />
          <span>
            <strong>Importante:</strong> escolha uma data e um horário
            disponíveis. A equipe poderá entrar em contato pelo WhatsApp sobre
            sua reserva.
          </span>
        </p>
      )}
      {step < 2 && (
        <div className="booking-actions">
          {step > 0 && (
            <button
              className="agenda-outline"
              type="button"
              onClick={() => go(0)}
            >
              <ArrowLeft size={16} aria-hidden="true" /> Voltar
            </button>
          )}
          <button
            className="agenda-primary"
            type="button"
            disabled={step === 0 ? !service : !slot}
            onClick={() => go(step + 1)}
          >
            <span className="booking-desktop-copy">Avançar</span>
            <span className="booking-mobile-copy">Continuar</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
      {step === 0 && (
        <p className="booking-mobile-copy booking-security">
          <LockKeyhole size={14} aria-hidden="true" /> Agendamento simples,
          rápido e seguro.
        </p>
      )}
      {step === 2 && (
        <form action={bookSlot} className="agenda-form">
          <p className="agenda-empty booking-summary">
            <strong>{service}</strong>
            <br />
            {slots?.find(({ at }) => at === slot)?.label}
          </p>
          <input type="hidden" name="service" value={service} />
          <input type="hidden" name="slot" value={slot} />
          <div className="agenda-fields">
            <label>
              Nome
              <input
                name="name"
                autoComplete="name"
                minLength={2}
                maxLength={80}
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              WhatsApp
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="(21) 99999-9999"
                maxLength={22}
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
          </div>
          <small>
            Seu WhatsApp será usado para contato sobre este atendimento.
          </small>
          <div className="booking-actions">
            <button
              className="agenda-outline"
              type="button"
              onClick={() => go(1)}
            >
              <ArrowLeft size={16} aria-hidden="true" /> Voltar
            </button>
            <SubmitBooking />
          </div>
        </form>
      )}
    </>
  );
}

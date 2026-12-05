"use client";

import type { FormEvent } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { whatsappMessageUrl } from "@/lib/whatsapp";

const interests = [
  "Agendar atendimento",
  "Escolher a técnica ideal",
  "Consultar valores do curso",
  "Outro assunto",
];

export function ContactForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const interest = String(data.get("interest") ?? "");
    const note = String(data.get("note") ?? "").trim();
    const message = [
      `Olá! Meu nome é ${name} e vim pelo site Studio Luxury Hair.`,
      `Meu interesse: ${interest}.`,
      note,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.assign(whatsappMessageUrl(message));
  }

  return (
    <form
      className="contact-form"
      onSubmit={submit}
      aria-describedby="contact-form-note"
    >
      <div className="contact-form-fields">
        <label>
          Seu nome
          <input
            name="name"
            autoComplete="name"
            placeholder="Digite seu nome"
            maxLength={80}
            pattern=".*\S.*"
            required
          />
        </label>
        <label>
          Como podemos ajudar?
          <span className="contact-form-select">
            <select name="interest" defaultValue="" required>
              <option value="" disabled>
                Escolha uma opção
              </option>
              {interests.map((interest) => (
                <option key={interest}>{interest}</option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
        </label>
      </div>
      <label>
        Sua mensagem <span>(opcional)</span>
        <textarea
          name="note"
          rows={3}
          maxLength={500}
          placeholder="Conte um pouco sobre o que você procura."
        />
      </label>
      <div className="contact-form-actions">
        <button className="button" type="submit">
          Enviar solicitação <ArrowRight size={15} aria-hidden="true" />
        </button>
        <p id="contact-form-note">
          Você poderá revisar a mensagem no WhatsApp antes de enviar.
        </p>
      </div>
    </form>
  );
}

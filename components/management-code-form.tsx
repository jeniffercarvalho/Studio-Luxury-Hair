"use client";

import { useActionState } from "react";
import { generateManagementCode } from "@/app/agenda-actions";

export function ManagementCodeForm() {
  const [state, action, pending] = useActionState(generateManagementCode, {});
  return (
    <form action={action} className="agenda-form">
      <label>
        Usuário
        <input
          name="user"
          autoCapitalize="none"
          spellCheck={false}
          minLength={3}
          maxLength={32}
          pattern="[a-z0-9][a-z0-9._\\-]{2,31}"
          required
        />
        <small>
          Use letras minúsculas, números, ponto, hífen ou sublinhado.
        </small>
      </label>
      <label>
        Tipo de código
        <select name="operation">
          <option value="create">Convite para criar acesso</option>
          <option value="reset">Redefinição de senha</option>
        </select>
      </label>
      <button className="agenda-primary" type="submit" disabled={pending}>
        {pending ? "Gerando…" : "Gerar código"}
      </button>
      {state.code && (
        <p className="agenda-notice agenda-success" role="status">
          Código válido por 30 minutos e para um único uso.
          <br />
          <strong className="management-code">{state.code}</strong>
        </p>
      )}
      {state.message && (
        <p className="agenda-notice" role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}

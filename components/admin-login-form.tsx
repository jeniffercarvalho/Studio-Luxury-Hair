"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { saveManagementCredentials, signIn } from "@/app/agenda-actions";

function LoginButton({ mode }: { mode: "login" | "create" | "reset" }) {
  const { pending } = useFormStatus();
  const label = {
    login: "Entrar",
    create: "Criar acesso",
    reset: "Salvar nova senha",
  }[mode];
  return (
    <button className="agenda-primary" type="submit" disabled={pending}>
      {pending ? "Aguarde…" : label}
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  );
}

export function AdminLoginForm({
  mode,
}: {
  mode: "login" | "create" | "reset";
}) {
  const [showPassword, setShowPassword] = useState(false);
  const VisibilityIcon = showPassword ? EyeOff : Eye;
  return (
    <form
      action={mode === "login" ? signIn : saveManagementCredentials}
      className="agenda-form studio-login-form"
    >
      {mode !== "login" && (
        <input type="hidden" name="operation" value={mode} />
      )}
      <label>
        Usuário
        <span className="studio-login-field">
          <UserRound size={18} aria-hidden="true" />
          <input
            name="user"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={32}
            placeholder="Digite seu usuário"
            required
          />
        </span>
      </label>
      {mode !== "login" && (
        <label>
          {mode === "create" ? "Código de convite" : "Código de recuperação"}
          <input
            name="code"
            autoComplete="one-time-code"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={24}
            required
          />
        </label>
      )}
      <label htmlFor="admin-password">Senha</label>
      <div className="studio-login-field studio-login-password">
        <LockKeyhole size={18} aria-hidden="true" />
        <input
          id="admin-password"
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          minLength={mode === "login" ? undefined : 12}
          maxLength={200}
          placeholder="Digite sua senha"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
        >
          <VisibilityIcon size={18} aria-hidden="true" />
        </button>
      </div>
      {mode === "login" ? (
        <label className="studio-login-remember">
          <input type="checkbox" name="remember" /> Lembrar meu acesso
        </label>
      ) : (
        <label>
          Confirmar nova senha
          <input
            type={showPassword ? "text" : "password"}
            name="confirm"
            autoComplete="new-password"
            minLength={12}
            maxLength={200}
            required
          />
          <small>Use pelo menos 12 caracteres.</small>
        </label>
      )}
      <LoginButton mode={mode} />
    </form>
  );
}

"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { signIn } from "@/app/agenda-actions";

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <button className="agenda-primary" type="submit" disabled={pending}>
      {pending ? "Entrando…" : "Entrar"}
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  );
}

export function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const VisibilityIcon = showPassword ? EyeOff : Eye;
  return (
    <form action={signIn} className="agenda-form studio-login-form">
      <label>
        Usuário
        <span className="studio-login-field">
          <UserRound size={18} aria-hidden="true" />
          <input
            name="user"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={100}
            placeholder="Digite seu usuário"
            required
          />
        </span>
      </label>
      <label htmlFor="admin-password">Senha</label>
      <div className="studio-login-field studio-login-password">
        <LockKeyhole size={18} aria-hidden="true" />
        <input
          id="admin-password"
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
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
      <label className="studio-login-remember">
        <input type="checkbox" name="remember" /> Lembrar meu acesso
      </label>
      <LoginButton />
    </form>
  );
}

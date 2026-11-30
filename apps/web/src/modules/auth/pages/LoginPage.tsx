import { useState } from "react";
import type { FormEvent } from "react";
import type { AuthLoginData } from "@frota-prime/contracts";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AppAlert,
  AppButton,
  AppTextField,
  getApiErrorMessage,
} from "../../shared";
import { useAuth } from "../context/useAuth";
import { authService } from "../services/authService";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState<AuthLoginData>({ email: "", password: "" });
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    setIsSubmitting(true);

    try {
      const response = await authService.login(form);
      login(response);
      const state = location.state as { from?: { pathname?: string } } | null;
      navigate(state?.from?.pathname ?? "/veiculos", {
        replace: true,
        state: { successMessage: response.message },
      });
    } catch (error) {
      setNotice(
        getApiErrorMessage(error, "Não foi possível entrar. Tente novamente."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[410px]">
      <div className="mb-8">
        <p className="mb-3 mt-0 text-[11px] font-bold uppercase tracking-[1.25px] text-ink-secondary">
          ÁREA DO CLIENTE
        </p>
        <h1 className="m-0 font-display text-[33px] font-semibold leading-[1.1] text-ink-heading sm:text-[38px]">
          Entrar
        </h1>
        <p className="mb-0 mt-2.5 text-sm text-ink-secondary">
          Acesse sua conta FrotaPrime.
        </p>
      </div>

      <form className="grid gap-3.5" onSubmit={handleSubmit}>
        <AppTextField
          id="login-email"
          name="email"
          label="E-mail"
          type="email"
          fieldSize="lg"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />

        <AppTextField
          id="login-password"
          name="password"
          label="Senha"
          type="password"
          fieldSize="lg"
          autoComplete="current-password"
          placeholder="Mínimo de 6 caracteres"
          value={form.password}
          onChange={(event) =>
            setForm({ ...form, password: event.target.value })
          }
          slotProps={{ htmlInput: { minLength: 6 } }}
          required
        />

        {notice && <AppAlert tone="error">{notice}</AppAlert>}

        <AppButton
          type="submit"
          fullWidth
          isLoading={isSubmitting}
          loadingLabel="Entrando..."
          className="mt-2 min-h-[49px]"
        >
          Entrar na conta
        </AppButton>
      </form>

      <p className="mb-0 mt-6 text-center text-[13px] text-ink-secondary">
        Ainda não tem cadastro?{" "}
        <Link
          to="/cadastro"
          className="font-bold text-forest-700 underline underline-offset-[3px]"
        >
          Criar conta
        </Link>
      </p>
    </div>
  );
};

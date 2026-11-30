import { useState } from "react";
import type { FormEvent } from "react";
import type { AuthSignupData } from "@frota-prime/contracts";
import { Link, useNavigate } from "react-router-dom";
import {
  AppAlert,
  AppButton,
  AppTextField,
  getApiErrorMessage,
} from "../../shared";
import { useAuth } from "../context/useAuth";
import { authService } from "../services/authService";

export const RegisterPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<AuthSignupData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    setIsSubmitting(true);

    try {
      const response = await authService.register(form);
      login(response);
      navigate("/veiculos", {
        replace: true,
        state: { successMessage: response.message },
      });
    } catch (error) {
      setNotice(
        getApiErrorMessage(
          error,
          "Não foi possível criar a conta. Tente novamente.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[410px]">
      <div className="mb-7">
        <p className="mb-3 mt-0 text-[11px] font-bold uppercase tracking-[1.25px] text-ink-secondary">
          NOVA CONTA
        </p>
        <h1 className="m-0 font-display text-[33px] font-semibold leading-[1.1] text-ink-heading sm:text-[38px]">
          Criar cadastro
        </h1>
        <p className="mb-0 mt-2.5 text-sm text-ink-secondary">
          Preencha seus dados para continuar.
        </p>
      </div>

      <form className="grid gap-3" onSubmit={handleSubmit}>
        <AppTextField
          id="register-name"
          name="name"
          label="Nome"
          type="text"
          autoComplete="name"
          placeholder="Seu nome completo"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          slotProps={{ htmlInput: { minLength: 2 } }}
          required
        />

        <AppTextField
          id="register-email"
          name="email"
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />

        <AppTextField
          id="register-password"
          name="password"
          label="Senha"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo de 6 caracteres"
          value={form.password}
          onChange={(event) =>
            setForm({ ...form, password: event.target.value })
          }
          slotProps={{ htmlInput: { minLength: 6 } }}
          required
        />

        <AppTextField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirmar senha"
          type="password"
          autoComplete="new-password"
          placeholder="Repita sua senha"
          value={form.confirmPassword}
          onChange={(event) =>
            setForm({ ...form, confirmPassword: event.target.value })
          }
          slotProps={{ htmlInput: { minLength: 6 } }}
          required
        />

        {notice && <AppAlert tone="error">{notice}</AppAlert>}

        <AppButton
          type="submit"
          fullWidth
          isLoading={isSubmitting}
          loadingLabel="Criando conta..."
          className="mt-1.5 min-h-[49px]"
        >
          Criar conta
        </AppButton>
      </form>

      <p className="mb-0 mt-6 text-center text-[13px] text-ink-secondary">
        Já tem cadastro?{" "}
        <Link
          to="/login"
          className="font-bold text-forest-700 underline underline-offset-[3px]"
        >
          Entrar
        </Link>
      </p>
    </div>
  );
};

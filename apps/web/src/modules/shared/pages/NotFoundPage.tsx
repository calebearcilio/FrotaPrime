import { useNavigate } from "react-router-dom";
import { AppButton } from "../components/AppButton";
import { AppPanel } from "../components/AppPanel";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="grid min-h-screen place-items-center bg-canvas p-6">
      <AppPanel
        eyebrow="ERRO 404"
        title="Página não encontrada"
        className="w-full max-w-md"
      >
        <p className="mb-5 mt-0 text-sm text-ink-secondary">
          O endereço solicitado não existe ou foi movido.
        </p>
        <AppButton type="button" onClick={() => navigate("/veiculos")}>
          Voltar para a frota
        </AppButton>
      </AppPanel>
    </div>
  );
};

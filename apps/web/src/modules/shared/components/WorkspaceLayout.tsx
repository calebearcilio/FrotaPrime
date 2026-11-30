import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/context/useAuth";
import { AppAlert } from "./AppAlert";
import { AppButton } from "./AppButton";
import { BrandMark } from "./BrandMark";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `grid min-h-full items-center border-b-2 text-[13px] font-semibold no-underline transition-colors ${
    isActive
      ? "border-forest-600 text-forest-850"
      : "border-transparent text-ink-secondary hover:text-forest-850"
  }`;

export const WorkspaceLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const successMessage = (
    location.state as { successMessage?: string } | null
  )?.successMessage;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="min-h-screen bg-canvas">
      <AppBar
        position="static"
        color="transparent"
        className="border-b border-border-header bg-surface shadow-none"
      >
        <Toolbar
          disableGutters
          className="flex min-h-[76px] flex-wrap items-center justify-between gap-x-3.5 px-4.5 pt-3 sm:flex-nowrap sm:justify-start sm:gap-10.5 sm:px-[5vw] sm:py-0"
        >
          <NavLink
            to="/veiculos"
            aria-label="FrotaPrime, início"
            className="flex-none no-underline"
          >
            <BrandMark size="sm" tone="dark" />
          </NavLink>

          <nav
            aria-label="Navegação principal"
            className="order-1 flex min-h-[44px] w-full items-center gap-6 self-stretch sm:order-none sm:min-h-[76px] sm:w-auto sm:gap-6.5"
          >
            <NavLink to="/veiculos" className={navLinkClass}>
              Veículos
            </NavLink>
            <NavLink to="/locacoes" className={navLinkClass}>
              Locações
            </NavLink>
          </nav>

          <div className="ml-auto flex min-h-[54px] items-center gap-2.5 sm:min-h-0 sm:gap-4.5">
            <div className="flex flex-col gap-0.5 text-right">
              <strong className="text-[13px] font-bold text-forest-750">
                {user?.name}
              </strong>
              <span className="max-w-[150px] truncate text-[11px] text-ink-muted sm:max-w-none">
                {user?.email}
              </span>
            </div>
            <AppButton
              type="button"
              tone="outline"
              onClick={handleLogout}
              endIcon={<LogoutOutlinedIcon className="text-[15px]" />}
            >
              Sair
            </AppButton>
          </div>
        </Toolbar>
      </AppBar>

      <section className="mx-auto w-[calc(100%-36px)] max-w-[1120px] py-8 sm:w-[min(1120px,calc(100%-48px))] sm:py-12">
        {successMessage && (
          <AppAlert tone="success" className="mb-6">
            {successMessage}
          </AppAlert>
        )}
        <Outlet />
      </section>
    </main>
  );
};

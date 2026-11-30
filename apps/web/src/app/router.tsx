import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import {
  AuthFrame,
  GuestOnlyRoute,
  LoginPage,
  ProtectedRoute,
  RegisterPage,
  useAuth,
} from "../modules/auth";
import { RentalsPage } from "../modules/rentals";
import { WorkspaceLayout } from "../modules/shared";
import { VehiclesPage } from "../modules/vehicles";

const HomeRedirect = () => {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? "/veiculos" : "/login"} replace />;
};

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<GuestOnlyRoute />}>
        <Route
          path="/login"
          element={
            <AuthFrame>
              <LoginPage />
            </AuthFrame>
          }
        />
        <Route
          path="/cadastro"
          element={
            <AuthFrame>
              <RegisterPage />
            </AuthFrame>
          }
        />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<WorkspaceLayout />}>
          <Route path="/veiculos" element={<VehiclesPage />} />
          <Route path="/locacoes" element={<RentalsPage />} />
        </Route>
      </Route>

      <Route path="/" element={<HomeRedirect />} />
      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  </BrowserRouter>
);

import type { Vehicle } from "@frota-prime/contracts";
import { AppStatusBadge, AppTable, formatCurrency } from "../../shared";
import type { TableColumn } from "../../shared";

type VehicleListProps = {
  vehicles: Vehicle[];
  isLoading: boolean;
  error: string | null;
};

const vehicleColumns: TableColumn<Vehicle>[] = [
  {
    id: "brand",
    header: "Marca",
    renderCell: (vehicle) => vehicle.brand,
  },
  {
    id: "model",
    header: "Modelo",
    renderCell: (vehicle) => vehicle.model,
  },
  {
    id: "licensePlate",
    header: "Placa",
    cellClassName: "font-display font-semibold tracking-[0.5px]",
    renderCell: (vehicle) => vehicle.licensePlate,
  },
  {
    id: "year",
    header: "Ano",
    renderCell: (vehicle) => vehicle.year,
  },
  {
    id: "dailyRate",
    header: "Diária",
    align: "right",
    renderCell: (vehicle) => formatCurrency(vehicle.dailyRate),
  },
  {
    id: "available",
    header: "Situação",
    renderCell: (vehicle) => (
      <AppStatusBadge
        tone={vehicle.available ? "available" : "unavailable"}
        label={vehicle.available ? "Disponível" : "Indisponível"}
      />
    ),
  },
];

export const VehicleList = ({
  vehicles,
  isLoading,
  error,
}: VehicleListProps) => (
  <AppTable
    columns={vehicleColumns}
    rows={vehicles}
    rowKey={(vehicle) => vehicle.id}
    loading={isLoading}
    loadingText="Carregando veículos..."
    errorText={error}
    emptyText="Nenhum veículo encontrado."
  />
);

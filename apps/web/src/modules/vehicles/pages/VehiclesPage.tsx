import { useEffect, useState } from "react";
import type {
  ListVehiclesQuery,
  Vehicle,
  VehicleAvailabilityFilter,
} from "@frota-prime/contracts";
import {
  AppPanel,
  AppSelectField,
  getApiErrorMessage,
} from "../../shared";
import type { SelectOption } from "../../shared";
import { VehicleForm } from "../components/VehicleForm";
import { VehicleList } from "../components/VehicleList";
import { vehicleService } from "../services/vehicleService";

const availabilityOptions: SelectOption[] = [
  { value: "all", label: "Todos" },
  { value: "true", label: "Disponíveis" },
  { value: "false", label: "Indisponíveis" },
];

export const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [filter, setFilter] = useState<VehicleAvailabilityFilter>("all");
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const params: ListVehiclesQuery | undefined =
      filter === "all" ? undefined : { disponivel: filter };

    vehicleService
      .list(params)
      .then((data) => {
        if (!isActive) return;
        setVehicles(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!isActive) return;
        setError(
          getApiErrorMessage(err, "Não foi possível carregar os veículos."),
        );
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [filter, reloadKey]);

  const handleFilterChange = (value: string) => {
    setIsLoading(true);
    setFilter(value as VehicleAvailabilityFilter);
  };

  const handleVehicleCreated = () => {
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  };

  return (
    <div className="grid gap-7">
      <h1 className="m-0 font-display text-[30px] font-semibold text-ink-heading">
        Veículos
      </h1>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
        <VehicleForm onCreated={handleVehicleCreated} />

        <AppPanel
          eyebrow="FROTA"
          title="Veículos cadastrados"
          headerAction={
            <AppSelectField
              id="vehicle-filter"
              label="Disponibilidade"
              value={filter}
              options={availabilityOptions}
              fieldSize="sm"
              className="min-w-[170px]"
              onChange={handleFilterChange}
            />
          }
        >
          <VehicleList
            vehicles={vehicles}
            isLoading={isLoading}
            error={error}
          />
        </AppPanel>
      </div>
    </div>
  );
};

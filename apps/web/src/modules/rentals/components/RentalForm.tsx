import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { CreateRentalInput, Rental, Vehicle } from "@frota-prime/contracts";
import {
  AppAlert,
  AppButton,
  AppPanel,
  AppSelectField,
  AppTextField,
  formatCurrency,
  getApiErrorMessage,
} from "../../shared";
import type { SelectOption } from "../../shared";
import { vehicleService } from "../../vehicles";
import { rentalService } from "../services/rentalService";

type RentalFormData = {
  vehicleId: string;
  startDate: string;
  expectedReturnDate: string;
};

type RentalFormProps = {
  reloadTrigger?: number;
  onCreated: (rental: Rental) => void;
};

const emptyForm: RentalFormData = {
  vehicleId: "",
  startDate: "",
  expectedReturnDate: "",
};

export const RentalForm = ({
  reloadTrigger = 0,
  onCreated,
}: RentalFormProps) => {
  const [form, setForm] = useState<RentalFormData>(emptyForm);
  const [availableVehicles, setAvailableVehicles] = useState<Vehicle[]>([]);
  const [vehiclesReloadKey, setVehiclesReloadKey] = useState(0);
  const [isLoadingVehicles, setIsLoadingVehicles] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [createdRental, setCreatedRental] = useState<Rental | null>(null);

  useEffect(() => {
    let isActive = true;

    vehicleService
      .list({ disponivel: "true" })
      .then((data) => {
        if (!isActive) return;
        setAvailableVehicles(data);
      })
      .catch((error: unknown) => {
        if (!isActive) return;
        setNotice(
          getApiErrorMessage(
            error,
            "Não foi possível carregar os veículos disponíveis.",
          ),
        );
      })
      .finally(() => {
        if (isActive) setIsLoadingVehicles(false);
      });

    return () => {
      isActive = false;
    };
  }, [reloadTrigger, vehiclesReloadKey]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    setCreatedRental(null);

    if (form.expectedReturnDate <= form.startDate) {
      setNotice(
        "A data prevista de devolução deve ser posterior à data de início.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: CreateRentalInput = {
        vehicleId: Number(form.vehicleId),
        startDate: form.startDate,
        expectedReturnDate: form.expectedReturnDate,
      };
      const rental = await rentalService.create(payload);

      setForm(emptyForm);
      setCreatedRental(rental);
      setIsLoadingVehicles(true);
      setVehiclesReloadKey((key) => key + 1);
      onCreated(rental);
    } catch (error: unknown) {
      setNotice(
        getApiErrorMessage(
          error,
          "Não foi possível registrar a locação. Tente novamente.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const vehicleOptions: SelectOption[] = availableVehicles.map((vehicle) => ({
    value: String(vehicle.id),
    label: `${vehicle.brand} ${vehicle.model} — ${vehicle.licensePlate} (${formatCurrency(vehicle.dailyRate)}/dia)`,
  }));

  const selectPlaceholder = isLoadingVehicles
    ? "Carregando veículos..."
    : availableVehicles.length === 0
      ? "Nenhum veículo disponível"
      : "Selecione um veículo";

  return (
    <AppPanel eyebrow="NOVA LOCAÇÃO" title="Registrar locação">
      <form className="grid gap-3" onSubmit={handleSubmit}>
        <AppSelectField
          id="rental-vehicle"
          name="vehicleId"
          label="Veículo disponível"
          value={form.vehicleId}
          options={vehicleOptions}
          placeholder={selectPlaceholder}
          disabled={isLoadingVehicles || availableVehicles.length === 0}
          onChange={(vehicleId) => setForm({ ...form, vehicleId })}
          required
        />

        <AppTextField
          id="rental-start-date"
          name="startDate"
          label="Data de início"
          type="date"
          value={form.startDate}
          onChange={(event) =>
            setForm({ ...form, startDate: event.target.value })
          }
          required
        />

        <AppTextField
          id="rental-return-date"
          name="expectedReturnDate"
          label="Data prevista de devolução"
          type="date"
          value={form.expectedReturnDate}
          onChange={(event) =>
            setForm({ ...form, expectedReturnDate: event.target.value })
          }
          slotProps={{
            htmlInput: {
              min: form.startDate || undefined,
            },
          }}
          required
        />

        {notice && <AppAlert tone="error">{notice}</AppAlert>}

        {createdRental && (
          <AppAlert tone="success">
            <div className="grid gap-1">
              <strong>
                Locação #{createdRental.id} registrada com sucesso!
              </strong>
              <span>
                Veículo: {createdRental.vehicle.brand}{" "}
                {createdRental.vehicle.model} (
                {createdRental.vehicle.licensePlate})
              </span>
              <span>
                Valor calculado pela API:{" "}
                <strong>{formatCurrency(createdRental.totalAmount)}</strong>
              </span>
            </div>
          </AppAlert>
        )}

        <AppButton
          type="submit"
          fullWidth
          isLoading={isSubmitting}
          loadingLabel="Registrando..."
          disabled={isLoadingVehicles || availableVehicles.length === 0}
          className="mt-1.5 min-h-[49px]"
        >
          Registrar locação
        </AppButton>
      </form>
    </AppPanel>
  );
};

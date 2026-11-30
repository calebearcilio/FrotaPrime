import axios from "axios";
import { useState } from "react";
import type { FormEvent } from "react";
import type { CreateVehicleData, Vehicle } from "@frota-prime/contracts";
import {
  AppAlert,
  AppButton,
  AppPanel,
  AppTextField,
  getApiErrorMessage,
} from "../../shared";
import { vehicleService } from "../services/vehicleService";

type VehicleFormData = {
  brand: string;
  model: string;
  licensePlate: string;
  year: string;
  dailyRate: string;
};

type VehicleFormProps = {
  onCreated: (vehicle: Vehicle) => void;
};

const emptyForm: VehicleFormData = {
  brand: "",
  model: "",
  licensePlate: "",
  year: "",
  dailyRate: "",
};

const DUPLICATE_PLATE_MESSAGE =
  "Já existe um veículo cadastrado com esta placa.";

export const VehicleForm = ({ onCreated }: VehicleFormProps) => {
  const [form, setForm] = useState<VehicleFormData>(emptyForm);
  const [notice, setNotice] = useState<string | null>(null);
  const [plateError, setPlateError] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    setPlateError(false);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      const payload: CreateVehicleData = {
        brand: form.brand,
        model: form.model,
        licensePlate: form.licensePlate.trim().toUpperCase(),
        year: Number(form.year),
        dailyRate: Number(form.dailyRate),
      };
      const created = await vehicleService.create(payload);
      setForm(emptyForm);
      setSuccess(`Veículo ${created.licensePlate} cadastrado com sucesso.`);
      onCreated(created);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setPlateError(true);
        setNotice(DUPLICATE_PLATE_MESSAGE);
      } else {
        setNotice(
          getApiErrorMessage(
            error,
            "Não foi possível cadastrar o veículo. Tente novamente.",
          ),
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppPanel eyebrow="NOVO VEÍCULO" title="Cadastrar veículo">
      <form className="grid gap-3" onSubmit={handleSubmit}>
        <AppTextField
          id="vehicle-brand"
          name="brand"
          label="Marca"
          type="text"
          placeholder="Fiat"
          value={form.brand}
          onChange={(event) => setForm({ ...form, brand: event.target.value })}
          required
        />

        <AppTextField
          id="vehicle-model"
          name="model"
          label="Modelo"
          type="text"
          placeholder="Argo"
          value={form.model}
          onChange={(event) => setForm({ ...form, model: event.target.value })}
          required
        />

        <AppTextField
          id="vehicle-plate"
          name="licensePlate"
          label="Placa"
          type="text"
          placeholder="ABC1D23"
          value={form.licensePlate}
          errorMessage={plateError ? DUPLICATE_PLATE_MESSAGE : undefined}
          onChange={(event) => {
            setForm({ ...form, licensePlate: event.target.value });
            if (plateError) {
              setPlateError(false);
              setNotice(null);
            }
          }}
          slotProps={{ htmlInput: { maxLength: 8 } }}
          required
        />

        <AppTextField
          id="vehicle-year"
          name="year"
          label="Ano"
          type="number"
          placeholder="2024"
          value={form.year}
          onChange={(event) => setForm({ ...form, year: event.target.value })}
          slotProps={{
            htmlInput: {
              min: 1900,
              max: new Date().getFullYear() + 1,
              step: 1,
            },
          }}
          required
        />

        <AppTextField
          id="vehicle-daily-rate"
          name="dailyRate"
          label="Valor da diária (R$)"
          type="number"
          placeholder="150.00"
          value={form.dailyRate}
          onChange={(event) =>
            setForm({ ...form, dailyRate: event.target.value })
          }
          slotProps={{
            htmlInput: {
              min: 0.01,
              step: 0.01,
            },
          }}
          required
        />

        {notice && <AppAlert tone="error">{notice}</AppAlert>}
        {success && <AppAlert tone="success">{success}</AppAlert>}

        <AppButton
          type="submit"
          fullWidth
          isLoading={isSubmitting}
          loadingLabel="Cadastrando..."
          className="mt-1.5 min-h-[49px]"
        >
          Cadastrar veículo
        </AppButton>
      </form>
    </AppPanel>
  );
};

import type { CreateRentalInput, Rental } from "@frota-prime/contracts";
import { httpClient } from "../../shared";

export const rentalService = {
  async list(): Promise<Rental[]> {
    const { data } = await httpClient.get<Rental[]>("/locacoes");
    return data;
  },

  async create(payload: CreateRentalInput): Promise<Rental> {
    const { data } = await httpClient.post<Rental>("/locacoes", payload);
    return data;
  },

  async finalize(rentalId: number): Promise<Rental> {
    const { data } = await httpClient.patch<Rental>(
      `/locacoes/${rentalId}/finalizar`,
    );
    return data;
  },
};

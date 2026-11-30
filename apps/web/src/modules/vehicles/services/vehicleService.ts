import type {
  CreateVehicleData,
  ListVehiclesQuery,
  Vehicle,
} from "@frota-prime/contracts";
import { httpClient } from "../../shared";

export const vehicleService = {
  async list(params?: ListVehiclesQuery): Promise<Vehicle[]> {
    const { data } = await httpClient.get<Vehicle[]>("/veiculos", { params });
    return data;
  },

  async create(payload: CreateVehicleData): Promise<Vehicle> {
    const { data } = await httpClient.post<Vehicle>("/veiculos", payload);
    return data;
  },
};

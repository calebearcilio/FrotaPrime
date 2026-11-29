import { CreateVehicleData, Vehicle } from "@frota-prime/contracts";
import { VehicleAlreadyExistsError } from "../errors/vehicles/VehicleAlreadyExistsError";
import { prisma } from "../repository/prisma";

const toVehicleResponse = (vehicle: {
  id: number;
  brand: string;
  model: string;
  licensePlate: string;
  year: number;
  dailyRate: { toNumber(): number };
  available: boolean;
}): Vehicle => ({
  id: vehicle.id,
  brand: vehicle.brand,
  model: vehicle.model,
  licensePlate: vehicle.licensePlate,
  year: vehicle.year,
  dailyRate: vehicle.dailyRate.toNumber(),
  available: vehicle.available,
});

class VehicleService {
  async create(vehicleData: CreateVehicleData): Promise<Vehicle> {
    try {
      const vehicle = await prisma.vehicle.create({
        data: {
          brand: vehicleData.brand,
          model: vehicleData.model,
          licensePlate: vehicleData.licensePlate,
          year: vehicleData.year,
          dailyRate: vehicleData.dailyRate,
        },
      });

      return toVehicleResponse(vehicle);
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002"
      ) {
        throw new VehicleAlreadyExistsError();
      }

      throw error;
    }
  }

  async list(available?: boolean): Promise<Vehicle[]> {
    const vehicles = await prisma.vehicle.findMany({
      ...(available === undefined ? {} : { where: { available } }),
      orderBy: { id: "asc" },
    });

    return vehicles.map(toVehicleResponse);
  }
}

export default new VehicleService();
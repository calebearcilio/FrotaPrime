import { RENTAL_STATUS } from "@frota-prime/contracts";
import type { Rental } from "@frota-prime/contracts";
import {
  AppButton,
  AppStatusBadge,
  AppTable,
  formatCurrency,
  formatDateUTC,
} from "../../shared";
import type { TableColumn } from "../../shared";

type RentalListProps = {
  rentals: Rental[];
  isLoading: boolean;
  error: string | null;
  finalizingId: number | null;
  onFinalize: (rentalId: number) => void;
};

export const RentalList = ({
  rentals,
  isLoading,
  error,
  finalizingId,
  onFinalize,
}: RentalListProps) => {
  const columns: TableColumn<Rental>[] = [
    {
      id: "vehicle",
      header: "Veículo",
      renderCell: (rental) =>
        `${rental.vehicle.brand} ${rental.vehicle.model}`,
    },
    {
      id: "plate",
      header: "Placa",
      cellClassName: "font-display font-semibold tracking-[0.5px]",
      renderCell: (rental) => rental.vehicle.licensePlate,
    },
    {
      id: "startDate",
      header: "Início",
      renderCell: (rental) => formatDateUTC(rental.startDate),
    },
    {
      id: "expectedReturnDate",
      header: "Prev. Devolução",
      renderCell: (rental) => formatDateUTC(rental.expectedReturnDate),
    },
    {
      id: "returnDate",
      header: "Devolução",
      renderCell: (rental) => formatDateUTC(rental.returnDate),
    },
    {
      id: "totalAmount",
      header: "Valor Total",
      align: "right",
      renderCell: (rental) => formatCurrency(rental.totalAmount),
    },
    {
      id: "status",
      header: "Status",
      renderCell: (rental) => {
        const isActive = rental.status === RENTAL_STATUS.ACTIVE;
        return (
          <AppStatusBadge
            tone={isActive ? "available" : "finalized"}
            label={isActive ? "Ativa" : "Finalizada"}
          />
        );
      },
    },
    {
      id: "actions",
      header: "Ações",
      renderCell: (rental) => {
        const isActive = rental.status === RENTAL_STATUS.ACTIVE;
        const isFinalizing = finalizingId === rental.id;

        if (!isActive) {
          return (
            <span className="text-xs font-semibold text-ink-muted">
              Concluída
            </span>
          );
        }

        return (
          <AppButton
            type="button"
            tone="action"
            isLoading={isFinalizing}
            loadingLabel="Finalizando..."
            onClick={() => onFinalize(rental.id)}
          >
            Finalizar
          </AppButton>
        );
      },
    },
  ];

  return (
    <AppTable
      columns={columns}
      rows={rentals}
      rowKey={(rental) => rental.id}
      loading={isLoading}
      loadingText="Carregando locações..."
      errorText={error}
      emptyText="Nenhuma locação encontrada."
    />
  );
};

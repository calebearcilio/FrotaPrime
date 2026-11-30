import { useEffect, useState } from "react";
import type { Rental } from "@frota-prime/contracts";
import { AppAlert, AppPanel, getApiErrorMessage } from "../../shared";
import { RentalForm } from "../components/RentalForm";
import { RentalList } from "../components/RentalList";
import { rentalService } from "../services/rentalService";

export const RentalsPage = () => {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [finalizingId, setFinalizingId] = useState<number | null>(null);

  useEffect(() => {
    let isActive = true;

    rentalService
      .list()
      .then((data) => {
        if (!isActive) return;
        setRentals(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!isActive) return;
        setError(
          getApiErrorMessage(err, "Não foi possível carregar as locações."),
        );
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  const handleRentalCreated = () => {
    setActionError(null);
    setActionSuccess(null);
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  };

  const handleFinalizeRental = async (rentalId: number) => {
    setActionError(null);
    setActionSuccess(null);
    setFinalizingId(rentalId);

    try {
      const finalized = await rentalService.finalize(rentalId);
      setRentals((current) =>
        current.map((item) => (item.id === rentalId ? finalized : item)),
      );
      setActionSuccess(
        `Locação #${finalized.id} (${finalized.vehicle.licensePlate}) finalizada com sucesso.`,
      );
      setReloadKey((key) => key + 1);
    } catch (err: unknown) {
      setActionError(
        getApiErrorMessage(
          err,
          "Não foi possível finalizar a locação. Tente novamente.",
        ),
      );
    } finally {
      setFinalizingId(null);
    }
  };

  return (
    <div className="grid gap-7">
      <h1 className="m-0 font-display text-[30px] font-semibold text-ink-heading">
        Locações
      </h1>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
        <RentalForm
          reloadTrigger={reloadKey}
          onCreated={handleRentalCreated}
        />

        <AppPanel eyebrow="HISTÓRICO" title="Minhas locações">
          <div className="grid gap-3">
            {actionError && <AppAlert tone="error">{actionError}</AppAlert>}
            {actionSuccess && (
              <AppAlert tone="success">{actionSuccess}</AppAlert>
            )}

            <RentalList
              rentals={rentals}
              isLoading={isLoading}
              error={error}
              finalizingId={finalizingId}
              onFinalize={handleFinalizeRental}
            />
          </div>
        </AppPanel>
      </div>
    </div>
  );
};

import CircularProgress from "@mui/material/CircularProgress";
import MuiTable from "@mui/material/Table";
import MuiTableBody from "@mui/material/TableBody";
import MuiTableCell from "@mui/material/TableCell";
import MuiTableContainer from "@mui/material/TableContainer";
import MuiTableHead from "@mui/material/TableHead";
import MuiTableRow from "@mui/material/TableRow";
import type { ReactNode } from "react";
import { AppAlert } from "./AppAlert";

export type TableColumn<RowItem> = {
  id: string;
  header: string;
  align?: "left" | "right";
  cellClassName?: string;
  renderCell: (row: RowItem) => ReactNode;
};

type AppTableProps<RowItem> = {
  columns: TableColumn<RowItem>[];
  rows: RowItem[];
  rowKey: (row: RowItem) => string | number;
  loading?: boolean;
  loadingText?: string;
  errorText?: string | null;
  emptyText?: string;
};

export function AppTable<RowItem>({
  columns,
  rows,
  rowKey,
  loading = false,
  loadingText = "Carregando dados...",
  errorText = null,
  emptyText = "Nenhum registro encontrado.",
}: AppTableProps<RowItem>) {
  if (loading) {
    return (
      <div className="flex items-center gap-2.5 py-5 text-sm text-ink-secondary">
        <CircularProgress size={16} className="text-forest-600" />
        <span>{loadingText}</span>
      </div>
    );
  }

  if (errorText) {
    return <AppAlert tone="error">{errorText}</AppAlert>;
  }

  if (rows.length === 0) {
    return <p className="m-0 py-4.5 text-sm text-ink-secondary">{emptyText}</p>;
  }

  return (
    <MuiTableContainer className="overflow-x-auto">
      <MuiTable size="small" className="w-full border-collapse">
        <MuiTableHead>
          <MuiTableRow>
            {columns.map((col) => (
              <MuiTableCell
                key={col.id}
                scope="col"
                align={col.align ?? "left"}
                className={col.align === "right" ? "tabular-nums" : undefined}
              >
                {col.header}
              </MuiTableCell>
            ))}
          </MuiTableRow>
        </MuiTableHead>
        <MuiTableBody>
          {rows.map((item) => (
            <MuiTableRow
              key={rowKey(item)}
              className="transition-colors hover:bg-surface-hover/55"
            >
              {columns.map((col) => (
                <MuiTableCell
                  key={col.id}
                  align={col.align ?? "left"}
                  className={`${col.align === "right" ? "tabular-nums" : ""} ${col.cellClassName ?? ""}`}
                >
                  {col.renderCell(item)}
                </MuiTableCell>
              ))}
            </MuiTableRow>
          ))}
        </MuiTableBody>
      </MuiTable>
    </MuiTableContainer>
  );
}

"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { downloadCsv } from "@/lib/csv";
import { todayIso } from "@/lib/dates";
import type { KeywordRow, MetricRow } from "@/types/database";

export function CsvExportButton({ rows, kind = "keywords" }: { rows: (KeywordRow | MetricRow)[]; kind?: "keywords" | "favorites" | "performance" }) {
  return (
    <Button
      variant="secondary"
      onClick={() => downloadCsv(`ten-billion-vault-${kind}-${todayIso()}.csv`, rows as unknown as Record<string, string | number | boolean | null | undefined>[])}
      disabled={rows.length === 0}
    >
      <Download size={16} />
      CSV
    </Button>
  );
}

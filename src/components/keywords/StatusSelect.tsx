"use client";

import { statuses } from "@/types/keyword";
import { Select } from "@/components/ui/Field";

export function StatusSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <Select value={value} onChange={(event) => onChange(event.target.value)}>
      {statuses.map((status) => (
        <option key={status}>{status}</option>
      ))}
    </Select>
  );
}

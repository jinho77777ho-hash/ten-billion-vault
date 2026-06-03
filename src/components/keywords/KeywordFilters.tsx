"use client";

import { Input, Select } from "@/components/ui/Field";
import type { KeywordFiltersState } from "@/types/keyword";
import { statuses } from "@/types/keyword";

export function KeywordFilters({ filters, setFilters }: { filters: KeywordFiltersState; setFilters: (filters: KeywordFiltersState) => void }) {
  return (
    <div className="grid gap-2 rounded-md bg-white p-3 shadow-soft md:grid-cols-5">
      <Input placeholder="검색어" value={filters.query} onChange={(event) => setFilters({ ...filters, query: event.target.value })} />
      <Input type="date" value={filters.date} onChange={(event) => setFilters({ ...filters, date: event.target.value })} />
      <Select value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
        <option value="">전체 상태</option>
        {statuses.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </Select>
      <Input placeholder="카테고리 ID" value={filters.categoryId} onChange={(event) => setFilters({ ...filters, categoryId: event.target.value })} />
      <label className="flex min-h-11 items-center gap-2 rounded-md border border-line bg-white px-3 text-sm font-bold">
        <input type="checkbox" checked={filters.favoriteOnly} onChange={(event) => setFilters({ ...filters, favoriteOnly: event.target.checked })} className="accent-ink" />
        보관함만
      </label>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { CsvExportButton } from "@/components/keywords/CsvExportButton";
import { KeywordCard } from "@/components/keywords/KeywordCard";
import { KeywordFilters } from "@/components/keywords/KeywordFilters";
import { KeywordTable } from "@/components/keywords/KeywordTable";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import { calculatePriorityScore } from "@/lib/score";
import type { KeywordRow } from "@/types/database";
import type { KeywordFiltersState } from "@/types/keyword";

export default function KeywordsPage() {
  const [keywords, setKeywords] = useState<KeywordRow[]>([]);
  const [filters, setFilters] = useState<KeywordFiltersState>({ query: "", date: "", categoryId: "", status: "", favoriteOnly: false });
  const supabase = createClient();

  async function load() {
    if (!isSupabaseConfigured()) return;
    const userId = await getRequiredUserId(supabase);
    if (!userId) return;
    const { data } = await supabase.from("keywords").select("*").order("keyword_date", { ascending: false });
    setKeywords(data ?? []);
  }

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => keywords.filter((item) =>
    (!filters.query || item.keyword.includes(filters.query)) &&
    (!filters.date || item.keyword_date === filters.date) &&
    (!filters.categoryId || item.category_id === filters.categoryId) &&
    (!filters.status || item.status === filters.status) &&
    (!filters.favoriteOnly || item.is_favorite)
  ), [keywords, filters]);

  async function toggleFavorite(keyword: KeywordRow) {
    const is_favorite = !keyword.is_favorite;
    await supabase.from("keywords").update({ is_favorite, priority_score: calculatePriorityScore({ ...keyword, is_favorite }) }).eq("id", keyword.id);
    await load();
  }

  return (
    <AppShell>
      {!isSupabaseConfigured() ? <section className="mb-4 rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 키워드를 불러올 수 있습니다.</section> : null}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-black">키워드 목록</h1><div className="flex gap-2"><CsvExportButton rows={filtered} /><Link href="/keywords/new"><Button><Plus size={16} />추가</Button></Link></div></div>
      <div className="grid gap-4">
        <KeywordFilters filters={filters} setFilters={setFilters} />
        <KeywordTable keywords={filtered} onFavorite={toggleFavorite} />
        <div className="grid gap-3 md:hidden">{filtered.map((keyword) => <KeywordCard key={keyword.id} keyword={keyword} onFavorite={toggleFavorite} />)}</div>
      </div>
    </AppShell>
  );
}

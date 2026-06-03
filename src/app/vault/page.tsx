"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CsvExportButton } from "@/components/keywords/CsvExportButton";
import { FavoriteKeywordList } from "@/components/vault/FavoriteKeywordList";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import { calculatePriorityScore } from "@/lib/score";
import type { KeywordRow } from "@/types/database";

export default function VaultPage() {
  const [keywords, setKeywords] = useState<KeywordRow[]>([]);
  const supabase = createClient();

  async function load() {
    if (!isSupabaseConfigured()) return;
    const userId = await getRequiredUserId(supabase);
    if (!userId) return;
    const { data } = await supabase.from("keywords").select("*").eq("is_favorite", true).order("priority_score", { ascending: false });
    setKeywords(data ?? []);
  }

  useEffect(() => { load(); }, []);

  async function toggleFavorite(keyword: KeywordRow) {
    const is_favorite = !keyword.is_favorite;
    await supabase.from("keywords").update({ is_favorite, priority_score: calculatePriorityScore({ ...keyword, is_favorite }) }).eq("id", keyword.id);
    await load();
  }

  return (
    <AppShell>
      {!isSupabaseConfigured() ? <section className="mb-4 rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 보관함을 불러올 수 있습니다.</section> : null}
      <div className="mb-4 flex items-center justify-between gap-2"><h1 className="text-2xl font-black">좋은 키워드 보관함</h1><CsvExportButton rows={keywords} kind="favorites" /></div>
      <FavoriteKeywordList keywords={keywords} onFavorite={toggleFavorite} />
    </AppShell>
  );
}

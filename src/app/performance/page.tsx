"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CsvExportButton } from "@/components/keywords/CsvExportButton";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import type { MetricRow } from "@/types/database";

export default function PerformancePage() {
  const [metrics, setMetrics] = useState<MetricRow[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) return;
      const userId = await getRequiredUserId(supabase);
      if (!userId) return;
      const { data } = await supabase.from("keyword_metrics").select("*").order("checked_date", { ascending: false });
      setMetrics(data ?? []);
    }

    load();
  }, []);

  return (
    <AppShell>
      {!isSupabaseConfigured() ? <section className="mb-4 rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 성과 기록을 불러올 수 있습니다.</section> : null}
      <div className="mb-4 flex items-center justify-between gap-2"><h1 className="text-2xl font-black">성과 기록</h1><CsvExportButton rows={metrics} kind="performance" /></div>
      <div className="overflow-hidden rounded-md bg-white shadow-soft">
        <table className="w-full text-left text-sm">
          <thead className="bg-ink text-white"><tr><th className="p-3">날짜</th><th className="p-3">조회</th><th className="p-3">클릭</th><th className="p-3">순위</th><th className="p-3">메모</th></tr></thead>
          <tbody>{metrics.map((item) => <tr key={item.id} className="border-t border-line"><td className="p-3">{item.checked_date}</td><td className="p-3">{item.views}</td><td className="p-3">{item.clicks}</td><td className="p-3">{item.rank_position}</td><td className="p-3">{item.memo}</td></tr>)}</tbody>
        </table>
      </div>
    </AppShell>
  );
}

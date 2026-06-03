"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { KeywordForm } from "@/components/keywords/KeywordForm";
import { MetricForm } from "@/components/performance/MetricForm";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import type { KeywordRow } from "@/types/database";

export default function KeywordDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();
  const [keyword, setKeyword] = useState<KeywordRow | null>(null);
  const [metric, setMetric] = useState({ views: "", clicks: "", rank_position: "", memo: "" });

  async function load() {
    if (!isSupabaseConfigured()) return;
    const userId = await getRequiredUserId(supabase);
    if (!userId) return;
    const { data } = await supabase.from("keywords").select("*").eq("id", id).single();
    setKeyword(data);
  }

  useEffect(() => { load(); }, [id]);

  if (!keyword) return <AppShell><p className="font-bold">불러오는 중...</p></AppShell>;

  return (
    <AppShell>
      <h1 className="mb-4 text-2xl font-black">키워드 수정</h1>
      <div className="grid gap-4">
        <KeywordForm
          initial={keyword}
          onSave={async (value) => {
            const userId = await getRequiredUserId(supabase);
            if (!userId) return;
            await supabase.from("keywords").update(value).eq("id", id);
            await load();
          }}
          onDelete={async () => {
            const userId = await getRequiredUserId(supabase);
            if (!userId) return;
            await supabase.from("keywords").delete().eq("id", id);
            router.push("/keywords");
          }}
        />
        <MetricForm
          value={metric}
          setValue={setMetric}
          onSave={async () => {
            const userId = await getRequiredUserId(supabase);
            if (!userId) return;
            await supabase.from("keyword_metrics").insert({
              user_id: userId,
              keyword_id: id,
              views: Number(metric.views || 0),
              clicks: Number(metric.clicks || 0),
              rank_position: metric.rank_position ? Number(metric.rank_position) : null,
              memo: metric.memo
            });
            setMetric({ views: "", clicks: "", rank_position: "", memo: "" });
          }}
        />
      </div>
    </AppShell>
  );
}

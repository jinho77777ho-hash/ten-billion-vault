"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Field, Input } from "@/components/ui/Field";
import { KeywordCard } from "@/components/keywords/KeywordCard";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import { todayIso } from "@/lib/dates";
import type { Database, KeywordRow } from "@/types/database";
import type { DailyTask } from "@/types/routine";

export default function CalendarPage() {
  const [date, setDate] = useState(todayIso());
  const [keywords, setKeywords] = useState<KeywordRow[]>([]);
  const [tasks, setTasks] = useState<DailyTask[]>([]);
  const [review, setReview] = useState("");
  const supabase = createClient();
  type DailyLog = Database["public"]["Tables"]["daily_logs"]["Row"];

  async function load() {
    if (!isSupabaseConfigured()) return;
    const userId = await getRequiredUserId(supabase);
    if (!userId) return;
    const [{ data: keywordRows }, { data: taskRows }, { data: log }] = await Promise.all([
      supabase.from("keywords").select("*").eq("keyword_date", date).order("priority_score", { ascending: false }),
      supabase.from("daily_tasks").select("*").eq("task_date", date).order("sort_order"),
      supabase.from("daily_logs").select("*").eq("log_date", date).maybeSingle()
    ]);
    setKeywords(keywordRows ?? []);
    setTasks(taskRows ?? []);
    setReview((log as DailyLog | null)?.review_note ?? "");
  }

  useEffect(() => { load(); }, [date]);

  return (
    <AppShell>
      {!isSupabaseConfigured() ? <section className="mb-4 rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 날짜별 기록을 불러올 수 있습니다.</section> : null}
      <div className="mb-4 max-w-xs"><Field label="날짜"><Input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></Field></div>
      <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
        <section className="rounded-md bg-white p-4 shadow-soft"><h2 className="mb-3 text-lg font-black">완료 루틴</h2>{tasks.map((task) => <p key={task.id} className="border-b border-line py-2 text-sm font-semibold">{task.is_done ? "✓" : "·"} {task.title}</p>)}{review ? <p className="mt-4 text-sm text-slatewood">{review}</p> : null}</section>
        <section><h2 className="mb-3 text-lg font-black">저장 키워드</h2><div className="grid gap-3 md:grid-cols-2">{keywords.map((keyword) => <KeywordCard key={keyword.id} keyword={keyword} />)}</div></section>
      </div>
    </AppShell>
  );
}

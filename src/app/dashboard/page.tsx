"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { TodaySummary } from "@/components/dashboard/TodaySummary";
import { RoutineChecklist } from "@/components/dashboard/RoutineChecklist";
import { DailyReviewCard } from "@/components/dashboard/DailyReviewCard";
import { KeywordCard } from "@/components/keywords/KeywordCard";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import { todayIso } from "@/lib/dates";
import type { Database, KeywordRow } from "@/types/database";
import type { DailyTask } from "@/types/routine";

export default function DashboardPage() {
  const [userId, setUserId] = useState("");
  const [keywords, setKeywords] = useState<KeywordRow[]>([]);
  const [tasks, setTasks] = useState<DailyTask[]>([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [reviewNote, setReviewNote] = useState("");
  const supabase = createClient();
  const today = todayIso();
  type DailyLog = Database["public"]["Tables"]["daily_logs"]["Row"];

  async function load() {
    if (!isSupabaseConfigured()) return;
    const uid = await getRequiredUserId(supabase);
    if (!uid) return;
    setUserId(uid);
    const [{ data: keywordRows }, { data: taskRows }, { data: logRows }] = await Promise.all([
      supabase.from("keywords").select("*").eq("keyword_date", today).order("priority_score", { ascending: false }),
      supabase.from("daily_tasks").select("*").eq("task_date", today).order("sort_order"),
      supabase.from("daily_logs").select("*").eq("log_date", today).maybeSingle()
    ]);
    setKeywords(keywordRows ?? []);
    setTasks(taskRows ?? []);
    setReviewNote((logRows as DailyLog | null)?.review_note ?? "");
  }

  useEffect(() => { load(); }, []);

  async function addTask() {
    if (!userId || !taskTitle.trim()) return;
    await supabase.from("daily_tasks").insert({ user_id: userId, task_date: today, title: taskTitle, sort_order: tasks.length });
    setTaskTitle("");
    await load();
  }

  async function toggleTask(task: DailyTask) {
    if (!userId) return;
    await supabase.from("daily_tasks").update({ is_done: !task.is_done }).eq("id", task.id);
    await load();
  }

  async function saveReview() {
    if (!userId) return;
    await supabase.from("daily_logs").upsert({
      user_id: userId,
      log_date: today,
      keyword_count: keywords.length,
      published_count: keywords.filter((item) => item.status === "발행완료").length,
      review_note: reviewNote
    }, { onConflict: "user_id,log_date" });
  }

  return (
    <AppShell>
      <div className="grid gap-4">
        {!isSupabaseConfigured() ? <section className="rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 로그인과 저장 기능을 사용할 수 있습니다.</section> : null}
        <TodaySummary keywordCount={keywords.length} taskDone={tasks.filter((task) => task.is_done).length} taskTotal={tasks.length} publishedCount={keywords.filter((item) => item.status === "발행완료").length} />
        <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
          <RoutineChecklist tasks={tasks} title={taskTitle} setTitle={setTaskTitle} onAdd={addTask} onToggle={toggleTask} />
          <section>
            <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-black">오늘 저장한 키워드</h2><Link href="/keywords/new"><Button><Plus size={16} />추가</Button></Link></div>
            <div className="grid gap-3 md:grid-cols-2">{keywords.slice(0, 6).map((keyword) => <KeywordCard key={keyword.id} keyword={keyword} />)}</div>
          </section>
        </div>
        <DailyReviewCard note={reviewNote} setNote={setReviewNote} onSave={saveReview} />
      </div>
    </AppShell>
  );
}

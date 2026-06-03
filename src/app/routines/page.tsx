"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import { todayIso } from "@/lib/dates";
import type { RoutineTemplate } from "@/types/routine";

export default function RoutinesPage() {
  const [userId, setUserId] = useState("");
  const [templates, setTemplates] = useState<RoutineTemplate[]>([]);
  const [title, setTitle] = useState("");
  const supabase = createClient();

  async function load() {
    if (!isSupabaseConfigured()) return;
    const uid = await getRequiredUserId(supabase);
    if (!uid) return;
    setUserId(uid);
    const { data } = await supabase.from("routine_templates").select("*").order("sort_order");
    setTemplates(data ?? []);
  }

  useEffect(() => { load(); }, []);

  async function addTemplate() {
    if (!userId || !title.trim()) return;
    await supabase.from("routine_templates").insert({ user_id: userId, title, sort_order: templates.length });
    setTitle("");
    await load();
  }

  async function importToday() {
    if (!userId || templates.length === 0) return;
    await supabase.from("daily_tasks").insert(templates.filter((item) => item.is_active).map((item, index) => ({ user_id: userId, title: item.title, task_date: todayIso(), sort_order: index })));
  }

  return (
    <AppShell>
      {!isSupabaseConfigured() ? <section className="mb-4 rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 루틴을 저장할 수 있습니다.</section> : null}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-black">반복 루틴</h1><Button onClick={importToday}>오늘 체크리스트로 불러오기</Button></div>
      <section className="rounded-md bg-white p-4 shadow-soft">
        <div className="mb-4 flex gap-2"><Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="매일 할 일" /><Button onClick={addTemplate}><Plus size={16} /></Button></div>
        <div className="grid gap-2">
          {templates.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-md border border-line p-3 font-bold">
              <span>{item.title}</span>
              <Button variant="ghost" onClick={async () => { await supabase.from("routine_templates").delete().eq("id", item.id); await load(); }} aria-label="삭제"><Trash2 size={16} /></Button>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

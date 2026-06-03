"use client";

import { useMemo, useState } from "react";
import { Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { calculatePriorityScore } from "@/lib/score";
import { difficultyLevels, levels, platforms, searchIntents, statuses } from "@/types/keyword";
import type { KeywordRow } from "@/types/database";

type FormState = Pick<KeywordRow, "keyword" | "keyword_date" | "search_intent" | "platform" | "competition_level" | "profit_level" | "difficulty_level" | "status" | "is_favorite" | "published_url" | "memo" | "category_id">;

export function KeywordForm({ initial, onSave, onDelete }: { initial: FormState; onSave: (value: FormState & { priority_score: number }) => Promise<void>; onDelete?: () => Promise<void> }) {
  const [form, setForm] = useState<FormState>(initial);
  const [saving, setSaving] = useState(false);
  const score = useMemo(() => calculatePriorityScore(form), [form]);

  async function submit() {
    setSaving(true);
    await onSave({ ...form, priority_score: score });
    setSaving(false);
  }

  return (
    <section className="rounded-md bg-white p-4 shadow-soft">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="키워드"><Input value={form.keyword} onChange={(event) => setForm({ ...form, keyword: event.target.value })} required /></Field>
        <Field label="날짜"><Input type="date" value={form.keyword_date} onChange={(event) => setForm({ ...form, keyword_date: event.target.value })} /></Field>
        <Field label="검색 의도"><Select value={form.search_intent ?? ""} onChange={(event) => setForm({ ...form, search_intent: event.target.value })}>{searchIntents.map((item) => <option key={item}>{item}</option>)}</Select></Field>
        <Field label="플랫폼"><Select value={form.platform ?? ""} onChange={(event) => setForm({ ...form, platform: event.target.value })}>{platforms.map((item) => <option key={item}>{item}</option>)}</Select></Field>
        <Field label="경쟁 강도"><Select value={form.competition_level ?? ""} onChange={(event) => setForm({ ...form, competition_level: event.target.value })}>{levels.map((item) => <option key={item}>{item}</option>)}</Select></Field>
        <Field label="수익 가능성"><Select value={form.profit_level ?? ""} onChange={(event) => setForm({ ...form, profit_level: event.target.value })}>{levels.map((item) => <option key={item}>{item}</option>)}</Select></Field>
        <Field label="작성 난이도"><Select value={form.difficulty_level ?? ""} onChange={(event) => setForm({ ...form, difficulty_level: event.target.value })}>{difficultyLevels.map((item) => <option key={item}>{item}</option>)}</Select></Field>
        <Field label="상태"><Select value={form.status ?? ""} onChange={(event) => setForm({ ...form, status: event.target.value })}>{statuses.map((item) => <option key={item}>{item}</option>)}</Select></Field>
        <Field label="발행 URL"><Input value={form.published_url ?? ""} onChange={(event) => setForm({ ...form, published_url: event.target.value })} /></Field>
        <label className="flex items-end gap-2 pb-3 text-sm font-bold"><input type="checkbox" checked={Boolean(form.is_favorite)} onChange={(event) => setForm({ ...form, is_favorite: event.target.checked })} className="h-5 w-5 accent-ink" />좋은 키워드 보관함</label>
      </div>
      <div className="mt-4"><Field label={`메모 · 점수 ${score}`}><Textarea value={form.memo ?? ""} onChange={(event) => setForm({ ...form, memo: event.target.value })} /></Field></div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        {onDelete ? <Button variant="danger" onClick={onDelete}><Trash2 size={16} />삭제</Button> : null}
        <Button onClick={submit} disabled={saving || !form.keyword.trim()}><Save size={16} />저장</Button>
      </div>
    </section>
  );
}

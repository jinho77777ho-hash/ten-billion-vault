"use client";

import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";

export function MetricForm({ value, setValue, onSave }: { value: { views: string; clicks: string; rank_position: string; memo: string }; setValue: (value: { views: string; clicks: string; rank_position: string; memo: string }) => void; onSave: () => void }) {
  return (
    <section className="rounded-md bg-white p-4 shadow-soft">
      <h2 className="mb-4 text-lg font-black">성과 기록</h2>
      <div className="grid gap-3 md:grid-cols-3">
        <Field label="조회수"><Input type="number" value={value.views} onChange={(event) => setValue({ ...value, views: event.target.value })} /></Field>
        <Field label="클릭수"><Input type="number" value={value.clicks} onChange={(event) => setValue({ ...value, clicks: event.target.value })} /></Field>
        <Field label="순위"><Input type="number" value={value.rank_position} onChange={(event) => setValue({ ...value, rank_position: event.target.value })} /></Field>
      </div>
      <div className="mt-3"><Field label="메모"><Textarea value={value.memo} onChange={(event) => setValue({ ...value, memo: event.target.value })} /></Field></div>
      <div className="mt-3 flex justify-end"><Button onClick={onSave}><Save size={16} />저장</Button></div>
    </section>
  );
}

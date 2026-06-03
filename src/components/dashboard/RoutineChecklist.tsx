"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import type { DailyTask } from "@/types/routine";

export function RoutineChecklist({ tasks, title, setTitle, onAdd, onToggle }: { tasks: DailyTask[]; title: string; setTitle: (value: string) => void; onAdd: () => void; onToggle: (task: DailyTask) => void }) {
  return (
    <section className="rounded-md bg-white p-4 shadow-soft">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-black">오늘 루틴</h2>
      </div>
      <div className="grid gap-2">
        {tasks.map((task) => (
          <label key={task.id} className="flex items-center gap-3 rounded-md border border-line p-3 text-sm font-semibold">
            <input type="checkbox" checked={Boolean(task.is_done)} onChange={() => onToggle(task)} className="h-5 w-5 accent-ink" />
            <span className={task.is_done ? "text-slatewood line-through" : ""}>{task.title}</span>
          </label>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="오늘 할 일 추가" />
        <Button onClick={onAdd} aria-label="루틴 추가">
          <Plus size={16} />
        </Button>
      </div>
    </section>
  );
}

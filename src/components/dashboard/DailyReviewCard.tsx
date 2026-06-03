"use client";

import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Field";

export function DailyReviewCard({ note, setNote, onSave }: { note: string; setNote: (value: string) => void; onSave: () => void }) {
  return (
    <section className="rounded-md bg-white p-4 shadow-soft">
      <h2 className="mb-3 text-lg font-black">오늘 복기 메모</h2>
      <Textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="오늘 채굴한 키워드, 발행 아이디어, 내일 볼 것" />
      <div className="mt-3 flex justify-end">
        <Button onClick={onSave}>
          <Save size={16} />
          저장
        </Button>
      </div>
    </section>
  );
}

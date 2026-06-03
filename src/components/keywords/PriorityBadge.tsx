import { scoreLabel } from "@/lib/score";

export function PriorityBadge({ score }: { score: number | null | undefined }) {
  const value = score ?? 0;
  const tone = value >= 16 ? "bg-mint text-ink" : value >= 12 ? "bg-lemon text-ink" : value >= 8 ? "bg-white text-slatewood border border-line" : "bg-coral text-white";
  return <span className={`inline-flex rounded-md px-2 py-1 text-xs font-black ${tone}`}>{scoreLabel(value)} · {value}</span>;
}

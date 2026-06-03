import { formatKoreanDate } from "@/lib/dates";

export function TodaySummary({ keywordCount, taskDone, taskTotal, publishedCount }: { keywordCount: number; taskDone: number; taskTotal: number; publishedCount: number }) {
  const stats = [
    { label: "오늘 키워드", value: keywordCount },
    { label: "완료 루틴", value: `${taskDone}/${taskTotal}` },
    { label: "발행 후보", value: publishedCount }
  ];

  return (
    <section className="rounded-md bg-ink p-5 text-white shadow-soft">
      <p className="text-sm font-semibold text-mint">{formatKoreanDate()}</p>
      <h1 className="mt-2 text-2xl font-black sm:text-3xl">오늘 채굴할 키워드와 루틴</h1>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-md bg-white/10 p-3">
            <div className="text-xl font-black">{stat.value}</div>
            <div className="mt-1 text-xs font-semibold text-white/75">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

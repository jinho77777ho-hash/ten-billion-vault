export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function formatKoreanDate(date = todayIso()) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(new Date(`${date}T00:00:00`));
}

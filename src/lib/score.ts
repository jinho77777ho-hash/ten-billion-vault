import type { KeywordRow } from "@/types/database";

const competitionScore: Record<string, number> = { 낮음: 5, 보통: 3, 높음: 1 };
const profitScore: Record<string, number> = { 높음: 5, 보통: 3, 낮음: 1 };
const difficultyScore: Record<string, number> = { 쉬움: 5, 보통: 3, 어려움: 1 };
const intentScore: Record<string, number> = {
  구매형: 4,
  비교형: 3,
  문제해결형: 3,
  정보형: 2,
  후기형: 2,
  기타: 1
};

export function calculatePriorityScore(input: Partial<KeywordRow>) {
  return (
    (competitionScore[input.competition_level ?? ""] ?? 0) +
    (profitScore[input.profit_level ?? ""] ?? 0) +
    (difficultyScore[input.difficulty_level ?? ""] ?? 0) +
    (intentScore[input.search_intent ?? ""] ?? 0) +
    (input.is_favorite ? 2 : 0)
  );
}

export function scoreLabel(score: number | null | undefined) {
  const value = score ?? 0;
  if (value >= 16) return "바로 작성";
  if (value >= 12) return "좋은 후보";
  if (value >= 8) return "보류";
  return "폐기 가능";
}

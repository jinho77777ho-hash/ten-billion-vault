import type { KeywordRow } from "./database";

export type Keyword = KeywordRow;

export const searchIntents = ["정보형", "비교형", "구매형", "문제해결형", "후기형", "기타"] as const;
export const platforms = ["네이버", "구글", "유튜브", "커뮤니티", "기타"] as const;
export const levels = ["낮음", "보통", "높음"] as const;
export const difficultyLevels = ["쉬움", "보통", "어려움"] as const;
export const statuses = ["후보", "작성중", "발행완료", "보류", "폐기"] as const;

export type KeywordFiltersState = {
  query: string;
  date: string;
  categoryId: string;
  status: string;
  favoriteOnly: boolean;
};

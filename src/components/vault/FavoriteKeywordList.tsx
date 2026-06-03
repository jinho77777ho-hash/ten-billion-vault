"use client";

import { KeywordCard } from "@/components/keywords/KeywordCard";
import type { KeywordRow } from "@/types/database";

export function FavoriteKeywordList({ keywords, onFavorite }: { keywords: KeywordRow[]; onFavorite: (keyword: KeywordRow) => void }) {
  return <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{keywords.map((keyword) => <KeywordCard key={keyword.id} keyword={keyword} onFavorite={onFavorite} />)}</div>;
}

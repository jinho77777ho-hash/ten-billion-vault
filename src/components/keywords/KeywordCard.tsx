"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PriorityBadge } from "./PriorityBadge";
import type { KeywordRow } from "@/types/database";

export function KeywordCard({ keyword, onFavorite }: { keyword: KeywordRow; onFavorite?: (keyword: KeywordRow) => void }) {
  return (
    <article className="rounded-md border border-line bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <Link href={`/keywords/${keyword.id}`} className="text-lg font-black hover:underline">
          {keyword.keyword}
        </Link>
        <button onClick={() => onFavorite?.(keyword)} className="focus-ring rounded-md p-2" aria-label="보관함 토글">
          <Heart size={19} fill={keyword.is_favorite ? "#f08a7e" : "none"} />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <PriorityBadge score={keyword.priority_score} />
        <span className="rounded-md bg-cloud px-2 py-1 text-xs font-bold">{keyword.status ?? "후보"}</span>
        <span className="rounded-md bg-cloud px-2 py-1 text-xs font-bold">{keyword.platform ?? "플랫폼 없음"}</span>
      </div>
      {keyword.memo ? <p className="mt-3 text-sm text-slatewood">{keyword.memo}</p> : null}
    </article>
  );
}

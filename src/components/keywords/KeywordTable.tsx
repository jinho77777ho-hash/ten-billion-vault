"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PriorityBadge } from "./PriorityBadge";
import type { KeywordRow } from "@/types/database";

export function KeywordTable({ keywords, onFavorite }: { keywords: KeywordRow[]; onFavorite: (keyword: KeywordRow) => void }) {
  return (
    <div className="hidden overflow-hidden rounded-md bg-white shadow-soft md:block">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-ink text-white">
          <tr>
            <th className="p-3">키워드</th>
            <th className="p-3">점수</th>
            <th className="p-3">상태</th>
            <th className="p-3">플랫폼</th>
            <th className="p-3">날짜</th>
            <th className="p-3">보관</th>
          </tr>
        </thead>
        <tbody>
          {keywords.map((keyword) => (
            <tr key={keyword.id} className="border-t border-line">
              <td className="p-3 font-black">
                <Link href={`/keywords/${keyword.id}`} className="hover:underline">{keyword.keyword}</Link>
              </td>
              <td className="p-3"><PriorityBadge score={keyword.priority_score} /></td>
              <td className="p-3">{keyword.status}</td>
              <td className="p-3">{keyword.platform}</td>
              <td className="p-3">{keyword.keyword_date}</td>
              <td className="p-3">
                <button onClick={() => onFavorite(keyword)} aria-label="보관함 토글" className="focus-ring rounded-md p-2">
                  <Heart size={18} fill={keyword.is_favorite ? "#f08a7e" : "none"} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

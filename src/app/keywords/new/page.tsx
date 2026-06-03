"use client";

import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { KeywordForm } from "@/components/keywords/KeywordForm";
import { createClient } from "@/lib/supabase/client";
import { getRequiredUserId, isSupabaseConfigured } from "@/lib/supabase/auth";
import { todayIso } from "@/lib/dates";

export default function NewKeywordPage() {
  const router = useRouter();
  const supabase = createClient();

  return (
    <AppShell>
      {!isSupabaseConfigured() ? <section className="mb-4 rounded-md bg-white p-4 text-sm font-bold text-coral shadow-soft">Supabase 환경변수를 설정해야 저장할 수 있습니다.</section> : null}
      <h1 className="mb-4 text-2xl font-black">키워드 추가</h1>
      <KeywordForm
        initial={{ keyword: "", keyword_date: todayIso(), search_intent: "정보형", platform: "네이버", competition_level: "보통", profit_level: "보통", difficulty_level: "보통", status: "후보", is_favorite: false, published_url: "", memo: "", category_id: null }}
        onSave={async (value) => {
          const userId = await getRequiredUserId(supabase);
          if (!userId) return;
          await supabase.from("keywords").insert({ ...value, user_id: userId });
          router.push("/keywords");
        }}
      />
    </AppShell>
  );
}

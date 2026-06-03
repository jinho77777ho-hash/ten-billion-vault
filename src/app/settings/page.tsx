"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/auth";

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();

  return (
    <AppShell>
      <h1 className="mb-4 text-2xl font-black">설정</h1>
      <section className="grid gap-4 rounded-md bg-white p-4 shadow-soft">
        <div>
          <h2 className="font-black">Supabase 연결</h2>
          <p className="mt-1 text-sm font-semibold text-slatewood">환경변수는 NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY 두 개만 브라우저에 사용합니다.</p>
          <p className={`mt-3 inline-flex rounded-md px-3 py-2 text-sm font-black ${isSupabaseConfigured() ? "bg-mint text-ink" : "bg-coral text-white"}`}>
            {isSupabaseConfigured() ? "환경변수 설정됨" : "환경변수 누락"}
          </p>
        </div>
        <Button variant="secondary" onClick={async () => { await supabase.auth.signOut(); router.push("/login"); }}>
          <LogOut size={16} />
          로그아웃
        </Button>
      </section>
    </AppShell>
  );
}

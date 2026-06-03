"use client";

import { useState } from "react";
import { LogIn, Sparkles, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function signIn() {
    if (!isSupabaseConfigured()) {
      setMessage("Supabase 연결값이 아직 설정되지 않았습니다.");
      return;
    }

    setIsLoading(true);
    setMessage("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setIsLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    location.href = "/dashboard";
  }

  async function signUp() {
    if (!isSupabaseConfigured()) {
      setMessage("Supabase 연결값이 아직 설정되지 않았습니다.");
      return;
    }

    setIsLoading(true);
    setMessage("");
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({ email, password });
    setIsLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("계정이 만들어졌습니다. 이제 로그인 버튼을 눌러주세요.");
  }

  const isDisabled = !email || password.length < 6 || !isSupabaseConfigured() || isLoading;

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-4">
      <section className="w-full max-w-md rounded-md bg-cloud p-6 shadow-soft">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-ink text-white">
            <Sparkles size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-black">Ten Billion Vault</h1>
            <p className="text-sm font-bold text-slatewood">10B Vault</p>
          </div>
        </div>

        {!isSupabaseConfigured() ? (
          <p className="mb-4 rounded-md bg-white p-3 text-sm font-bold text-coral">
            Supabase 연결값이 비어 있어서 로그인할 수 없습니다.
          </p>
        ) : null}

        <div className="grid gap-4">
          <Field label="이메일">
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </Field>
          <Field label="비밀번호">
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="6자 이상"
              autoComplete="current-password"
            />
          </Field>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button onClick={signIn} disabled={isDisabled}>
            <LogIn size={16} />
            로그인
          </Button>
          <Button onClick={signUp} disabled={isDisabled} variant="secondary">
            <UserPlus size={16} />
            가입
          </Button>
        </div>

        {message ? <p className="mt-3 text-sm font-semibold text-slatewood">{message}</p> : null}
      </section>
    </main>
  );
}

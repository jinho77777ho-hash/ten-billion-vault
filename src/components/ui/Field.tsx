import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slatewood">
      {label}
      {children}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="focus-ring min-h-11 rounded-md border border-line bg-white px-3 text-ink shadow-sm" {...props} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="focus-ring min-h-11 rounded-md border border-line bg-white px-3 text-ink shadow-sm" {...props} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="focus-ring min-h-28 rounded-md border border-line bg-white p-3 text-ink shadow-sm" {...props} />;
}

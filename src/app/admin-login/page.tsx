"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Loader2, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "登录失败");
      const next = new URLSearchParams(window.location.search).get("next") || "/admin";
      router.replace(next.startsWith("/admin") ? next : "/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "登录失败，请重试");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <section className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/10">
        <div className="bg-[#1e3a5f] px-8 py-9 text-white">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <ShieldCheck className="h-7 w-7 text-orange-400" />
          </div>
          <p className="text-sm text-blue-100">URUMQI AUTO PARTS</p>
          <h1 className="mt-2 text-2xl font-bold">管理员登录</h1>
          <p className="mt-2 text-sm text-blue-100">登录后进入网站管理后台</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 px-8 py-8">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">管理员密码</span>
            <span className="relative block">
              <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
                placeholder="请输入管理员密码"
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </span>
          </label>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#e85d04] px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "正在验证…" : "安全登录"}
          </button>
          <p className="text-center text-xs text-slate-400">管理员专用入口 · 登录会话有效期 8 小时</p>
        </form>
      </section>
    </main>
  );
}

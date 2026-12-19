
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        if (data.session) {
          window.location.href = "/dashboard";
        } else {
          setMessage(
            "تم إنشاء حسابك. تحقق من بريدك الإلكتروني لتأكيد التسجيل."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        window.location.href = "/dashboard";
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "حدث خطأ، حاول مرة أخرى."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordRecovery() {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("أدخل بريدك الإلكتروني أولاً.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) throw error;

      setMessage(
        "إذا كان البريد مسجلاً لدينا، فستصلك رسالة لاستعادة كلمة المرور. تحقق من بريدك."
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "تعذر إرسال رابط الاستعادة."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <a href="/" className="block text-center text-3xl font-black text-slate-900">
          سوّقها <span className="text-lime-600">صح.</span>
        </a>

        <div className="mt-8 text-center">
          <h1 className="text-2xl font-black text-slate-900">
            {isSignup ? "أنشئ حسابك الجديد" : "حياك الله من جديد"}
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            {isSignup
              ? "ابدأ رحلتك في تسويق السيارات بطريقة أذكى."
              : "سجّل دخولك للوصول إلى مساحة عملك."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-lime-500"
              dir="ltr"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              كلمة المرور
            </label>

            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="8 أحرف على الأقل"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-lime-500"
              dir="ltr"
            />

            {!isSignup && (
              <button
                type="button"
                onClick={handlePasswordRecovery}
                disabled={loading}
                className="mt-3 text-sm font-bold text-lime-700 disabled:opacity-50"
              >
                نسيت كلمة المرور؟
              </button>
            )}
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-slate-900 py-4 font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {loading
              ? "يرجى الانتظار..."
              : isSignup
                ? "إنشاء حساب"
                : "تسجيل الدخول"}
          </button>
        </form>

        <div className="mt-7 text-center text-sm text-slate-500">
          {isSignup ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
              setMessage("");
            }}
            className="mr-2 font-bold text-lime-700"
          >
            {isSignup ? "تسجيل الدخول" : "أنشئ حسابًا"}
          </button>
        </div>

        <a
          href="/"
          className="mt-7 block text-center text-sm text-slate-400"
        >
          العودة إلى الصفحة الرئيسية
        </a>
      </div>
    </main>
  );
}

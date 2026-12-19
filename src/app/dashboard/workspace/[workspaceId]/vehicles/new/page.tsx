
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function NewVehiclePage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    make: "",
    model: "",
    model_year: "",
    trim: "",
    mileage_km: "",
    asking_price: "",
    description: "",
    condition_notes: "",
    real_owner_type: "individual",
  });

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !form.make.trim() ||
      !form.model.trim() ||
      !form.model_year ||
      !form.real_owner_type
    ) {
      setError("فضلاً أكمل الحقول المطلوبة.");
      return;
    }

    const year = Number(form.model_year);
    const mileage = form.mileage_km
      ? Number(form.mileage_km)
      : null;
    const price = form.asking_price
      ? Number(form.asking_price)
      : null;

    if (
      !Number.isInteger(year) ||
      year < 1900 ||
      year > 2100
    ) {
      setError("يرجى إدخال سنة موديل صحيحة.");
      return;
    }

    if (
      mileage !== null &&
      (!Number.isFinite(mileage) || mileage < 0)
    ) {
      setError("يرجى إدخال ممشى صحيح.");
      return;
    }

    if (
      price !== null &&
      (!Number.isFinite(price) || price < 0)
    ) {
      setError("يرجى إدخال سعر صحيح.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        router.push("/login");
        return;
      }

      const workspaceId = String(params.workspaceId);

      const { data: membership, error: membershipError } =
        await supabase
          .from("workspace_members")
          .select("workspace_id")
          .eq("workspace_id", workspaceId)
          .eq("user_id", authData.user.id)
          .maybeSingle();

      if (membershipError || !membership) {
        setError("لا تملك صلاحية الإضافة في مساحة العمل هذه.");
        return;
      }

      const { data: workspace, error: workspaceError } =
        await supabase
          .from("workspaces")
          .select("id, workspace_type")
          .eq("id", workspaceId)
          .maybeSingle();

      if (
        workspaceError ||
        !workspace ||
        workspace.workspace_type !== "dealership"
      ) {
        setError("مساحة العمل غير صالحة لإضافة سيارات المعرض.");
        return;
      }

      const { error: insertError } = await supabase
        .from("vehicles")
        .insert({
          make: form.make.trim(),
          model: form.model.trim(),
          model_year: year,
          trim: form.trim.trim() || null,
          mileage_km: mileage,
          asking_price: price,
          description: form.description.trim() || null,
          condition_notes: form.condition_notes.trim() || null,
          real_owner_type: form.real_owner_type,
          real_owner_user_id:
            form.real_owner_type === "individual"
              ? authData.user.id
              : null,
          managing_workspace_id: workspaceId,
          created_by: authData.user.id,
          vehicle_status: "draft",
        });

      if (insertError) {
        setError(insertError.message);
        return;
      }

      router.push(`/dashboard/workspace/${workspaceId}`);
      router.refresh();
    } catch {
      setError("حدث خطأ غير متوقع. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-100";

  const labelClass =
    "mb-2 block text-sm font-bold text-slate-700";

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <a href="/" className="text-2xl font-black text-slate-900">
            سوّقها <span className="text-lime-600">صح.</span>
          </a>

          <button
            type="button"
            onClick={() =>
              router.push(`/dashboard/workspace/${params.workspaceId}`)
            }
            className="text-sm font-bold text-slate-500"
          >
            العودة للوحة المعرض
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-10">
        <p className="text-sm font-bold text-lime-700">
          إدارة السيارات
        </p>

        <h1 className="mt-3 text-3xl font-black text-slate-900">
          إضافة سيارة جديدة
        </h1>

        <p className="mt-3 text-slate-500">
          أدخل بيانات السيارة الأساسية لتسجيلها في مساحة المعرض.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-8 rounded-3xl border bg-white p-6 shadow-sm md:p-8"
        >
          <div>
            <h2 className="mb-5 text-lg font-black">
              بيانات السيارة
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>الماركة *</label>
                <input
                  className={inputClass}
                  placeholder="مثال: تويوتا"
                  value={form.make}
                  onChange={(e) =>
                    updateField("make", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>الموديل *</label>
                <input
                  className={inputClass}
                  placeholder="مثال: كامري"
                  value={form.model}
                  onChange={(e) =>
                    updateField("model", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>سنة الموديل *</label>
                <input
                  type="number"
                  className={inputClass}
                  placeholder="2024"
                  value={form.model_year}
                  onChange={(e) =>
                    updateField("model_year", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>الفئة</label>
                <input
                  className={inputClass}
                  placeholder="مثال: GLE"
                  value={form.trim}
                  onChange={(e) =>
                    updateField("trim", e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>الممشى (كم)</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  placeholder="مثال: 50000"
                  value={form.mileage_km}
                  onChange={(e) =>
                    updateField("mileage_km", e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>السعر (ريال)</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  placeholder="مثال: 95000"
                  value={form.asking_price}
                  onChange={(e) =>
                    updateField("asking_price", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-black">
              معلومات إضافية
            </h2>

            <div className="space-y-5">
              <div>
                <label className={labelClass}>وصف السيارة</label>
                <textarea
                  className={inputClass}
                  rows={4}
                  placeholder="اكتب تفاصيل ومواصفات السيارة..."
                  value={form.description}
                  onChange={(e) =>
                    updateField("description", e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>حالة السيارة وملاحظاتها</label>
                <textarea
                  className={inputClass}
                  rows={3}
                  placeholder="مثال: البودي وكالة، المحركات على الشرط..."
                  value={form.condition_notes}
                  onChange={(e) =>
                    updateField("condition_notes", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-black">
              ملكية السيارة
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  updateField("real_owner_type", "individual")
                }
                className={`rounded-xl border p-4 text-right font-bold ${
                  form.real_owner_type === "individual"
                    ? "border-lime-500 bg-lime-50 text-slate-900"
                    : "border-slate-200"
                }`}
              >
                سيارة فرد
                <span className="mt-1 block text-xs font-normal text-slate-500">
                  السيارة مملوكة لشخص ويقوم المعرض بتسويقها.
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  updateField("real_owner_type", "dealership")
                }
                className={`rounded-xl border p-4 text-right font-bold ${
                  form.real_owner_type === "dealership"
                    ? "border-lime-500 bg-lime-50 text-slate-900"
                    : "border-slate-200"
                }`}
              >
                سيارة المعرض
                <span className="mt-1 block text-xs font-normal text-slate-500">
                  السيارة مملوكة للمعرض نفسه.
                </span>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-slate-900 py-4 font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {loading ? "جاري حفظ السيارة..." : "حفظ السيارة"}
          </button>

          <p className="text-center text-xs text-slate-400">
            سيتم حفظ السيارة كمسودة، ولن يتم نشر إعلانها تلقائيًا.
          </p>
        </form>
      </section>
    </main>
  );
}

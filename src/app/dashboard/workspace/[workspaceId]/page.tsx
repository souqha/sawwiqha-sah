
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

type Workspace = {
  id: string;
  name: string;
  workspace_type: string;
};

export default function DealershipDashboard() {
  const params = useParams<{ workspaceId: string }>();
  const router = useRouter();

  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadWorkspace() {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        router.replace("/login");
        return;
      }

      setEmail(authData.user.email || "");

      const { data: membership, error: membershipError } =
        await supabase
          .from("workspace_members")
          .select("workspace_id, member_role")
          .eq("workspace_id", params.workspaceId)
          .eq("user_id", authData.user.id)
          .maybeSingle();

      if (membershipError || !membership) {
        setError("لا تملك صلاحية الوصول إلى مساحة العمل هذه.");
        setLoading(false);
        return;
      }

      const { data: space, error: spaceError } =
        await supabase
          .from("workspaces")
          .select("id, name, workspace_type")
          .eq("id", membership.workspace_id)
          .maybeSingle();

      if (spaceError || !space) {
        setError("تعذر تحميل بيانات مساحة العمل.");
        setLoading(false);
        return;
      }

      if (space.workspace_type !== "dealership") {
        setError("هذه المساحة ليست مساحة معرض.");
        setLoading(false);
        return;
      }

      setWorkspace(space);
      setLoading(false);
    }

    loadWorkspace();
  }, [params.workspaceId, router]);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
  }

  function goToAddVehicle() {
    router.push(
      `/dashboard/workspace/${params.workspaceId}/vehicles/new`
    );
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="font-bold text-slate-600">
          جاري تحميل لوحة المعرض...
        </p>
      </main>
    );
  }

  if (error || !workspace) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-black text-red-700">
            تعذر فتح مساحة العمل
          </h1>
          <p className="mt-4 text-slate-600">
            {error || "حدث خطأ غير متوقع."}
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="mt-6 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white"
          >
            العودة إلى مساحات العمل
          </button>
        </div>
      </main>
    );
  }

  const sections = [
    {
      icon: "🚘",
      title: "سيارات المعرض",
      description: "إضافة السيارات وإدارة بياناتها وصورها.",
    },
    {
      icon: "📢",
      title: "الإعلانات",
      description: "متابعة الإعلانات وحالاتها ومراجعتها.",
    },
    {
      icon: "🤝",
      title: "المسوقون",
      description: "إدارة التعاون مع المسوقين وصلاحياتهم.",
    },
    {
      icon: "✨",
      title: "الذكاء الاصطناعي",
      description: "إعداد النصوص الإعلانية والتصاميم.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="/" className="text-2xl font-black text-slate-900">
            سوّقها <span className="text-lime-600">صح.</span>
          </a>

          <button
            onClick={logout}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600"
          >
            تسجيل الخروج
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-3xl bg-slate-900 p-7 text-white md:p-10">
          <p className="font-bold text-lime-400">
            لوحة تحكم المعرض
          </p>

          <h1 className="mt-4 text-3xl font-black md:text-4xl">
            أهلًا بك في {workspace.name}
          </h1>

          <p className="mt-4 text-sm text-slate-300" dir="ltr">
            {email}
          </p>

          <p className="mt-5 max-w-xl leading-8 text-slate-300">
            أدِر سيارات معرضك، ونظّم إعلاناتك، وتعاون مع المسوقين
            من مساحة عمل واحدة.
          </p>

          <button
            onClick={goToAddVehicle}
            className="mt-7 rounded-xl bg-lime-400 px-7 py-4 font-black text-slate-900 transition hover:bg-lime-300"
          >
            + إضافة سيارة جديدة
          </button>
        </div>

        <section className="mt-10">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-slate-900">
              نظرة عامة
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              ستظهر إحصائيات المعرض هنا بعد ربط بيانات السيارات والإعلانات.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["🚘", "إجمالي السيارات"],
              ["📢", "الإعلانات النشطة"],
              ["🤝", "المسوقون المتعاونون"],
              ["⏳", "الإعلانات قيد المراجعة"],
            ].map(([icon, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="text-3xl">{icon}</span>
                <p className="mt-5 text-sm font-bold text-slate-600">
                  {label}
                </p>
                <p className="mt-2 text-2xl font-black text-slate-300">
                  —
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-slate-900">
            إدارة المعرض
          </h2>

          <p className="mb-6 mt-2 text-sm text-slate-500">
            اختر القسم الذي تريد العمل عليه.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="text-4xl">{section.icon}</span>

                <h3 className="mt-5 text-xl font-black text-slate-900">
                  {section.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {section.description}
                </p>

                {section.title === "سيارات المعرض" ? (
                  <button
                    onClick={goToAddVehicle}
                    className="mt-6 w-full rounded-xl bg-slate-900 py-3 font-bold text-white transition hover:bg-slate-800"
                  >
                    + إضافة سيارة
                  </button>
                ) : (
                  <p className="mt-5 text-xs font-bold text-lime-700">
                    القسم قيد التجهيز
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-16 border-t bg-white px-5 py-7 text-center text-sm text-slate-400">
        سوّقها صح © 2026 — سيارتك تستاهل تسويق صح
      </footer>
    </main>
  );
}

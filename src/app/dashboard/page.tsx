
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

type Workspace = {
  id: string;
  name: string;
  workspace_type: string;
  member_role: string;
};

export default function DashboardPage() {
  const [email, setEmail] = useState("");
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        window.location.href = "/login";
        return;
      }

      setEmail(authData.user.email || "");

      const { data: memberships, error: membershipError } =
        await supabase
          .from("workspace_members")
          .select("workspace_id, member_role")
          .eq("user_id", authData.user.id);

      if (membershipError) {
        setError(membershipError.message);
        setLoading(false);
        return;
      }

      if (!memberships || memberships.length === 0) {
        setWorkspaces([]);
        setLoading(false);
        return;
      }

      const ids = memberships.map((item) => item.workspace_id);

      const { data: spaces, error: spacesError } =
        await supabase
          .from("workspaces")
          .select("id, name, workspace_type")
          .in("id", ids);

      if (spacesError) {
        setError(spacesError.message);
        setLoading(false);
        return;
      }

      const results = (spaces || []).map((space) => ({
        ...space,
        member_role:
          memberships.find(
            (item) => item.workspace_id === space.id
          )?.member_role || "member",
      }));

      setWorkspaces(results);
      setLoading(false);
    }

    loadDashboard();
  }, []);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="font-bold text-slate-600">
          جاري تحميل مساحة عملك...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-5">
        <a href="/" className="text-2xl font-black text-slate-900">
          سوّقها <span className="text-lime-600">صح.</span>
        </a>

        <button
          onClick={logout}
          className="rounded-xl border px-4 py-2 text-sm font-bold text-slate-600"
        >
          تسجيل الخروج
        </button>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-bold text-lime-700">
          مساحة عملك
        </p>

        <h1 className="mt-3 text-3xl font-black text-slate-900">
          أهلًا بك في سوّقها صح
        </h1>

        <p className="mt-3 text-slate-500" dir="ltr">
          {email}
        </p>

        <h2 className="mb-6 mt-12 text-xl font-black">
          اختر مساحة العمل
        </h2>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {workspaces.length === 0 && !error ? (
          <p className="rounded-2xl bg-white p-6 text-slate-600">
            لا توجد مساحات عمل مرتبطة بحسابك حاليًا.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {workspaces.map((workspace) => (
              <div
                key={workspace.id}
                className="rounded-3xl border bg-white p-8 shadow-sm"
              >
                <div className="text-3xl">
                  {workspace.workspace_type === "dealership"
                    ? "🏢"
                    : "📱"}
                </div>

                <h3 className="mt-5 text-2xl font-black">
                  {workspace.name}
                </h3>

                <p className="mt-3 text-slate-500">
                  {workspace.workspace_type === "dealership"
                    ? "مساحة إدارة المعرض والسيارات."
                    : "مساحة إدارة التسويق والإعلانات."}
                </p>

                <p className="mt-4 text-sm text-slate-400">
                  صلاحيتك: {workspace.member_role}
                </p>

                <button
                  onClick={() => {
                    if (workspace.workspace_type === "dealership") {
                      window.location.href = `/dashboard/workspace/${workspace.id}`;
                    } else {
                      alert("لوحة المسوق قيد التجهيز.");
                    }
                  }}
                  className="mt-7 w-full rounded-xl bg-slate-900 py-4 font-bold text-white hover:bg-slate-800"
                >
                  دخول مساحة العمل
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

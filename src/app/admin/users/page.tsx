"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  company: string | null;
  role: string;
  plan: string;
  subscription_status: string;
  created_at: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setUsers(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const updateUserRole = async (userId: string, role: string) => {
    const { error } = await supabase
      .from("users")
      .update({
        role,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (error) {
      setError(error.message);
      return;
    }

    await loadUsers();
  };

  const updateUserPlan = async (userId: string, plan: string) => {
    const { error } = await supabase
      .from("users")
      .update({
        plan,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (error) {
      setError(error.message);
      return;
    }

    await loadUsers();
  };

  const deleteUser = async (userId: string) => {
    const { error } = await supabase
      .from("users")
      .delete()
      .eq("id", userId);

    if (error) {
      setError(error.message);
      return;
    }

    await loadUsers();
  };

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Admin users"
          description="Review active accounts and manage roles."
        />

        {error && (
          <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm text-slate-300">
            <thead className="bg-slate-950/80 text-slate-500">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/10 bg-slate-900/80">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-6 text-slate-400">
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-6 text-slate-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 text-white">
                      {user.full_name || user.email}
                    </td>

                    <td className="px-6 py-4">{user.email}</td>

                    <td className="px-6 py-4">{user.company || "-"}</td>

                    <td className="px-6 py-4">
                      <select
                        value={user.role || "user"}
                        onChange={(e) => updateUserRole(user.id, e.target.value)}
                        className="rounded-md border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                      </select>
                    </td>

                    <td className="px-6 py-4">
                      <select
                        value={user.plan || "free"}
                        onChange={(e) => updateUserPlan(user.id, e.target.value)}
                        className="rounded-md border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white"
                      >
                        <option value="free">Free</option>
                        <option value="professional">Professional</option>
                        <option value="business">Business</option>
                        <option value="enterprise">Enterprise</option>
                      </select>
                    </td>

                    <td className="px-6 py-4">
                      {user.subscription_status || "inactive"}
                    </td>

                    <td className="px-6 py-4">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
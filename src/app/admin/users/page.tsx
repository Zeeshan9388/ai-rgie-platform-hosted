import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdminService } from "@/services/api/admin.service";

export default async function AdminUsersPage() {
  const users = await AdminService.listUsers();

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Admin users" description="Review active accounts and manage roles." />
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm text-slate-300">
            <thead className="bg-slate-950/80 text-slate-500">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Plan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-slate-900/80">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 text-white">{user.fullName}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{user.role}</td>
                  <td className="px-6 py-4">{user.plan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}

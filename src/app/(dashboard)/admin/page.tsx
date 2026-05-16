import { UsersTable } from "@/components/admin/users-table";
import { LogoutButton } from "@/components/admin/logout-button";
import { getSessionUser, toSafeUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

export default async function AdminDashboardPage() {
  const currentUser = await getSessionUser();

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  const stats = {
    total: users.length,
    admins: users.filter((user) => user.role === "ADMIN").length,
    users: users.filter((user) => user.role === "USER").length,
  };

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Bem-vindo, {currentUser?.name ?? currentUser?.email}
          </p>
        </div>
        <div className="max-w-sm">
          <LogoutButton className="w-full rounded-lg bg-white px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:bg-zinc-950 dark:text-red-400 dark:hover:bg-red-950/30" />
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total de usuários", value: stats.total },
          { label: "Administradores", value: stats.admins },
          { label: "Usuários comuns", value: stats.users },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <p className="text-sm text-zinc-500">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
          </article>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium">Usuários</h2>
        <UsersTable users={users.map(toSafeUser)} />
      </section>
    </div>
  );
}

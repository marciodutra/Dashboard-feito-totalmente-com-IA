import type { SafeUser } from "@/types/auth";

type UsersTableProps = {
  users: SafeUser[];
};

export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="min-w-full divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
        <thead className="bg-zinc-50 dark:bg-zinc-900/50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">Nome</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">E-mail</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">Perfil</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">Criado em</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-4 py-3">{user.name ?? "—"}</td>
              <td className="px-4 py-3">{user.email}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium dark:bg-zinc-800">
                  {user.role}
                </span>
              </td>
              <td className="px-4 py-3 text-zinc-500">
                {new Intl.DateTimeFormat("pt-BR").format(new Date(user.createdAt))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

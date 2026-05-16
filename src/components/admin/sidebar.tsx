import Link from "next/link";
import { LogoutButton } from "@/components/admin/logout-button";
import type { SafeUser } from "@/types/auth";

type AdminSidebarProps = {
  user: SafeUser;
};

const links = [{ href: "/admin", label: "Dashboard" }];

export function AdminSidebar({ user }: AdminSidebarProps) {
  return (
    <aside className="flex w-64 flex-col border-r border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Painel Admin
        </p>
        <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {user.name ?? user.email}
        </p>
        <p className="text-xs text-zinc-500">{user.role}</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-200/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <LogoutButton />
    </aside>
  );
}

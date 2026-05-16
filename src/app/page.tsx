import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { LogoutButton } from "@/components/admin/logout-button";

export default async function HomePage() {
  const user = await getSessionUser();

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-lg font-semibold">Meu App</span>
          <nav className="flex items-center gap-4 text-sm">
            {user ? (
              <>
                <span className="text-zinc-500">{user.email}</span>
                {user.role === "ADMIN" ? (
                  <Link
                    href="/admin"
                    className="font-medium text-zinc-900 dark:text-zinc-100"
                  >
                    Painel Admin
                  </Link>
                ) : null}
                <LogoutButton className="w-auto rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-red-400 dark:hover:bg-red-950/30" />
              </>
            ) : (
              <>
                <Link href="/login" className="text-zinc-600 hover:text-zinc-900">
                  Entrar
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-zinc-900 px-3 py-1.5 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                  Cadastrar
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-1 flex-col justify-center px-6 py-16">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Base fullstack com Next.js, JWT e PostgreSQL
        </h1>
        <p className="mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          API REST, autenticação segura com cookies httpOnly e painel administrativo
          pronto para evoluir.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {user?.role === "ADMIN" ? (
            <Link
              href="/admin"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              Acessar admin
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              Fazer login
            </Link>
          )}
          {!user ? (
            <Link
              href="/register"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-700"
            >
              Cadastrar
            </Link>
          ) : null}
        </div>
        {user && user.role !== "ADMIN" ? (
          <p className="mt-4 text-sm text-zinc-500">
            Você está logado, mas a área administrativa é acessível apenas para administradores.
          </p>
        ) : null}
      </main>
    </div>
  );
}

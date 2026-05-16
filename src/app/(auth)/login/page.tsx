import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

type LoginPageProps = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Entrar
      </h1>
      <p className="mb-6 text-sm text-zinc-500">
        Acesse o painel administrativo com sua conta.
      </p>
      <AuthForm mode="login" callbackUrl={params.callbackUrl ?? "/admin"} />
      <p className="mt-6 text-center text-sm text-zinc-500">
        Não tem conta?{" "}
        <Link href="/register" className="font-medium text-zinc-900 dark:text-zinc-100">
          Cadastre-se
        </Link>
      </p>
    </>
  );
}

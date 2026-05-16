import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Criar conta
      </h1>
      <p className="mb-6 text-sm text-zinc-500">
        Registre-se para acessar a aplicação.
      </p>
      <AuthForm mode="register" />
      <p className="mt-6 text-center text-sm text-zinc-500">
        Já tem conta?{" "}
        <Link href="/login" className="font-medium text-zinc-900 dark:text-zinc-100">
          Entrar
        </Link>
      </p>
    </>
  );
}

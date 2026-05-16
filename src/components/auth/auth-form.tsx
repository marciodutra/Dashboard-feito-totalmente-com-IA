"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AuthMode = "login" | "register";

type AuthFormProps = {
  mode: AuthMode;
  callbackUrl?: string;
};

export function AuthForm({ mode, callbackUrl = "/admin" }: AuthFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      ...(mode === "register" && { name: String(formData.get("name") || "") }),
    };

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error?.message ?? "Não foi possível autenticar");
        return;
      }

      const destination =
        data.data.user.role === "ADMIN" ? callbackUrl : "/";
      router.push(destination);
      router.refresh();
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-4">
      {mode === "register" ? (
        <Input label="Nome" name="name" type="text" autoComplete="name" />
      ) : null}
      <Input
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <Input
        label="Senha"
        name="password"
        type="password"
        autoComplete={mode === "login" ? "current-password" : "new-password"}
        required
      />
      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}
      <Button type="submit" isLoading={isLoading} className="w-full">
        {mode === "login" ? "Entrar" : "Criar conta"}
      </Button>
    </form>
  );
}

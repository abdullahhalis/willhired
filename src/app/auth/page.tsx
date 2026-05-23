import SignInButton from "@/components/auth/sign-in-button";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function AuthPage() {
  const session = await getServerSession(authOptions);

  if (session) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div
        className="
          w-full max-w-md 
          rounded-3xl border border-border
          bg-card p-8 shadow-xl
          "
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold">WillHired</h1>

          <p className="mt-4 text-muted-foreground">
            Sign in with your account
          </p>
        </div>

        <SignInButton />
      </div>
    </main>
  );
}

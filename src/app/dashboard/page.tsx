import SignOutButton from "@/components/dashboard/sign-out-button";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function DashBoardPage() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/auth");

  return (
    <div className="flex min-h-screen items-center justify-center flex-col gap-4">
    <h1>Hello {session.user?.name}</h1>
      <SignOutButton />
    </div>
  );
}

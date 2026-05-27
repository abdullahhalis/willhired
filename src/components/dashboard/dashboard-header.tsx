import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import Image from "next/image";
import DashboardHeaderLayout from "../layout/dashboard-header-layout";

export default async function DashboardHeader() {
  const session = await getServerSession(authOptions);
  return (
    <DashboardHeaderLayout>
      <div>
        <h1 className="text-lg font-semibold">
          Welcome back, {session?.user?.name}!
        </h1>

        <p className="text-sm text-muted-foreground">
          Ready for your next interview practice?
        </p>
      </div>

      <div className="relative size-10">
        <Image
          fill
          src={session?.user?.image ?? ""}
          alt={session?.user?.name ?? "avatar"}
          className="rounded-full object-cover"
        />
      </div>
    </DashboardHeaderLayout>
  );
}

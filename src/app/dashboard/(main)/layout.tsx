import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import DashboardFooter from "@/components/layout/dashboard-footer";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/auth");
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        {children}
        <DashboardFooter />
      </SidebarInset>
    </SidebarProvider>
  );
}

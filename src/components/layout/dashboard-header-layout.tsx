import { ReactNode } from "react";
import { SidebarTrigger } from "../ui/sidebar";

export default function DashboardHeaderLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border p-6">
      <SidebarTrigger className="md:hidden" />
      {children}
    </header>
  );
}

"use client";

import {
  LayoutDashboard,
  MessageSquarePlus,
  MessagesSquare,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import SignOutButton from "./sign-out-button";

const items = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Interviews",
    url: "/dashboard/history",
    icon: MessagesSquare,
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-border">
        <Link href="/dashboard">
          <h2 className="text-lg font-bold p-2">WillHired</h2>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4 flex flex-col justify-between">
        <SidebarMenu>
          {items.map((item) => {
            const isActive =
              item.url === "/dashboard"
                ? pathname === item.url
                : pathname.startsWith(item.url);

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  className="hover:bg-primary/10 data-[active=true]:bg-primary/15"
                >
                  <Link href={item.url}>
                    <item.icon className="size-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
        <SidebarFooter>
          <Button
            asChild
            variant="default"
            size="lg"
            className="font-semibold rounded-md transition hover:text-foreground"
          >
            <Link
              href="/dashboard/practice"
              className="inline-flex items-center px-2 gap-2"
            >
              <MessageSquarePlus className="size-4" />
              Start Practice
            </Link>
          </Button>
          <SignOutButton />
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
}

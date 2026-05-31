"use client";

import { Button } from "@/components/ui/button";
import { Clock3, LogOut } from "lucide-react";

export default function SessionHeader({
  role,
  focus,
  time,
}: {
  role: string;
  focus: string;
  time: string;
}) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div>
          <h1 className="text-sm md:text-xl font-semibold">{role}</h1>

          <p className="text-xs text-muted-foreground">{focus}</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium bg-primary/10 text-primary">
            <Clock3 className="size-4" />
            {time}
          </div>

          <Button variant="destructive" size="sm">
            <LogOut className="size-4" />
            Exit
          </Button>
        </div>
      </div>
    </header>
  );
}

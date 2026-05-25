import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function DashboardCTA() {
  return (
    <div className=" h-fit rounded-3xl border border-border bg-primary p-8 text-primary-foreground">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold">Ready for your next interview?</h2>

        <p className="mt-3 text-primary-foreground/80">
          Practice with AI-generated mock interviews and receive instant
          personalized feedback.
        </p>

        <Button asChild variant="secondary" size="lg" className="mt-6">
          <Link
            href="/dashboard/practice"
            className="inline-flex items-center gap-2"
          >
            Start Practice
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

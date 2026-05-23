import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-8 py-16 text-center shadow-2xl">
          <div className="absolute inset-0 bg-primary/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start practicing smarter today.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Improve your interview confidence with realistic AI-powered mock
              interviews and personalized feedback.
            </p>

            <Button asChild size="lg" className="mt-8 gap-2">
              <Link href="/auth">
                Get Started
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

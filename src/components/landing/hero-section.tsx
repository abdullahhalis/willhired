import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, SendHorizonal, Sparkles } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-border bg-muted px-4 py-2 text-sm text-muted-foreground">
            <Sparkles className="mr-2 size-4" />
            AI-powered interview preparation
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Ace your next interview with AI.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Practice realistic mock interviews, receive personalized feedback,
              and track your improvement — all in one platform.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row">
            <Button asChild size="lg" className="gap-2 hover:text-foreground">
              <Link href="/auth">
                Start practicing
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button variant="outline" size="lg">
              View demo
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl" />

          <div className="relative grid gap-4 rounded-3xl border border-border bg-card p-4 shadow-2xl lg:grid-cols-[1.4fr_.6fr]">
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Mock Interview Session
                  </p>

                  <h3 className="mt-1 text-base font-semibold">
                    Backend Engineer Interview
                  </h3>
                </div>

                <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary flex flex-row items-center gap-2">
                  <Clock size={12} />
                  01:15
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    AI
                  </div>

                  <div className="rounded-2xl bg-muted p-4 text-xs leading-relaxed">
                    Explain the difference between goroutines and operating
                    system threads.
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <div className="max-w-[85%] rounded-2xl bg-primary p-4 text-xs leading-relaxed text-primary-foreground">
                    Goroutines are lightweight threads managed by the Go
                    runtime, while OS threads are managed directly by the
                    operating system.
                  </div>

                  <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold">
                    You
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
                  <p className="text-xs text-muted-foreground">
                    Type your answer here...
                  </p>

                  <div className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <SendHorizonal className="size-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background p-5">
              <p className="text-sm text-muted-foreground mb-4">
                AI Evaluation
              </p>

              <div className="space-y-5">
                <div className="rounded-2xl bg-primary/10 p-4">
                  <p className="text-sm text-muted-foreground">Overall Score</p>

                  <div className="mt-2 flex items-end gap-2">
                    <span className="text-2xl font-bold">87</span>
                    <span className="text-muted-foreground">/100</span>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold">Feedback</h4>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Practice explaining concurrency concepts with practical use
                    cases and system-level comparisons.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

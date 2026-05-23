import { BarChart3, Brain, History, Sparkles } from "lucide-react";

const features = [
  {
    title: "AI Mock Interviews",
    description:
      "Practice realistic interview sessions tailored to your target role.",
    icon: Brain,
  },
  {
    title: "Personalized Feedback",
    description:
      "Receive detailed feedback and improvement suggestions instantly.",
    icon: Sparkles,
  },
  {
    title: "Track Your Progress",
    description: "Monitor scores and interview performance over time.",
    icon: BarChart3,
  },
  {
    title: "Session History",
    description: "Review previous interview sessions and feedback anytime.",
    icon: History,
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium text-primary">FEATURES</p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to prepare smarter
          </h2>

          <p className="mt-4 text-muted-foreground">
            Designed to help software engineers practice interviews more
            effectively.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="rounded-3xl border border-border bg-card p-8 transition hover:border-primary/40"
              >
                <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="size-7 text-primary" />
                </div>

                <h3 className="text-xl font-semibold">{feature.title}</h3>

                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

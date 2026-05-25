import { ReactNode } from "react";

type StatsCardProps = {
  title: string;
  value: string | number;
  description: string;
  icon: ReactNode;
};

export default function StatsCard({
  title,
  value,
  description,
  icon,
}: StatsCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold">
            {value}
          </h3>
        </div>

        <div className="rounded-2xl bg-primary/10 p-3 text-primary">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
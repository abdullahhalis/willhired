import DashboardCTA from "@/components/dashboard/dashboard-cta";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import RecentInterviews from "@/components/dashboard/recent-interviews";
import StatsCard from "@/components/dashboard/stats-card";
import DashboardFooter from "@/components/layout/dashboard-footer";
import { stats } from "@/data/dashboard";
import { recentInterviews } from "@/data/interviews";

export default async function DashBoardPage() {  
  return (
    <>
      <DashboardHeader />
      <main className="p-6">
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              description={stat.description}
              icon={<stat.icon className="size-5" />}
            />
          ))}
        </div>
        <div className="mt-8 grid md:grid-cols-[1.4fr_.6fr] gap-8">
          <RecentInterviews interviews={recentInterviews} />
          <DashboardCTA />
        </div>
      </main>
      <DashboardFooter />
    </>
  );
}

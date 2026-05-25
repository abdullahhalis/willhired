type Interview = {
  id: number;
  role: string;
  score: number;
  date: string;
};

type RecentInterviewsProps = {
  interviews: Interview[];
};

export default function RecentInterviews({
  interviews,
}: RecentInterviewsProps) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Recent Interviews</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Your latest mock interview sessions.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {interviews.map((interview) => (
          <div
            key={interview.id}
            className="flex items-center justify-between rounded-2xl border border-border px-4 py-4"
          >
            <div>
              <h3 className="font-medium">{interview.role}</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {interview.date}
              </p>
            </div>

            <div className="text-right">
              <p className="text-2xl font-bold">{interview.score}</p>

              <p className="text-sm text-muted-foreground">Score</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

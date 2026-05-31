import AnswerInput from "@/components/interview/answer-input";
import QuestionCard from "@/components/interview/question-card";
import SessionHeader from "@/components/interview/session-header";

interface PracticeSessionPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PracticeSessionPage({
  params,
}: PracticeSessionPageProps) {
  const { id } = await params;
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <SessionHeader
        role="Backend Engineer Interview"
        focus="Technical Interview"
        time="12:41"
      />

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-10">
        <div className="space-y-8">
          <QuestionCard
            currentQuestion={3}
            totalQuestions={10}
            question="Explain the difference between goroutines and operating system threads."
          />

          <AnswerInput />
        </div>
      </section>
    </main>
  );
}

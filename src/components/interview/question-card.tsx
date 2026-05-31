import { Card, CardContent } from "@/components/ui/card";

interface QuestionCardProps {
  currentQuestion: number;
  totalQuestions: number;
  question: string;
}

export default function QuestionCard({
  currentQuestion,
  totalQuestions,
  question,
}: QuestionCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardContent className="space-y-6 p-8">
        <p className="text-sm font-medium text-primary">
          Question {currentQuestion} of {totalQuestions}
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-semibold leading-relaxed">{question}</h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Answer naturally as if you&apos;re speaking during a real interview.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

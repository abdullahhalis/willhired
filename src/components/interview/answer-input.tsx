"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";

export default function AnswerInput() {
  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Type your answer here..."
        className="min-h-40 resize-none rounded-2xl"
      />

      <div className="flex justify-end">
        <Button size="lg" className="gap-2">
          Submit Answer
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

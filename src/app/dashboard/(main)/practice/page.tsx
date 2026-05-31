import { Card, CardContent } from "@/components/ui/card";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

import DashboardHeaderLayout from "@/components/layout/dashboard-header-layout";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const experienceLevels = [
  {
    label: "Junior",
    value: "junior",
  },
  {
    label: "Mid-level",
    value: "mid-level",
  },
  {
    label: "Senior",
    value: "senior",
  },
];

const interviewFocuses = [
  {
    label: "Technical Interview",
    value: "technical",
  },
  {
    label: "HR Interview",
    value: "hr",
  },
  {
    label: "Mixed Interview",
    value: "mixed",
  },
];

const numOfQuestions = ["5", "10", "15"];

export default function PracticePage() {
  return (
    <>
      <DashboardHeaderLayout>
        <div>
          <h1 className="text-lg font-semibold">Practice Interview</h1>
          <p className="text-sm text-muted-foreground">
            Configure your interview session before starting
          </p>
        </div>
      </DashboardHeaderLayout>
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6 py-10">
        <Card className="w-full max-w-xl rounded-3xl">
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>What role are you preparing for?</Label>
              <p className="text-sm text-muted-foreground">
                Include technologies, responsibilities, or interview topics.
              </p>
              <Textarea
                className="min-h-32 resize-none"
                placeholder="e.g. Backend Engineer focused on Golang, PostgreSQL, REST APIs, and Docker."
              />
            </div>

            <div className="space-y-2">
              <Label>Experience Level</Label>

              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>

                <SelectContent>
                  {experienceLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Interview Focus</Label>

              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>

                <SelectContent>
                  {interviewFocuses.map((focus) => (
                    <SelectItem key={focus.value} value={focus.value}>
                      {focus.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Number of Questions</Label>

              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>

                <SelectContent>
                  {numOfQuestions.map((value, index) => (
                    <SelectItem key={index} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button asChild size="lg" className="w-full gap-2">
              <Link href="/dashboard/practice/session/demo-session">
                Start Interview
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </>
  );
}

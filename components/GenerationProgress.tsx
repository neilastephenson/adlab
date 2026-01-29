"use client";

import { Progress } from "./ui/progress";
import { Loader2, CheckCircle, Circle } from "lucide-react";

interface GenerationProgressProps {
  current: number;
  total: number;
  message: string;
  status: string;
}

export function GenerationProgress({
  current,
  total,
  message,
  status,
}: GenerationProgressProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  const steps = [
    { id: "researching", label: "Research", description: "Analyzing brand & product" },
    { id: "generating-images", label: "Images", description: "Creating visuals" },
    { id: "generating-copy", label: "Copy", description: "Writing ad text" },
  ];

  const getStepStatus = (stepId: string) => {
    const stepOrder = ["researching", "generating-images", "generating-copy"];
    const currentIndex = stepOrder.indexOf(status);
    const stepIndex = stepOrder.indexOf(stepId);

    if (stepIndex < currentIndex) return "complete";
    if (stepIndex === currentIndex) return "active";
    return "pending";
  };

  return (
    <div className="bg-card border rounded-lg p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">Generating Your Ads</h3>
          <span className="text-sm text-muted-foreground">{percentage}%</span>
        </div>
        <Progress value={percentage} className="h-2" />
        <p className="text-sm text-muted-foreground mt-2">{message}</p>
      </div>

      <div className="flex justify-between">
        {steps.map((step, index) => {
          const stepStatus = getStepStatus(step.id);
          return (
            <div key={step.id} className="flex flex-col items-center text-center flex-1">
              <div className="relative">
                {stepStatus === "complete" ? (
                  <CheckCircle className="h-8 w-8 text-green-500" />
                ) : stepStatus === "active" ? (
                  <Loader2 className="h-8 w-8 text-primary animate-spin" />
                ) : (
                  <Circle className="h-8 w-8 text-muted-foreground/30" />
                )}
              </div>
              <span className={`text-sm font-medium mt-2 ${
                stepStatus === "active" ? "text-primary" : 
                stepStatus === "complete" ? "text-foreground" : 
                "text-muted-foreground"
              }`}>
                {step.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {step.description}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

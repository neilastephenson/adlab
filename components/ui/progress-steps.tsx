"use client";

import { cn } from "@/lib/utils";
import { Check, Loader2 } from "lucide-react";

export interface Step {
  id: string;
  label: string;
  description?: string;
}

interface ProgressStepsProps {
  steps: Step[];
  currentStep: string;
  completedSteps: string[];
  error?: string;
}

export function ProgressSteps({
  steps,
  currentStep,
  completedSteps,
  error,
}: ProgressStepsProps) {
  const getStepStatus = (stepId: string) => {
    if (completedSteps.includes(stepId)) return "completed";
    if (stepId === currentStep) return error ? "error" : "current";
    return "pending";
  };

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const status = getStepStatus(step.id);
        const isLast = index === steps.length - 1;

        return (
          <div key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                  status === "completed" &&
                    "border-primary bg-primary text-primary-foreground",
                  status === "current" &&
                    "border-primary bg-primary/10 text-primary",
                  status === "error" &&
                    "border-destructive bg-destructive/10 text-destructive",
                  status === "pending" && "border-muted-foreground/30 text-muted-foreground"
                )}
              >
                {status === "completed" ? (
                  <Check className="h-4 w-4" />
                ) : status === "current" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 flex-1 my-1 min-h-[20px]",
                    status === "completed" ? "bg-primary" : "bg-muted-foreground/30"
                  )}
                />
              )}
            </div>
            <div className="flex-1 pb-4">
              <p
                className={cn(
                  "font-medium",
                  status === "completed" && "text-primary",
                  status === "current" && "text-foreground",
                  status === "error" && "text-destructive",
                  status === "pending" && "text-muted-foreground"
                )}
              >
                {step.label}
              </p>
              {step.description && (
                <p className="text-sm text-muted-foreground mt-0.5">
                  {step.description}
                </p>
              )}
              {status === "error" && error && (
                <p className="text-sm text-destructive mt-1">{error}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

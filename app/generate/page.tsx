"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdGallery } from "@/components/AdGallery";
import { ResearchSummary } from "@/components/ResearchSummary";
import { GenerationProgress } from "@/components/GenerationProgress";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useGeneration, GenerationInput } from "@/lib/hooks/useGeneration";
import Link from "next/link";
import { ArrowLeft, Plus, AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function GeneratePage() {
  const router = useRouter();
  const { state, progress, generate, reset } = useGeneration();
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Only run once on mount
    if (hasStarted) return;

    // Get generation data from sessionStorage
    const storedData = sessionStorage.getItem("adlab_generation");
    if (!storedData) {
      // No data, redirect to home
      router.push("/");
      return;
    }

    try {
      const data: GenerationInput = JSON.parse(storedData);
      setHasStarted(true);
      // Clear storage so refresh doesn't re-trigger
      sessionStorage.removeItem("adlab_generation");
      // Start generation
      generate(data);
    } catch (error) {
      console.error("Failed to parse generation data:", error);
      router.push("/");
    }
  }, [hasStarted, router, generate]);

  const handleRetry = () => {
    router.push("/");
  };

  const isGenerating = ["researching", "generating-images", "generating-copy"].includes(state.status);

  return (
    <ErrorBoundary>
      <main className="min-h-screen bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ArrowLeft className="h-5 w-5" />
                  <span className="sr-only">Back to home</span>
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  {isGenerating ? "Generating Creatives..." : "Generated Creatives"}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isGenerating
                    ? "AI is creating your Facebook ad variations"
                    : "Your AI-generated Facebook ad variations"}
                </p>
              </div>
            </div>
            {state.status === "complete" && (
              <Link href="/">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Generation
                </Button>
              </Link>
            )}
          </div>

          {/* Progress indicator */}
          {isGenerating && (
            <div className="mb-8">
              <GenerationProgress
                current={progress.current}
                total={progress.total}
                message={progress.message}
                status={state.status}
              />
            </div>
          )}

          {/* Error state */}
          {state.status === "error" && (
            <Alert variant="destructive" className="mb-8">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Generation Failed</AlertTitle>
              <AlertDescription className="mt-2">
                {state.error || "An unexpected error occurred during generation."}
                <div className="mt-4">
                  <Button variant="outline" onClick={handleRetry}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Try Again
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Results */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ErrorBoundary>
                <AdGallery
                  variations={state.variations}
                  isLoading={isGenerating && state.variations.length === 0}
                  loadingCount={progress.total > 1 ? Math.floor((progress.total - 1) / 2) : 3}
                />
              </ErrorBoundary>
            </div>
            <div>
              <ErrorBoundary>
                <ResearchSummary
                  research={state.research}
                  isLoading={state.status === "researching"}
                />
              </ErrorBoundary>
            </div>
          </div>
        </div>
      </main>
    </ErrorBoundary>
  );
}

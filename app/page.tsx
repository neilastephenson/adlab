import { InputForm } from "@/components/InputForm";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            AdLab
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your brand and product into professional Facebook ad
            creatives in minutes. Powered by AI research and generation.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-card p-8 rounded-xl shadow-sm border">
            <ErrorBoundary>
              <InputForm />
            </ErrorBoundary>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by AI. Generate compelling ad creatives with just a few clicks.
          </p>
        </div>
      </div>
    </main>
  );
}

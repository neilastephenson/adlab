"use client";

import { useState } from "react";
import { ResearchData } from "@/lib/types";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";

interface ResearchSummaryProps {
  research?: ResearchData;
  isLoading?: boolean;
}

export function ResearchSummary({ research, isLoading }: ResearchSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-16" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (!research) {
    return (
      <div className="bg-card rounded-lg border shadow-sm p-4">
        <h2 className="font-semibold mb-2">Research Summary</h2>
        <p className="text-sm text-muted-foreground">
          Research data will appear here once generation starts.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Research Summary</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "Collapse" : "Expand"}
        </Button>
      </div>

      {isExpanded && (
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-medium mb-2">Product</h3>
            <div className="space-y-1 text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Name:</span>{" "}
                {research.product.name}
              </p>
              {research.product.price && (
                <p>
                  <span className="font-medium text-foreground">Price:</span>{" "}
                  {research.product.price}
                </p>
              )}
              <div>
                <span className="font-medium text-foreground">Features:</span>
                <ul className="list-disc list-inside ml-2">
                  {research.product.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-medium text-foreground">Benefits:</span>
                <ul className="list-disc list-inside ml-2">
                  {research.product.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Brand</h3>
            <div className="space-y-1 text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">
                  Personality:
                </span>{" "}
                {research.brand.personality}
              </p>
              <p>
                <span className="font-medium text-foreground">Audience:</span>{" "}
                {research.brand.targetAudience}
              </p>
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">Colors:</span>
                {research.brand.colors.map((color, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded border"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Ad Angles</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              {research.angles.map((angle, i) => (
                <li key={i}>{angle}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {!isExpanded && (
        <p className="text-sm text-muted-foreground">
          Click expand to view research details including product info, brand
          analysis, and marketing angles.
        </p>
      )}
    </div>
  );
}

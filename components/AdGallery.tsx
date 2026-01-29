"use client";

import { AdVariation } from "@/lib/types";
import { AdPreview } from "./AdPreview";
import { AdPreviewSkeleton } from "./AdPreviewSkeleton";
import { EmptyState } from "./EmptyState";
import { ImageOff } from "lucide-react";
import { useRouter } from "next/navigation";

interface AdGalleryProps {
  variations?: AdVariation[];
  isLoading?: boolean;
  loadingCount?: number;
}

export function AdGallery({
  variations = [],
  isLoading = false,
  loadingCount = 3
}: AdGalleryProps) {
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: loadingCount }).map((_, index) => (
          <AdPreviewSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (variations.length === 0) {
    return (
      <EmptyState
        icon={ImageOff}
        title="No ad variations yet"
        description="Your generated ad creatives will appear here."
        action={{
          label: "Create New Ads",
          onClick: () => router.push("/"),
        }}
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {variations.map((variation, index) => (
        <AdPreview key={variation.id} variation={variation} index={index} />
      ))}
    </div>
  );
}

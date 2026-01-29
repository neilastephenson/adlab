"use client";

import { AdVariation } from "@/lib/types";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { Download, Copy, CheckCircle } from "lucide-react";

interface AdPreviewProps {
  variation: AdVariation;
  index: number;
}

export function AdPreview({ variation, index }: AdPreviewProps) {
  const handleDownload = async () => {
    if (!variation.imageUrl) {
      toast.error("No image available to download");
      return;
    }

    try {
      const response = await fetch(variation.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ad-creative-${index + 1}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Image downloaded successfully");
    } catch {
      toast.error("Failed to download image", {
        description: "Please try again or right-click the image to save.",
      });
    }
  };

  const handleCopyText = async () => {
    const text = `${variation.copy.headline}\n\n${variation.copy.primaryText}\n\n${variation.copy.description}`;

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard", {
        description: "Ad copy has been copied to your clipboard.",
        icon: <CheckCircle className="h-4 w-4" />,
      });
    } catch {
      toast.error("Failed to copy text", {
        description: "Please select and copy the text manually.",
      });
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
      <div className="aspect-square bg-muted relative">
        {variation.imageUrl ? (
          <img
            src={variation.imageUrl}
            alt={`Ad variation ${index + 1}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            Image placeholder
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg">{variation.copy.headline}</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {variation.copy.primaryText}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            {variation.copy.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
            {variation.copy.cta}
          </span>
          <span className="text-xs text-muted-foreground">
            Angle: {variation.angle}
          </span>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleDownload} className="flex-1">
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyText} className="flex-1">
            <Copy className="h-4 w-4 mr-1" />
            Copy Text
          </Button>
        </div>
      </div>
    </div>
  );
}

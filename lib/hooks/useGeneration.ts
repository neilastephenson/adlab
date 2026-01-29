"use client";

import { useState, useCallback } from "react";
import { ResearchData, AdVariation, GenerationState } from "@/lib/types";

export interface GenerationInput {
  brandName: string;
  productUrl: string;
  productImageBase64: string;
  variations: number;
}

export function useGeneration() {
  const [state, setState] = useState<GenerationState>({
    status: "idle",
    variations: [],
  });

  const [progress, setProgress] = useState({
    current: 0,
    total: 0,
    message: "",
  });

  const generate = useCallback(async (input: GenerationInput) => {
    const { brandName, productUrl, productImageBase64, variations } = input;
    const totalSteps = 1 + variations * 2; // research + (image + copy) per variation
    let currentStep = 0;

    const updateProgress = (message: string) => {
      currentStep++;
      setProgress({
        current: currentStep,
        total: totalSteps,
        message,
      });
    };

    try {
      // Step 1: Research
      setState({ status: "researching", variations: [] });
      updateProgress("Researching brand and product...");

      const researchResponse = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brandName, productUrl }),
      });

      if (!researchResponse.ok) {
        const error = await researchResponse.json();
        throw new Error(error.error || "Research failed");
      }

      const researchResult = await researchResponse.json();
      if (!researchResult.success || !researchResult.data) {
        throw new Error(researchResult.error || "Research returned no data");
      }

      const research: ResearchData = researchResult.data;
      setState((prev) => ({ ...prev, research }));

      // Step 2: Generate variations
      setState((prev) => ({ ...prev, status: "generating-images" }));
      const generatedVariations: AdVariation[] = [];

      // Use the angles from research, cycling if needed
      const anglesToUse = [];
      for (let i = 0; i < variations; i++) {
        anglesToUse.push(research.angles[i % research.angles.length]);
      }

      for (let i = 0; i < variations; i++) {
        const angle = anglesToUse[i];

        // Generate image
        updateProgress(`Generating image ${i + 1} of ${variations}...`);
        
        let imageUrl = "";
        try {
          const imageResponse = await fetch("/api/generate-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              productName: research.product.name,
              angle,
              brandColors: research.brand.colors,
              brandPersonality: research.brand.personality,
            }),
          });

          if (imageResponse.ok) {
            const imageResult = await imageResponse.json();
            if (imageResult.success && imageResult.imageUrl) {
              imageUrl = imageResult.imageUrl;
            }
          }
        } catch (error) {
          console.error(`Image generation failed for variation ${i + 1}:`, error);
          // Continue without image
        }

        // Generate copy
        setState((prev) => ({ ...prev, status: "generating-copy" }));
        updateProgress(`Generating copy ${i + 1} of ${variations}...`);

        const copyResponse = await fetch("/api/generate-copy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            researchData: research,
            angle,
            variationIndex: i,
            totalVariations: variations,
          }),
        });

        if (!copyResponse.ok) {
          const error = await copyResponse.json();
          throw new Error(error.error || `Copy generation failed for variation ${i + 1}`);
        }

        const copyResult = await copyResponse.json();
        if (!copyResult.success || !copyResult.copy) {
          throw new Error("Copy generation returned no data");
        }

        const variation: AdVariation = {
          id: `var-${i + 1}`,
          imageUrl,
          angle,
          copy: copyResult.copy,
        };

        generatedVariations.push(variation);
        setState((prev) => ({
          ...prev,
          variations: [...prev.variations, variation],
        }));
      }

      setState((prev) => ({
        ...prev,
        status: "complete",
        variations: generatedVariations,
      }));

      setProgress({
        current: totalSteps,
        total: totalSteps,
        message: "Complete!",
      });
    } catch (error) {
      console.error("Generation error:", error);
      setState((prev) => ({
        ...prev,
        status: "error",
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      }));
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: "idle", variations: [] });
    setProgress({ current: 0, total: 0, message: "" });
  }, []);

  return {
    state,
    progress,
    generate,
    reset,
  };
}

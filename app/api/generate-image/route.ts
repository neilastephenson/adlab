import { NextRequest, NextResponse } from "next/server";
import { generateImage } from "@/lib/nanoBanana";
import { analyzeWithSystem } from "@/lib/claude";
import { buildImageGenerationPrompt, IMAGE_PROMPT_SYSTEM, buildDirectImagePrompt } from "@/lib/prompts/imagePrompt";
import { ImageGenerationResponse } from "@/lib/types";

export const maxDuration = 120; // Allow up to 2 minutes for image generation

export async function POST(request: NextRequest): Promise<NextResponse<ImageGenerationResponse>> {
  try {
    const body = await request.json();
    const { productName, angle, brandColors, brandPersonality, useClaudePrompt } = body;

    if (!productName || !angle) {
      return NextResponse.json(
        { success: false, error: "Product name and angle are required" },
        { status: 400 }
      );
    }

    console.log(`[ImageGen] Starting generation for: ${productName} - ${angle.slice(0, 50)}...`);

    // Step 1: Build or generate the image prompt
    let imagePrompt: string;

    if (useClaudePrompt !== false) {
      // Use Claude to generate a detailed prompt
      try {
        console.log("[ImageGen] Generating prompt with Claude...");
        const promptRequest = buildImageGenerationPrompt({
          productName,
          brandColors: brandColors || [],
          angle,
          brandPersonality: brandPersonality || "professional",
        });

        imagePrompt = await analyzeWithSystem(promptRequest, IMAGE_PROMPT_SYSTEM);
        console.log(`[ImageGen] Claude prompt: ${imagePrompt.slice(0, 100)}...`);
      } catch (error) {
        console.error("[ImageGen] Claude prompt generation failed, using direct prompt:", error);
        imagePrompt = buildDirectImagePrompt({
          productName,
          brandColors: brandColors || [],
          angle,
          brandPersonality: brandPersonality || "professional",
        });
      }
    } else {
      // Use direct prompt builder
      imagePrompt = buildDirectImagePrompt({
        productName,
        brandColors: brandColors || [],
        angle,
        brandPersonality: brandPersonality || "professional",
      });
    }

    // Step 2: Generate the image
    console.log("[ImageGen] Generating image...");
    let result;
    let retries = 0;
    const maxRetries = 2;

    while (retries <= maxRetries) {
      try {
        result = await generateImage({
          prompt: imagePrompt,
          aspectRatio: "1:1",
        });
        break;
      } catch (error) {
        retries++;
        console.error(`[ImageGen] Generation attempt ${retries} failed:`, error);
        if (retries > maxRetries) {
          throw error;
        }
        // Wait before retry
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }

    if (!result?.imageUrl) {
      return NextResponse.json(
        { success: false, error: "Failed to generate image" },
        { status: 500 }
      );
    }

    console.log("[ImageGen] Success - image generated");
    return NextResponse.json({
      success: true,
      imageUrl: result.imageUrl,
    });
  } catch (error) {
    console.error("[ImageGen] Unexpected error:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate image" },
      { status: 500 }
    );
  }
}

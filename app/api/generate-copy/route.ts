import { NextRequest, NextResponse } from "next/server";
import { analyzeWithSystem, extractJson } from "@/lib/claude";
import { buildAdCopyPrompt, AD_COPY_SYSTEM_PROMPT } from "@/lib/prompts/adCopy";
import { AdCopy, CopyGenerationResponse, ResearchData } from "@/lib/types";

export const maxDuration = 30;

export async function POST(request: NextRequest): Promise<NextResponse<CopyGenerationResponse>> {
  try {
    const body = await request.json();
    const { researchData, angle, variationIndex, totalVariations } = body;

    if (!researchData || !angle) {
      return NextResponse.json(
        { success: false, error: "Research data and angle are required" },
        { status: 400 }
      );
    }

    const research = researchData as ResearchData;

    console.log(`[CopyGen] Generating copy for variation ${variationIndex + 1}: ${angle.slice(0, 50)}...`);

    // Build the prompt
    const copyPrompt = buildAdCopyPrompt({
      productName: research.product.name,
      price: research.product.price,
      benefits: research.product.benefits,
      targetAudience: research.brand.targetAudience,
      angle,
      brandPersonality: research.brand.personality,
      variationIndex: variationIndex || 0,
      totalVariations: totalVariations || 3,
    });

    // Generate copy with Claude
    let adCopy: AdCopy;
    try {
      const copyResult = await analyzeWithSystem(copyPrompt, AD_COPY_SYSTEM_PROMPT);
      adCopy = extractJson<AdCopy>(copyResult);
      console.log(`[CopyGen] Generated headline: ${adCopy.headline}`);
    } catch (error) {
      console.error("[CopyGen] Generation failed:", error);
      return NextResponse.json(
        { success: false, error: `Failed to generate copy: ${error instanceof Error ? error.message : "Unknown error"}` },
        { status: 500 }
      );
    }

    // Validate and truncate if needed
    adCopy.headline = (adCopy.headline || "").slice(0, 40);
    adCopy.primaryText = (adCopy.primaryText || "").slice(0, 125);
    adCopy.description = (adCopy.description || "").slice(0, 30);
    
    // Validate CTA
    const validCtas = ["Shop Now", "Learn More", "Sign Up", "Get Offer"] as const;
    if (!validCtas.includes(adCopy.cta as typeof validCtas[number])) {
      adCopy.cta = "Shop Now";
    }

    console.log("[CopyGen] Success");
    return NextResponse.json({
      success: true,
      copy: adCopy,
    });
  } catch (error) {
    console.error("[CopyGen] Unexpected error:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate copy" },
      { status: 500 }
    );
  }
}

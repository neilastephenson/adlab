import { NextRequest, NextResponse } from "next/server";
import { scrapeUrl, scrapeBranding } from "@/lib/firecrawl";
import { analyzeWithSystem, extractJson } from "@/lib/claude";
import { buildResearchPrompt, RESEARCH_SYSTEM_PROMPT } from "@/lib/prompts/research";
import { ResearchData, ResearchResponse } from "@/lib/types";

export const maxDuration = 60; // Allow up to 60 seconds for this endpoint

export async function POST(request: NextRequest): Promise<NextResponse<ResearchResponse>> {
  try {
    const body = await request.json();
    const { brandName, productUrl } = body;

    if (!brandName || !productUrl) {
      return NextResponse.json(
        { success: false, error: "Brand name and product URL are required" },
        { status: 400 }
      );
    }

    console.log(`[Research] Starting research for ${brandName} - ${productUrl}`);

    // Step 1: Scrape product page
    console.log("[Research] Scraping product page...");
    let productContent: string;
    try {
      const productResult = await scrapeUrl(productUrl);
      productContent = productResult.markdown;
      console.log(`[Research] Product page scraped: ${productContent.length} chars`);
    } catch (error) {
      console.error("[Research] Product scrape failed:", error);
      return NextResponse.json(
        { success: false, error: `Failed to scrape product page: ${error instanceof Error ? error.message : "Unknown error"}` },
        { status: 500 }
      );
    }

    // Step 2: Scrape brand homepage
    console.log("[Research] Scraping brand homepage...");
    let brandContent: string;
    try {
      const brandResult = await scrapeBranding(productUrl);
      brandContent = brandResult.markdown;
      console.log(`[Research] Brand page scraped: ${brandContent.length} chars`);
    } catch (error) {
      console.error("[Research] Brand scrape failed (continuing with product only):", error);
      // Continue without brand info - we can still generate ads
      brandContent = `Brand name: ${brandName}. (Brand website could not be scraped)`;
    }

    // Step 3: Analyze with Claude
    console.log("[Research] Analyzing with Claude...");
    const researchPrompt = buildResearchPrompt(
      productContent.slice(0, 15000), // Limit content size
      brandContent.slice(0, 10000)
    );

    let researchData: ResearchData;
    try {
      const analysisResult = await analyzeWithSystem(
        researchPrompt,
        RESEARCH_SYSTEM_PROMPT
      );
      researchData = extractJson<ResearchData>(analysisResult);
      console.log("[Research] Analysis complete:", researchData.product.name);
    } catch (error) {
      console.error("[Research] Analysis failed:", error);
      return NextResponse.json(
        { success: false, error: `Failed to analyze content: ${error instanceof Error ? error.message : "Unknown error"}` },
        { status: 500 }
      );
    }

    // Validate the response has required fields
    if (!researchData.product || !researchData.brand || !researchData.angles) {
      return NextResponse.json(
        { success: false, error: "Incomplete research data returned" },
        { status: 500 }
      );
    }

    // Ensure we have at least 3 angles
    if (researchData.angles.length < 3) {
      researchData.angles = [
        ...researchData.angles,
        "Highlight the key benefit that sets this product apart",
        "Focus on the problem this product solves",
        "Emphasize the transformation customers experience",
      ].slice(0, 5);
    }

    console.log("[Research] Success - returning research data");
    return NextResponse.json({
      success: true,
      data: researchData,
    });
  } catch (error) {
    console.error("[Research] Unexpected error:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to process research request" },
      { status: 500 }
    );
  }
}

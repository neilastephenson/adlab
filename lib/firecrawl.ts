// Firecrawl client for web scraping

const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY;
const FIRECRAWL_BASE_URL = "https://api.firecrawl.dev/v1";

export interface ScrapeResult {
  markdown: string;
  metadata?: {
    title?: string;
    description?: string;
    ogImage?: string;
    [key: string]: unknown;
  };
}

export interface FirecrawlResponse {
  success: boolean;
  data?: {
    markdown?: string;
    content?: string;
    metadata?: Record<string, unknown>;
    llm_extraction?: Record<string, unknown>;
  };
  error?: string;
}

export async function scrapeUrl(url: string): Promise<ScrapeResult> {
  if (!FIRECRAWL_API_KEY) {
    throw new Error("FIRECRAWL_API_KEY is not configured");
  }

  const response = await fetch(`${FIRECRAWL_BASE_URL}/scrape`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${FIRECRAWL_API_KEY}`,
    },
    body: JSON.stringify({
      url,
      formats: ["markdown"],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Firecrawl error (${response.status}): ${errorText}`);
  }

  const result: FirecrawlResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error(result.error || "Failed to scrape URL");
  }

  return {
    markdown: result.data.markdown || result.data.content || "",
    metadata: result.data.metadata,
  };
}

export async function scrapeBranding(url: string): Promise<ScrapeResult> {
  if (!FIRECRAWL_API_KEY) {
    throw new Error("FIRECRAWL_API_KEY is not configured");
  }

  // Extract the base domain for branding
  const urlObj = new URL(url);
  const brandUrl = `${urlObj.protocol}//${urlObj.host}`;

  const response = await fetch(`${FIRECRAWL_BASE_URL}/scrape`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${FIRECRAWL_API_KEY}`,
    },
    body: JSON.stringify({
      url: brandUrl,
      formats: ["markdown"],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Firecrawl branding error (${response.status}): ${errorText}`);
  }

  const result: FirecrawlResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error(result.error || "Failed to scrape brand website");
  }

  return {
    markdown: result.data.markdown || result.data.content || "",
    metadata: result.data.metadata,
  };
}

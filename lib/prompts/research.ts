// Research analysis prompts

export const RESEARCH_SYSTEM_PROMPT = `You are an expert marketing researcher and Facebook advertising specialist. Your job is to analyze product and brand information to create strategic insights for ad creation.

You always respond with valid JSON only - no explanations, no markdown, just the JSON object.`;

export const COMBINED_ANALYSIS_PROMPT = `Analyze the following product page and brand website content to extract key information for Facebook ad creation.

## PRODUCT PAGE CONTENT:
{productContent}

## BRAND WEBSITE CONTENT:
{brandContent}

## YOUR TASK:
Extract and analyze this information, then respond with ONLY this JSON structure (no other text):

{
  "product": {
    "name": "The product name",
    "price": "The price if visible, or null",
    "features": ["Up to 5 key features - what it has/does"],
    "benefits": ["Up to 5 key benefits - what the customer gains"]
  },
  "brand": {
    "colors": ["Primary brand colors as hex codes, e.g. #FF5733. Infer from brand personality if not visible."],
    "personality": "Brief description of brand voice/tone (e.g., 'Professional and trustworthy', 'Fun and playful')",
    "targetAudience": "Who this brand/product is for"
  },
  "angles": [
    "Angle 1: A unique selling proposition focusing on [specific benefit/emotion]",
    "Angle 2: A different approach focusing on [different benefit/emotion]", 
    "Angle 3: Another unique angle",
    "Angle 4: Problem/solution angle",
    "Angle 5: Social proof or authority angle"
  ]
}

The angles should be diverse approaches for ad creative - each one could be a different ad. Think about:
- Pain points the product solves
- Emotional benefits (confidence, peace of mind, joy)
- Practical benefits (saves time, saves money)
- Social proof angles (what others think)
- Urgency or scarcity angles
- Transformation angles (before/after)`;

export function buildResearchPrompt(
  productContent: string,
  brandContent: string
): string {
  return COMBINED_ANALYSIS_PROMPT.replace("{productContent}", productContent).replace(
    "{brandContent}",
    brandContent
  );
}

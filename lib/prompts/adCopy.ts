// Ad copy generation prompts

export const AD_COPY_SYSTEM_PROMPT = `You are an elite Facebook ad copywriter who has written copy for major brands generating millions in revenue. 

You understand consumer psychology, direct response principles, and what makes people click.

You always respond with valid JSON only - no explanations, no markdown, just the JSON object.`;

export const AD_COPY_PROMPT_TEMPLATE = `Create Facebook ad copy for this product and angle:

PRODUCT: {productName}
PRICE: {price}
KEY BENEFITS: {benefits}
TARGET AUDIENCE: {targetAudience}
AD ANGLE: {angle}
BRAND VOICE: {brandPersonality}
VARIATION NUMBER: {variationIndex} of {totalVariations}

Requirements:
- Headline: Max 40 characters. Attention-grabbing, benefit-focused.
- Primary Text: Max 125 visible chars. Hook them instantly, then deliver the promise.
- Description: Max 30 characters. Support the headline.
- CTA: Pick the best from: "Shop Now", "Learn More", "Sign Up", "Get Offer"

Your copy must:
- Lead with benefits, not features
- Create curiosity or urgency (without being spammy)
- Sound like a human, not a robot
- Match the brand's personality
- Be different from typical boring ads

Respond with ONLY this JSON (no other text):
{
  "headline": "Your headline here",
  "primaryText": "Your primary text here",
  "description": "Supporting text",
  "cta": "Shop Now"
}`;

export function buildAdCopyPrompt(params: {
  productName: string;
  price: string | null;
  benefits: string[];
  targetAudience: string;
  angle: string;
  brandPersonality: string;
  variationIndex: number;
  totalVariations: number;
}): string {
  return AD_COPY_PROMPT_TEMPLATE
    .replace("{productName}", params.productName)
    .replace("{price}", params.price || "Not specified")
    .replace("{benefits}", params.benefits.join(", "))
    .replace("{targetAudience}", params.targetAudience)
    .replace("{angle}", params.angle)
    .replace("{brandPersonality}", params.brandPersonality || "professional and trustworthy")
    .replace("{variationIndex}", String(params.variationIndex + 1))
    .replace("{totalVariations}", String(params.totalVariations));
}

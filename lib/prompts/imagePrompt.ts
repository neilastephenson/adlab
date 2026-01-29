// Image prompt generation for Facebook ads

export const IMAGE_PROMPT_SYSTEM = `You are an expert at creating prompts for AI image generation that produce high-converting Facebook ad visuals.

You create detailed, specific prompts that result in professional, eye-catching ad images.

Respond with ONLY the image generation prompt - no explanations or other text.`;

export const IMAGE_PROMPT_TEMPLATE = `Create an AI image generation prompt for a Facebook ad with these details:

PRODUCT: {productName}
BRAND COLORS: {brandColors}
AD ANGLE: {angle}
BRAND PERSONALITY: {brandPersonality}

Requirements:
- The image should be a professional product/lifestyle photograph style
- Feature the product concept prominently (don't describe text)
- Incorporate brand colors subtly in backgrounds, lighting, or accents
- Evoke the emotion/benefit from the ad angle
- Clean, modern, high-end aesthetic
- NO text overlays - the copy will be added separately
- Suitable for Facebook/Instagram feed (square or 4:5 format)
- Well-lit, high resolution, professional photography style

Generate a detailed prompt for an AI image generator (like DALL-E or Midjourney).`;

export function buildImageGenerationPrompt(params: {
  productName: string;
  brandColors: string[];
  angle: string;
  brandPersonality: string;
}): string {
  return IMAGE_PROMPT_TEMPLATE
    .replace("{productName}", params.productName)
    .replace("{brandColors}", params.brandColors.length > 0 ? params.brandColors.join(", ") : "professional, neutral tones")
    .replace("{angle}", params.angle)
    .replace("{brandPersonality}", params.brandPersonality || "professional and trustworthy");
}

// Simplified direct prompt builder for when we don't want to call Claude
export function buildDirectImagePrompt(params: {
  productName: string;
  brandColors: string[];
  angle: string;
  brandPersonality: string;
}): string {
  const colorDesc = params.brandColors.length > 0 
    ? `with ${params.brandColors.join(" and ")} color accents` 
    : "";
  
  return `Professional Facebook ad photography for ${params.productName}. ${params.angle}. Clean, modern, high-end aesthetic ${colorDesc}. ${params.brandPersonality} brand style. Well-lit studio or lifestyle setting. No text overlays. High resolution, commercial quality photograph.`;
}

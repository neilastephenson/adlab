// Image generation using fal.ai FLUX (primary) or placeholder

const FAL_KEY = process.env.FAL_KEY;

export interface ImageGenerationParams {
  prompt: string;
  referenceImageBase64?: string;
  aspectRatio?: "1:1" | "4:5" | "16:9";
}

export interface ImageGenerationResult {
  imageUrl: string;
  imageBase64?: string;
}

// Generate with fal.ai FLUX - using direct/sync endpoint
async function generateWithFal(
  params: ImageGenerationParams
): Promise<ImageGenerationResult> {
  if (!FAL_KEY) {
    throw new Error("FAL_KEY is not configured");
  }

  // Determine dimensions based on aspect ratio
  let width = 1024;
  let height = 1024;
  if (params.aspectRatio === "4:5") {
    width = 1024;
    height = 1280;
  } else if (params.aspectRatio === "16:9") {
    width = 1280;
    height = 720;
  }

  console.log("[fal.ai] Submitting image generation request...");
  
  // Use the synchronous fal.run endpoint for faster response
  const response = await fetch("https://fal.run/fal-ai/flux/schnell", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Key ${FAL_KEY}`,
    },
    body: JSON.stringify({
      prompt: params.prompt,
      image_size: { width, height },
      num_inference_steps: 4,
      num_images: 1,
      enable_safety_checker: true,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("[fal.ai] Error response:", errorText);
    throw new Error(`fal.ai error (${response.status}): ${errorText}`);
  }

  const result = await response.json();
  console.log("[fal.ai] Response received:", Object.keys(result));

  if (result.images?.[0]?.url) {
    console.log("[fal.ai] Image URL:", result.images[0].url);
    return { imageUrl: result.images[0].url };
  }

  throw new Error("No image in fal.ai response");
}

// Placeholder image generator for when APIs fail
function generatePlaceholder(prompt: string): ImageGenerationResult {
  // Return a placeholder image URL (using a generic placeholder service)
  const encodedPrompt = encodeURIComponent(prompt.slice(0, 50));
  return {
    imageUrl: `https://placehold.co/1024x1024/1a1a2e/eee?text=${encodedPrompt}`,
  };
}

// Main export - try fal.ai, fall back to placeholder
export async function generateImage(
  params: ImageGenerationParams
): Promise<ImageGenerationResult> {
  // Try fal.ai
  if (FAL_KEY) {
    try {
      console.log("[ImageGen] Generating with fal.ai FLUX...");
      return await generateWithFal(params);
    } catch (error) {
      console.error("[ImageGen] fal.ai failed:", error);
    }
  }

  // Fall back to placeholder
  console.log("[ImageGen] Using placeholder image");
  return generatePlaceholder(params.prompt);
}

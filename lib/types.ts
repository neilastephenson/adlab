// Input types
export interface AdGenerationInput {
  brandName: string;
  productUrl: string;
  productImage: string; // base64 or URL
  variations: number;
}

// Research types
export interface ProductInfo {
  name: string;
  price: string;
  features: string[];
  benefits: string[];
}

export interface BrandInfo {
  colors: string[];
  personality: string;
  targetAudience: string;
}

export interface ResearchData {
  product: ProductInfo;
  brand: BrandInfo;
  angles: string[];
}

// Copy types
export interface AdCopy {
  headline: string; // max 40 chars recommended
  primaryText: string; // max 125 chars visible
  description: string; // max 30 chars recommended
  cta: "Shop Now" | "Learn More" | "Sign Up" | "Get Offer";
}

// Ad variation types
export interface AdVariation {
  id: string;
  imageUrl: string;
  angle: string;
  copy: AdCopy;
}

// API response types
export interface ResearchResponse {
  success: boolean;
  data?: ResearchData;
  error?: string;
}

export interface ImageGenerationResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

export interface CopyGenerationResponse {
  success: boolean;
  copy?: AdCopy;
  error?: string;
}

// Generation state
export interface GenerationState {
  status: "idle" | "researching" | "generating-images" | "generating-copy" | "complete" | "error";
  research?: ResearchData;
  variations: AdVariation[];
  error?: string;
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "./ImageUpload";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Sparkles } from "lucide-react";

export function InputForm() {
  const router = useRouter();
  const [brandName, setBrandName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [variations, setVariations] = useState(3);
  const [isLoading, setIsLoading] = useState(false);

  const isValid =
    brandName.length >= 2 &&
    productUrl.length > 0 &&
    productImage !== null;

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || !productImage) return;

    setIsLoading(true);

    try {
      // Convert image to base64
      const imageBase64 = await fileToBase64(productImage);

      // Store generation params in sessionStorage
      const generationData = {
        brandName,
        productUrl,
        productImageBase64: imageBase64,
        variations,
      };

      sessionStorage.setItem("adlab_generation", JSON.stringify(generationData));

      // Navigate to generate page
      router.push("/generate");
    } catch (error) {
      console.error("Error preparing generation:", error);
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="brandName">Brand Name</Label>
        <Input
          id="brandName"
          placeholder="e.g., Nike, Apple, Acme Corp"
          value={brandName}
          onChange={(e) => setBrandName(e.target.value)}
          required
          minLength={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="productUrl">Product Page URL</Label>
        <Input
          id="productUrl"
          type="url"
          placeholder="https://example.com/product"
          value={productUrl}
          onChange={(e) => setProductUrl(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Product Image</Label>
        <ImageUpload onImageSelect={setProductImage} selectedImage={productImage} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="variations">Number of Variations</Label>
        <div className="flex items-center gap-4">
          <Input
            id="variations"
            type="range"
            min={1}
            max={10}
            value={variations}
            onChange={(e) => setVariations(Number(e.target.value))}
            className="flex-1"
          />
          <span className="text-sm font-medium w-8 text-center">
            {variations}
          </span>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={!isValid || isLoading}>
        <Sparkles className="h-4 w-4 mr-2" />
        {isLoading ? "Preparing..." : "Generate Ad Creatives"}
      </Button>
    </form>
  );
}

"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Upload, ImageIcon } from "lucide-react";

interface ImageUploadProps {
  onImageSelect: (file: File | null) => void;
  selectedImage: File | null;
  disabled?: boolean;
}

export function ImageUpload({ onImageSelect, selectedImage, disabled }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;

      const file = e.target.files?.[0];
      setError(null);

      if (!file) {
        onImageSelect(null);
        setPreview(null);
        return;
      }

      // Validate file type
      const validTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!validTypes.includes(file.type)) {
        setError("Please upload a JPG, PNG, or WebP image");
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image must be less than 5MB");
        return;
      }

      onImageSelect(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect, disabled]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);

      if (disabled) return;

      const file = e.dataTransfer.files?.[0];
      if (file) {
        const input = document.createElement("input");
        input.type = "file";
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        const changeEvent = {
          target: { files: dataTransfer.files },
        } as React.ChangeEvent<HTMLInputElement>;
        handleFileChange(changeEvent);
      }
    },
    [handleFileChange, disabled]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:border-primary cursor-pointer",
        isDragging && !disabled && "border-primary bg-primary/5"
      )}
    >
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
        id="image-upload"
        disabled={disabled}
      />
      <label
        htmlFor="image-upload"
        className={cn(disabled ? "cursor-not-allowed" : "cursor-pointer")}
      >
        {preview ? (
          <div className="space-y-4">
            <img
              src={preview}
              alt="Product preview"
              className="max-h-48 mx-auto rounded-md object-contain"
            />
            <p className="text-sm text-muted-foreground">
              {selectedImage?.name} - {disabled ? "Uploading..." : "Click or drop to replace"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {isDragging ? (
              <Upload className="h-10 w-10 mx-auto text-primary" />
            ) : (
              <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground" />
            )}
            <p className="text-sm font-medium">
              {isDragging
                ? "Drop your image here"
                : "Drop your product image here or click to upload"}
            </p>
            <p className="text-xs text-muted-foreground">
              JPG, PNG, or WebP (max 5MB)
            </p>
          </div>
        )}
      </label>
      {error && <p className="text-sm text-destructive mt-2">{error}</p>}
    </div>
  );
}

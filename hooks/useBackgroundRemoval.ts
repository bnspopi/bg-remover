"use client";

import { useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { UploadedImage } from "@/types";
import { generateId, blobToDataURL } from "@/lib/utils";

export function useBackgroundRemoval() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [activeImage, setActiveImage] = useState<UploadedImage | null>(null);

  const addImage = useCallback(async (file: File) => {
    const id = generateId();
    const originalUrl = URL.createObjectURL(file);

    const newImage: UploadedImage = {
      id,
      file,
      originalUrl,
      processedUrl: null,
      status: "uploading",
      timestamp: new Date(),
    };

    setImages((prev) => [newImage, ...prev]);
    setActiveImage(newImage);

    // Update to processing
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, status: "processing" } : img))
    );
    setActiveImage((prev) => (prev?.id === id ? { ...prev, status: "processing" } : prev));

    try {
      const formData = new FormData();
      formData.append("image_file", file);

      const response = await axios.post("/api/remove-background", formData, {
        responseType: "blob",
        timeout: 30000,
      });

      const processedUrl = await blobToDataURL(response.data);

      const updatedImage: UploadedImage = {
        ...newImage,
        processedUrl,
        status: "done",
      };

      setImages((prev) => prev.map((img) => (img.id === id ? updatedImage : img)));
      setActiveImage((prev) => (prev?.id === id ? updatedImage : prev));

      toast.success("Background removed successfully!", {
        icon: "✨",
      });
    } catch (err: unknown) {
      let errorMsg = "Failed to process image";
      if (axios.isAxiosError(err) && err.response?.data) {
        try {
          const text = await (err.response.data as Blob).text();
          const json = JSON.parse(text);
          errorMsg = json.error || errorMsg;
        } catch {
          // ignore
        }
      }

      const errorImage: UploadedImage = {
        ...newImage,
        status: "error",
        error: errorMsg,
      };

      setImages((prev) => prev.map((img) => (img.id === id ? errorImage : img)));
      setActiveImage((prev) => (prev?.id === id ? errorImage : prev));

      toast.error(errorMsg);
    }
  }, []);

  const retryImage = useCallback(
    (id: string) => {
      const image = images.find((img) => img.id === id);
      if (image) {
        setImages((prev) => prev.filter((img) => img.id !== id));
        addImage(image.file);
      }
    },
    [images, addImage]
  );

  const removeImage = useCallback(
    (id: string) => {
      setImages((prev) => prev.filter((img) => img.id !== id));
      if (activeImage?.id === id) {
        const remaining = images.filter((img) => img.id !== id);
        setActiveImage(remaining[0] || null);
      }
    },
    [images, activeImage]
  );

  return {
    images,
    activeImage,
    setActiveImage,
    addImage,
    retryImage,
    removeImage,
  };
}

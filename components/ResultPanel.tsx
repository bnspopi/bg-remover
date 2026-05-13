"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Copy, Check, LayoutTemplate, SlidersHorizontal, RefreshCw } from "lucide-react";
import { UploadedImage } from "@/types";
import { downloadImage } from "@/lib/utils";
import ComparisonSlider from "./ComparisonSlider";
import toast from "react-hot-toast";

interface ResultPanelProps {
  image: UploadedImage;
  onReset: () => void;
}

type ViewMode = "split" | "processed" | "original";

export default function ResultPanel({ image, onReset }: ResultPanelProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    if (!image.processedUrl) return;
    try {
      await downloadImage(image.processedUrl, `clearcut-${image.file.name.split(".")[0]}.png`);
      toast.success("Image downloaded!");
    } catch {
      toast.error("Failed to download image");
    }
  };

  const handleCopy = async () => {
    if (!image.processedUrl) return;
    try {
      const response = await fetch(image.processedUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      setCopied(true);
      toast.success("Image copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Copy not supported in this browser");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* View mode tabs */}
      <div className="flex items-center gap-1 p-1 glass rounded-xl">
        {([
          { mode: "split" as ViewMode, icon: <SlidersHorizontal className="w-4 h-4" />, label: "Compare" },
          { mode: "processed" as ViewMode, icon: <LayoutTemplate className="w-4 h-4" />, label: "Result" },
        ]).map(({ mode, icon, label }) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              viewMode === mode
                ? "bg-violet-600 text-white shadow-glow-violet"
                : "text-white/40 hover:text-white/70"
            }`}
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      {/* Image display */}
      <div className="rounded-2xl overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === "split" && image.processedUrl && (
            <motion.div
              key="split"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ComparisonSlider
                originalUrl={image.originalUrl}
                processedUrl={image.processedUrl}
              />
            </motion.div>
          )}

          {viewMode === "processed" && image.processedUrl && (
            <motion.div
              key="processed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="checker-bg rounded-2xl"
            >
              <img
                src={image.processedUrl}
                alt="Processed"
                className="w-full aspect-square object-contain rounded-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-semibold shadow-glow-violet hover:shadow-[0_0_50px_rgba(124,58,237,0.5)] transition-all duration-300"
        >
          <Download className="w-4 h-4" />
          Download PNG
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopy}
          className="flex items-center justify-center gap-2 py-3.5 rounded-2xl glass border border-white/10 hover:border-white/20 text-white/70 hover:text-white font-medium transition-all duration-300"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy Image"}
        </motion.button>
      </div>

      {/* Process another */}
      <button
        onClick={onReset}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm text-white/40 hover:text-white/70 border border-white/8 hover:border-white/15 transition-all duration-300"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        Process Another Image
      </button>
    </motion.div>
  );
}

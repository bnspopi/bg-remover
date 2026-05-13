"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Upload, ImageIcon, AlertCircle } from "lucide-react";
import { ACCEPTED_TYPES, MAX_FILE_SIZE, formatFileSize } from "@/lib/utils";
import toast from "react-hot-toast";

interface UploadZoneProps {
  onUpload: (file: File) => void;
  isProcessing: boolean;
}

export default function UploadZone({ onUpload, isProcessing }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: unknown[]) => {
      if (rejectedFiles && (rejectedFiles as Array<{errors: Array<{code: string}>}>).length > 0) {
        const rejection = (rejectedFiles as Array<{errors: Array<{code: string}>}>)[0];
        const code = rejection.errors[0]?.code;
        if (code === "file-too-large") {
          toast.error(`File too large. Max size is ${formatFileSize(MAX_FILE_SIZE)}`);
        } else if (code === "file-invalid-type") {
          toast.error("Invalid file type. Please upload JPG, PNG, or WEBP.");
        }
        return;
      }
      if (acceptedFiles[0]) {
        onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_FILE_SIZE,
    maxFiles: 1,
    disabled: isProcessing,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        relative group cursor-pointer rounded-3xl border-2 border-dashed
        transition-all duration-300 ease-out
        ${isDragActive
          ? "border-violet-500 bg-violet-500/8 shadow-glow-violet drag-active"
          : "border-white/10 hover:border-white/25 hover:bg-white/[0.02]"
        }
        ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      <input {...getInputProps()} />

      <div className="py-16 px-8 flex flex-col items-center text-center">
        {/* Icon */}
        <motion.div
          animate={isDragActive ? { scale: 1.15, y: -8 } : { scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative mb-6"
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600/20 to-purple-500/20 flex items-center justify-center border border-violet-500/20 group-hover:border-violet-500/40 transition-colors">
            {isDragActive ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <ImageIcon className="w-9 h-9 text-violet-400" />
              </motion.div>
            ) : (
              <Upload className="w-9 h-9 text-violet-400/70 group-hover:text-violet-400 transition-colors" />
            )}
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-violet-600/20 blur-xl opacity-0 group-hover:opacity-60 transition-opacity -z-10" />
        </motion.div>

        {/* Text */}
        <motion.div animate={isDragActive ? { y: -4 } : { y: 0 }}>
          <h3
            className="text-xl font-semibold text-white/80 mb-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {isDragActive ? "Drop it right here!" : "Drop your image here"}
          </h3>
          <p className="text-sm text-white/40 mb-6">
            or <span className="text-violet-400 underline underline-offset-2">click to browse</span>
          </p>
        </motion.div>

        {/* Supported formats */}
        <div className="flex flex-wrap justify-center gap-2">
          {["JPG", "PNG", "WEBP"].map((fmt) => (
            <span
              key={fmt}
              className="px-3 py-1 rounded-full glass text-xs text-white/40 font-mono border border-white/8"
            >
              .{fmt.toLowerCase()}
            </span>
          ))}
          <span className="px-3 py-1 rounded-full glass text-xs text-white/30 border border-white/8">
            Max 12 MB
          </span>
        </div>
      </div>

      {/* Processing overlay */}
      {isProcessing && (
        <div className="absolute inset-0 rounded-3xl flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="flex items-center gap-3 text-white/60">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">Processing...</span>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useBackgroundRemoval } from "@/hooks/useBackgroundRemoval";
import UploadZone from "./UploadZone";
import ProcessingView from "./ProcessingView";
import ResultPanel from "./ResultPanel";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function UploadWorkspace() {
  const { activeImage, addImage, setActiveImage } = useBackgroundRemoval();

  const isProcessing =
    activeImage?.status === "processing" || activeImage?.status === "uploading";

  const handleReset = () => {
    setActiveImage(null);
  };

  return (
    <section id="upload" className="relative py-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Try It <span className="gradient-text">Now</span>
          </h2>
          <p className="text-white/50">
            Upload your image and watch the magic happen
          </p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-6 md:p-8 shadow-card"
        >
          <AnimatePresence mode="wait">
            {/* Idle state: show upload zone */}
            {!activeImage && (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <UploadZone onUpload={addImage} isProcessing={false} />
              </motion.div>
            )}

            {/* Processing state */}
            {activeImage && isProcessing && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Show original preview alongside */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-widest mb-2 font-mono">Original</p>
                    <div className="rounded-2xl overflow-hidden bg-white/5 aspect-square">
                      <img
                        src={activeImage.originalUrl}
                        alt="Original"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="glass rounded-2xl overflow-hidden flex items-center">
                    <ProcessingView filename={activeImage.file.name} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Error state */}
            {activeImage && activeImage.status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-4 border border-red-500/20">
                  <AlertCircle className="w-8 h-8 text-red-400" />
                </div>
                <h3
                  className="text-lg font-semibold text-white/80 mb-2"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Processing Failed
                </h3>
                <p className="text-sm text-white/40 mb-6 max-w-xs">
                  {activeImage.error || "Something went wrong. Please try again."}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/10 hover:border-white/20 text-white/60 hover:text-white text-sm transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Try Another
                  </button>
                </div>
              </motion.div>
            )}

            {/* Done state */}
            {activeImage && activeImage.status === "done" && activeImage.processedUrl && (
              <motion.div
                key="done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ResultPanel image={activeImage} onReset={handleReset} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

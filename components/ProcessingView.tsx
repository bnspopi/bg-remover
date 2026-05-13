"use client";

import { motion } from "framer-motion";

export default function ProcessingView({ filename }: { filename?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      {/* Animated rings */}
      <div className="relative w-24 h-24 mb-8">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-2"
            style={{
              borderColor: i === 0 ? "#7c3aed" : i === 1 ? "#a855f7" : "#06b6d4",
              borderTopColor: "transparent",
              borderRightColor: "transparent",
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 1.2 + i * 0.4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.1,
            }}
          />
        ))}
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-4 h-4 rounded-full bg-gradient-to-br from-violet-600 to-purple-500 shadow-glow-violet"
          />
        </div>
      </div>

      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xl font-semibold text-white/80 mb-2"
        style={{ fontFamily: "'Syne', sans-serif" }}
      >
        Removing Background...
      </motion.h3>

      <p className="text-sm text-white/40 mb-6">
        {filename ? `Processing "${filename}"` : "Our AI is working its magic"}
      </p>

      {/* Progress steps */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {[
          { label: "Analyzing image", delay: 0 },
          { label: "Detecting subject", delay: 0.4 },
          { label: "Removing background", delay: 0.8 },
        ].map(({ label, delay }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="flex items-center gap-3"
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay }}
              className="w-2 h-2 rounded-full bg-violet-500"
            />
            <span className="text-sm text-white/40">{label}</span>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/20 to-transparent shimmer" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

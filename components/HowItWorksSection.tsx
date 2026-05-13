"use client";

import { motion } from "framer-motion";
import { Upload, Cpu, Download } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Image",
    description: "Drag and drop or click to upload any JPG, PNG, or WEBP image up to 12MB.",
    color: "violet",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Processes It",
    description: "Our AI model detects the subject and removes the background with pixel precision.",
    color: "purple",
  },
  {
    number: "03",
    icon: Download,
    title: "Download Result",
    description: "Get your transparent PNG in HD quality, ready for any design project.",
    color: "cyan",
  },
];

const colorMap = {
  violet: {
    bg: "from-violet-600/20 to-violet-600/5",
    text: "text-violet-400",
    border: "border-violet-500/20",
    glow: "shadow-glow-violet",
    num: "text-violet-400/40",
    line: "bg-violet-500",
  },
  purple: {
    bg: "from-purple-600/20 to-purple-600/5",
    text: "text-purple-400",
    border: "border-purple-500/20",
    glow: "",
    num: "text-purple-400/40",
    line: "bg-purple-500",
  },
  cyan: {
    bg: "from-cyan-600/20 to-cyan-600/5",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
    glow: "shadow-glow-cyan",
    num: "text-cyan-400/40",
    line: "bg-cyan-500",
  },
};

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest mb-4 block">
            Process
          </span>
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Three Steps to{" "}
            <span className="gradient-text-warm">Perfect Cutouts</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            No skills required. No Photoshop. Just upload and we handle the rest.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-20 left-[16.66%] right-[16.66%] h-px">
            <div className="h-full bg-gradient-to-r from-violet-500/40 via-purple-500/40 to-cyan-500/40" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const c = colorMap[step.color as keyof typeof colorMap];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <div
                    className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${c.bg} flex items-center justify-center mb-6 border ${c.border} ${c.glow} z-10`}
                  >
                    <step.icon className={`w-7 h-7 ${c.text}`} />
                    <span
                      className={`absolute -top-2 -right-2 text-xs font-mono font-bold ${c.num}`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3
                    className="font-semibold text-white/85 mb-3 text-lg"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA under steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <a
            href="#upload"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-semibold shadow-glow-violet hover:shadow-[0_0_50px_rgba(124,58,237,0.5)] hover:scale-105 transition-all duration-300"
          >
            Start Removing Backgrounds
          </a>
        </motion.div>
      </div>
    </section>
  );
}

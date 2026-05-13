"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Download, Palette, Wand2, Globe } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "AI processing in under 3 seconds. No waiting, no queues—just instant results.",
    gradient: "from-yellow-500/20 to-orange-500/10",
    iconColor: "text-yellow-400",
  },
  {
    icon: Wand2,
    title: "AI-Precision",
    description: "Advanced edge detection preserves fine details like hair, fur, and complex shapes.",
    gradient: "from-violet-500/20 to-purple-500/10",
    iconColor: "text-violet-400",
  },
  {
    icon: Download,
    title: "HD Export",
    description: "Download full-resolution transparent PNG files ready for any professional use.",
    gradient: "from-cyan-500/20 to-blue-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: Shield,
    title: "100% Private",
    description: "Your images are processed securely and never stored on our servers.",
    gradient: "from-emerald-500/20 to-green-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: Palette,
    title: "Clean Edges",
    description: "Pixel-perfect cutouts with anti-aliased edges—no jagged borders.",
    gradient: "from-pink-500/20 to-rose-500/10",
    iconColor: "text-pink-400",
  },
  {
    icon: Globe,
    title: "Any Subject",
    description: "Works on people, products, animals, cars, logos and more.",
    gradient: "from-indigo-500/20 to-blue-500/10",
    iconColor: "text-indigo-400",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-violet-900/10 blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest mb-4 block">
            Why ClearCut
          </span>
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Built for <span className="gradient-text">Professionals</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Every feature is designed to save you time and deliver production-ready results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 group transition-all duration-300 hover:border-white/15 cursor-default"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.gradient} flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform duration-300`}
              >
                <feat.icon className={`w-5 h-5 ${feat.iconColor}`} />
              </div>
              <h3
                className="font-semibold text-white/85 mb-2"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {feat.title}
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

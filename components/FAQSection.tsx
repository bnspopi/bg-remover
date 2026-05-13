"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is ClearCut AI really free to use?",
    a: "Yes! You can remove backgrounds from up to 5 images per month completely free. No credit card required. For higher volumes, our Pro and Business plans offer more capacity.",
  },
  {
    q: "What image formats are supported?",
    a: "We support JPG, PNG, and WEBP formats. Output is always delivered as a transparent PNG, which preserves the removed background effect perfectly.",
  },
  {
    q: "How accurate is the background removal?",
    a: "Our AI achieves over 99% accuracy on standard subjects like people, products, and animals. Complex scenes with similar colors between subject and background may sometimes need minor adjustments.",
  },
  {
    q: "Is my data safe? Are my images stored?",
    a: "Your privacy is our priority. Images are processed in real-time and never stored on our servers. All transfers use HTTPS encryption. We do not use your images for AI training.",
  },
  {
    q: "What's the maximum image size?",
    a: "The maximum upload size is 12MB. For the free tier, output resolution is up to 0.25 megapixels. Pro users get up to 25 MP and Business users get up to 50 MP output.",
  },
  {
    q: "Can I use the results commercially?",
    a: "Absolutely. All processed images are yours to use for any commercial or personal projects. We retain no rights to your images or the results.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest mb-4 block">
            FAQ
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Common <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className="font-medium text-white/80 text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-4 h-4 text-white/40" />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-white/45 leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

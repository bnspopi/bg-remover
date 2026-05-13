"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out the tool",
    features: [
      "5 images per month",
      "Standard resolution (up to 0.25 MP)",
      "PNG download",
      "Basic support",
    ],
    featured: false,
    cta: "Get Started Free",
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For creators and freelancers",
    badge: "Most Popular",
    features: [
      "100 images per month",
      "Full HD resolution (up to 25 MP)",
      "Transparent PNG + HD JPEG",
      "Priority processing",
      "Batch upload (up to 10)",
      "Priority email support",
    ],
    featured: true,
    cta: "Start Pro Trial",
  },
  {
    name: "Business",
    price: "$29",
    period: "per month",
    description: "For agencies and high-volume users",
    features: [
      "Unlimited images",
      "Ultra HD resolution (up to 50 MP)",
      "API access",
      "Batch upload (up to 100)",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    featured: false,
    cta: "Contact Sales",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-900/10 blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest mb-4 block">
            Pricing
          </span>
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Start free, scale when you need. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-6 flex flex-col ${
                plan.featured
                  ? "bg-gradient-to-b from-violet-600/20 to-violet-600/5 border-2 border-violet-500/40 shadow-glow-violet"
                  : "glass border border-white/8"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 text-xs font-semibold text-white flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="text-sm font-mono text-white/50 uppercase tracking-widest mb-3"
                >
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1.5 mb-2">
                  <span
                    className="text-4xl font-bold text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-white/30 text-sm mb-1.5">/{plan.period}</span>
                </div>
                <p className="text-sm text-white/40">{plan.description}</p>
              </div>

              <ul className="space-y-3 flex-1 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 mt-0.5 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-violet-400" />
                    </div>
                    <span className="text-sm text-white/60">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                  plan.featured
                    ? "bg-gradient-to-r from-violet-600 to-purple-500 text-white hover:shadow-glow-violet hover:scale-105"
                    : "glass border border-white/10 hover:border-white/20 text-white/70 hover:text-white"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

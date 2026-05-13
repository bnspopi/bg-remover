"use client";

import { Scissors, Github, Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const links = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Resources: ["Documentation", "API Reference", "Blog", "Status"],
  Company: ["About", "Privacy Policy", "Terms of Service", "Contact"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center">
                <Scissors className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span
                className="font-bold text-lg"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Clear<span className="gradient-text">Cut</span>
              </span>
            </div>
            <p className="text-sm text-white/35 leading-relaxed mb-5">
              Remove image backgrounds instantly with the power of AI. No design skills needed.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Twitter, href: "#" },
                { Icon: Github, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4
                className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4"
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/40 hover:text-white/70 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5"
        >
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} ClearCut AI. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Built with Next.js · Powered by remove.bg API
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

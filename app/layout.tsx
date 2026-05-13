import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "ClearCut AI — Remove Backgrounds Instantly",
  description:
    "Remove image backgrounds in seconds with our AI-powered tool. No manual work, no Photoshop skills required. Just drag, drop, and download.",
  keywords: ["background remover", "AI image editor", "remove background", "transparent PNG"],
  openGraph: {
    title: "ClearCut AI — Remove Backgrounds Instantly",
    description: "AI-powered background removal in one click.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#10101a",
              color: "#f0f0ff",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              fontFamily: "'DM Sans', sans-serif",
            },
            success: {
              iconTheme: { primary: "#a855f7", secondary: "#050508" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#050508" },
            },
          }}
        />
      </body>
    </html>
  );
}

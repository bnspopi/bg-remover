export type ProcessingStatus = "idle" | "uploading" | "processing" | "done" | "error";

export interface UploadedImage {
  id: string;
  file: File;
  originalUrl: string;
  processedUrl: string | null;
  status: ProcessingStatus;
  error?: string;
  timestamp: Date;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured: boolean;
  badge?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

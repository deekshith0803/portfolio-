import type { Metadata } from "next";
import HireMeClient from "@/components/HireMeClient";

export const metadata: Metadata = {
  title: "Hire Me",
  description:
    "Hire Deekshith M — Full-Stack Developer (MERN Stack & TypeScript) based in Kerala, India. Open to Remote & On-site roles.",
  alternates: {
    canonical: "/hire-me",
  },
};

export default function HireMePage() {
  return <HireMeClient />;
}

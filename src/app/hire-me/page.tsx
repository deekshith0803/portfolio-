import type { Metadata } from "next";
import HireMeClient from "@/components/HireMeClient";

const HIRE_ME_DESCRIPTION =
  "Available for full-time, internship, and freelance software engineering roles worldwide (remote or on-site). Direct email, WhatsApp, LinkedIn, and GitHub contact details for Deekshith M.";

export const metadata: Metadata = {
  title: "Hire Me",
  description: HIRE_ME_DESCRIPTION,
  alternates: {
    canonical: "/hire-me",
  },
  openGraph: {
    url: "/hire-me",
    title: "Hire Me | Deekshith M",
    description: HIRE_ME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Me | Deekshith M",
    description: HIRE_ME_DESCRIPTION,
  },
};

export default function HireMePage() {
  return <HireMeClient />;
}

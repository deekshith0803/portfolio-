import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Patrick_Hand,
  Space_Grotesk,
} from "next/font/google";
import PortfolioShell from "@/components/PortfolioShell";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-patrick-hand",
  display: "swap",
});

const SITE_URL = "https://deekshith.site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Deekshith M — Full-Stack & MERN Stack Developer",
    template: "%s | Deekshith M",
  },
  description:
    "Portfolio of Deekshith M — Full-Stack Developer (MERN Stack & TypeScript) from Kannur, Kerala, India. Explore LearnHub, Task Manager App, CineTrack, and experience.",
  authors: [{ name: "Deekshith M" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Deekshith M",
    title: "Deekshith M — Full-Stack & MERN Stack Developer",
    description:
      "Full-Stack Developer specializing in React.js, TypeScript, Node.js, Express.js, and MongoDB. Explore featured projects, experience, and ways to connect.",
    images: [
      {
        url: "/avatar.jpg",
        alt: "Deekshith M — Full-Stack & MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deekshith M — Full-Stack & MERN Stack Developer",
    description:
      "Full-Stack Developer specializing in React.js, TypeScript, Node.js, Express.js, and MongoDB.",
    images: ["/avatar.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060608",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Deekshith M",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/avatar.jpg`,
  jobTitle: "Full-Stack & MERN Stack Developer",
  description:
    "BCA completed (2026) MERN Stack and TypeScript developer from Kannur, Kerala, India, building responsive React.js web applications and RESTful Node.js/Express/MongoDB backends.",
  email: "mailto:deekshithm321@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kannur",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/deekshith0803",
    "https://www.linkedin.com/in/deekshith-m-378bb9302/",
  ],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Redux Toolkit",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "REST APIs",
  ],
};

const themeInitScript = `
(function () {
  try {
    var saved = window.localStorage.getItem("portfolio-theme");
    var isDark = saved ? saved === "dark" : true;
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${patrickHand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-[#F8FAFC] text-slate-900 dark:bg-[#060608] dark:text-[#F5F5F7] antialiased transition-colors duration-300 selection:bg-sky-200/40 dark:selection:bg-[#BAE6FD]/25">
        <ThemeProvider>
          <PortfolioShell>{children}</PortfolioShell>
        </ThemeProvider>
      </body>
    </html>
  );
}

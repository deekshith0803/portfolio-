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
const HOME_TITLE =
  "Deekshith M — Full Stack Developer & AI Engineer in Kerala, India";
const HOME_DESCRIPTION =
  "Full Stack Developer building MERN Stack, TypeScript, AWS/Docker, and self-taught AI integrations from Kerala, India. Open to remote & on-site roles worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | Deekshith M",
  },
  description: HOME_DESCRIPTION,
  authors: [{ name: "Deekshith M", url: SITE_URL }],
  creator: "Deekshith M",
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
    locale: "en_US",
    url: SITE_URL,
    siteName: "Deekshith M",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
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
  url: SITE_URL,
  image: `${SITE_URL}/avatar.jpg`,
  jobTitle: "Full Stack Developer",
  description: HOME_DESCRIPTION,
  email: "mailto:deekshithm321@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  alumniOf: "Pilathara Cooperative Arts and Science College",
  sameAs: [
    "https://github.com/deekshith0803",
    "https://www.linkedin.com/in/deekshith-m-378bb9302/",
    "https://www.instagram.com/dee_kshith_._/",
    "https://buymeacoffee.com/deekshith0803",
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
    "Docker",
    "AWS EC2",
    "Python",
    "FastAPI",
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

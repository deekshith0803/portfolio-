import { Globe } from "lucide-react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { SiBuymeacoffee, SiGithub, SiGmail } from "react-icons/si";

export type SocialIconKind =
  | "linkedin"
  | "github"
  | "email"
  | "portfolio"
  | "instagram"
  | "whatsapp"
  | "buymeacoffee";

export function SocialIcon({
  kind,
  className = "w-4 h-4 shrink-0",
}: {
  kind: SocialIconKind;
  className?: string;
}) {
  switch (kind) {
    case "linkedin":
      return (
        <FaLinkedin
          aria-hidden="true"
          className={`${className} shrink-0 text-[#0A66C2]`}
        />
      );

    case "github":
      return (
        <SiGithub
          aria-hidden="true"
          className={`${className} shrink-0 text-zinc-900 dark:text-white`}
        />
      );

    case "instagram":
      return (
        <FaInstagram
          aria-hidden="true"
          className={`${className} shrink-0 text-[#E4405F]`}
        />
      );

    case "whatsapp":
      return (
        <FaWhatsapp
          aria-hidden="true"
          className={`${className} shrink-0 text-[#25D366]`}
        />
      );

    case "email":
      return (
        <SiGmail
          aria-hidden="true"
          className={`${className} shrink-0 text-[#EA4335]`}
        />
      );

    case "buymeacoffee":
      return (
        <SiBuymeacoffee
          aria-hidden="true"
          className={`${className} shrink-0 text-[#FFDD00] stroke-zinc-900/80 dark:stroke-transparent stroke-[1.1px] [paint-order:stroke_fill]`}
        />
      );

    default:
      return (
        <Globe
          aria-hidden="true"
          className={`${className} shrink-0 text-[#0284C7] dark:text-[#38BDF8]`}
        />
      );
  }
}

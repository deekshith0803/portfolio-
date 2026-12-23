import { Globe } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import {
  SiBuymeacoffee,
  SiGithub,
  SiInstagram,
  SiWhatsapp,
} from "react-icons/si";

export type SocialIconKind =
  | "linkedin"
  | "github"
  | "email"
  | "portfolio"
  | "instagram"
  | "whatsapp"
  | "buymeacoffee";

function OfficialGmailMark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <path
        fill="#4285F4"
        d="M2.25 19.5h3.75v-8.85l-3.75-2.81V19.5z"
      />
      <path
        fill="#34A853"
        d="M18 19.5h3.75V7.84L18 10.65V19.5z"
      />
      <path
        fill="#FBBC05"
        d="M18 10.65V4.5l3.75 2.81a1.5 1.5 0 0 1 0 2.4L18 12.52v-1.87z"
      />
      <path
        fill="#EA4335"
        d="M6 10.65V4.5l6 4.5 6-4.5v6.15l-6 4.5-6-4.5z"
      />
      <path
        fill="#C5221F"
        d="M2.25 7.31L6 4.5v6.15L2.25 7.84a1.5 1.5 0 0 1 0-2.4z"
      />
    </svg>
  );
}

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
        <SiInstagram
          aria-hidden="true"
          className={`${className} shrink-0 text-[#E4405F]`}
        />
      );

    case "whatsapp":
      return (
        <SiWhatsapp
          aria-hidden="true"
          className={`${className} shrink-0 text-[#25D366]`}
        />
      );

    case "email":
      return <OfficialGmailMark className={className} />;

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

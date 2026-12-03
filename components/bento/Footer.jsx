import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { profile } from "@/lib/content";

const socials = [
  ["GitHub", profile.github, Github],
  ["LinkedIn", profile.linkedin, Linkedin],
  ["Email", `mailto:${profile.email}`, Mail]
];

export default function Footer() {
  return (
    <footer className="px-3 pb-6 sm:px-6">
      <div className="tile mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-5 p-5 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <BrandLogo decorative sizes="40px" className="h-10 w-10 shrink-0" />
          <div>
            <p className="font-display font-semibold text-ink">{profile.name}</p>
            <p className="text-sm text-subtle">{profile.role}</p>
          </div>
        </div>
        <p className="text-sm text-subtle">&copy; 2026 {profile.name}</p>
        <div className="flex gap-2">
          {socials.map(([label, href, Icon]) => (
            <a
              key={label}
              aria-label={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-soft text-ink transition hover:-translate-y-0.5 hover:bg-accent-soft"
            >
              <Icon size={18} />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-inverse text-on-inverse transition hover:-translate-y-0.5 hover:bg-accent hover:text-white"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

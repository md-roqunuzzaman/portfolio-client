import { FiGithub, FiLinkedin, FiTwitter, FiFacebook } from "react-icons/fi";
import { profile } from "../data/portfolioData";

const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  facebook: FiFacebook,
};

export default function Footer() {
  const socials = Object.entries(profile.social).filter(([, url]) => url);

  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Node.js &amp; Prisma.
        </p>
        <div className="flex items-center gap-5">
          {socials.map(([key, url]) => {
            const Icon = SOCIAL_ICONS[key];
            return (
              <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key} className="text-muted hover:text-teal transition-colors">
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

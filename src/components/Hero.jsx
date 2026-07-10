import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiFacebook, FiDownload, FiArrowDown } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import TerminalCard from "./TerminalCard";

const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  facebook: FiFacebook,
};

export default function Hero() {
  const socials = Object.entries(profile.social).filter(([, url]) => url);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center w-full">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-teal text-sm mb-4"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-text"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl mt-1 text-gradient"
          >
            {profile.designation}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-lg text-muted text-lg leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md bg-teal px-5 py-3 text-sm font-mono font-semibold text-ink hover:bg-teal/90 transition-colors"
            >
              <FiDownload /> Download resume
            </a>
            <button
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-mono text-text hover:border-teal/50 hover:text-teal transition-colors"
            >
              View projects
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex items-center gap-5"
          >
            {socials.map(([key, url]) => {
              const Icon = SOCIAL_ICONS[key];
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={key}
                  className="text-xl text-muted hover:text-teal hover:-translate-y-0.5 transition-all"
                >
                  <Icon />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-2xl border border-teal/30" />
            <img
              src={profile.photo}
              alt={profile.name}
              className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl object-cover border border-border"
            />
          </div>
          <TerminalCard />
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-teal"
        aria-label="Scroll down"
      >
        <FiArrowDown size={20} />
      </motion.button>
    </section>
  );
}

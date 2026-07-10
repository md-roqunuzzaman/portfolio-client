import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="font-display font-semibold text-lg tracking-tight text-text"
        >
          <span className="text-teal font-mono">&lt;</span>MR
          <span className="text-teal font-mono">/&gt;</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-muted">
          {LINKS.map((l, i) => (
            <li key={l.href}>
              <button
                onClick={() => handleNav(l.href)}
                className="relative hover:text-teal transition-colors"
              >
                <span className="text-teal/70 mr-1">0{i + 1}.</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => handleNav("#contact")}
          className="hidden md:inline-flex items-center rounded-md border border-teal/40 px-4 py-2 text-sm font-mono text-teal hover:bg-teal/10 transition-colors"
        >
          Say hi
        </button>

        <button
          className="md:hidden text-text text-2xl"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-ink border-b border-border"
          >
            <ul className="flex flex-col px-6 py-4 gap-4 font-mono text-sm">
              {LINKS.map((l, i) => (
                <li key={l.href}>
                  <button
                    onClick={() => handleNav(l.href)}
                    className="text-muted hover:text-teal"
                  >
                    <span className="text-teal/70 mr-1">0{i + 1}.</span>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

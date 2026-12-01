import { TableOfContents, X, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { navItems } from "../constants";
import profileImg from "../assets/profile.jpeg";

const Navbar = ({ theme, toggleTheme }) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === "dark";

  const DEFAULT_SCROLL_OFFSET = 84;

  const getScrollOffset = () => {
    try {
      const val = getComputedStyle(document.documentElement).getPropertyValue(
        "--nav-scroll-offset"
      );
      const parsed = parseInt(val, 10);
      return Number.isFinite(parsed) ? parsed : DEFAULT_SCROLL_OFFSET;
    } catch (e) {
      return DEFAULT_SCROLL_OFFSET;
    }
  };

  const handleNavClick = (e, href, closeDrawer = false) => {
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = getScrollOffset();
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    if (closeDrawer) setMobileDrawerOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`z-50 py-3 transition-all duration-300 border-b ${
        scrolled
          ? isDark
            ? "fixed top-0 w-full backdrop-blur-xl border-neutral-700/50 bg-neutral-950/40"
            : "fixed top-0 w-full backdrop-blur-xl border-neutral-300/50 bg-white/40"
          : "sticky top-0 border-transparent bg-transparent"
      }`}
    >
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          {/* Brand / Name */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMobileDrawerOpen(false);
            }}
            className="group flex items-center gap-3 flex-shrink-0 focus:outline-none"
            aria-label="Keyur Patel - Back to top"
          >
            <div className="relative rounded-full p-[2px] bg-gradient-to-tr from-brand-dark via-brand to-brand-bright shadow-[0_0_12px_rgba(0,201,195,0.28)] group-hover:shadow-[0_0_18px_rgba(0,229,223,0.55)] transition-all duration-300">
              <img
                src={profileImg}
                className="w-9 h-9 rounded-full object-cover object-top block border border-white/80 dark:border-neutral-950"
                alt="Keyur Patel"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-brand-bright border-2 border-white dark:border-neutral-950 shadow-[0_0_8px_rgba(0,229,223,0.9)]" />
            </div>

            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-extrabold tracking-wide uppercase text-neutral-900 dark:text-neutral-100">
                  Keyur{" "}
                  <span className="bg-gradient-to-r from-brand-dark to-brand dark:from-brand-glow dark:to-brand text-transparent bg-clip-text">
                    Patel
                  </span>
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border border-brand/30 bg-brand/10 text-brand-dark dark:text-brand-light group-hover:border-brand-bright/60 transition-colors">
                  .dev
                </span>
              </div>

              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-[1px] w-3 bg-gradient-to-r from-brand-dark to-transparent dark:from-brand-bright dark:to-transparent group-hover:w-5 transition-all duration-300" />
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                  Frontend Developer
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex ml-14 space-x-10">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-neutral-600 hover:text-brand-dark transition-colors duration-200 font-medium dark:text-neutral-300 dark:hover:text-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-neutral-700 transition-colors hover:text-brand-dark dark:text-neutral-300 dark:hover:text-brand"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href="mailto:keyurpatel322004@gmail.com"
              className="py-2 px-4 border border-neutral-400 rounded-md text-neutral-700 hover:border-brand-dark hover:text-brand-dark transition-all duration-200 dark:border-neutral-600 dark:text-neutral-300 dark:hover:border-brand-bright dark:hover:text-brand"
            >
              Say Hello 👋
            </a>
            <a
              href="https://drive.google.com/file/d/1BH-YzC3NmRxRv3ViPzJbbp44VG-2LKiU/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-brand-bright to-brand text-brand-abyss py-2 px-4 rounded-md font-semibold hover:shadow-[0_0_20px_rgba(0,201,195,0.4)] hover:opacity-95 transition-all duration-200"
            >
              Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-neutral-700 transition-colors hover:text-brand-dark dark:text-neutral-300 dark:hover:text-brand"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              className="p-2 rounded-full transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
              aria-label="Toggle navigation"
            >
              {mobileDrawerOpen ? <X /> : <TableOfContents />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-x-0 top-[53px] z-20 bg-white/95 border-t border-neutral-200 p-8 flex flex-col items-center gap-6 lg:hidden shadow-lg shadow-neutral-200/50 dark:bg-neutral-950 dark:border-neutral-800 dark:shadow-none">
            <ul className="flex flex-col items-center gap-4 w-full">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, true)}
                    className="text-lg text-neutral-700 hover:text-brand-dark transition-colors dark:text-neutral-300 dark:hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex gap-4">
              <a
                href="mailto:keyurpatel322004@gmail.com"
                className="py-2 px-4 border border-neutral-400 rounded-md text-neutral-700 hover:border-brand-dark hover:text-brand-dark transition-all duration-200 dark:border-neutral-600 dark:text-neutral-300 dark:hover:border-brand-bright dark:hover:text-brand"
              >
                Say Hello 👋
              </a>
              <a
                href="https://drive.google.com/file/d/1BH-YzC3NmRxRv3ViPzJbbp44VG-2LKiU/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-4 font-semibold text-brand-abyss bg-gradient-to-r from-brand-bright to-brand rounded-md hover:shadow-[0_0_20px_rgba(0,201,195,0.4)] transition-all duration-200"
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
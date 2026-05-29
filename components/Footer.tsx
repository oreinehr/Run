import AnimateIn from "./AnimateIn";

const legalLinks = [
  "FAQ",
  "Sitemap",
  "Contact",
  "Imprint",
  "Legal Notice",
  "Privacy Notice",
  "Cookie Notice",
];

export default function Footer() {
  return (
    <footer className="border-t border-blue/20">
      <AnimateIn from="up">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-4 md:px-10 py-6">
          <img
            src="/logo_RUN.svg"
            alt="RUN"
            className="h-8 w-auto transition-all duration-300 hover:opacity-70"
          />
          <div className="flex items-center gap-3 font-body text-blue text-sm flex-wrap">
            <span className="uppercase font-black tracking-wider text-xs">Follow us on</span>
            <a
              href="#"
              className="transition-all duration-300 hover:scale-110 hover:rotate-6"
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="1" y="1" width="16" height="16" rx="3" stroke="#5966E6" strokeWidth="1.5" />
                <path
                  d="M5 7.5V13M5 5.5V5.6M8.5 13V10C8.5 8.9 9.4 8 10.5 8C11.6 8 12.5 8.9 12.5 10V13M8.5 7.5V13"
                  stroke="#5966E6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </a>
            <a href="#" className="relative group font-body text-blue text-xs">
              See all Social Media
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-blue transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </div>

        <div className="border-t border-blue/20" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-4 md:px-10 py-4">
          <span className="font-body text-blue text-xs opacity-60 hover:opacity-100 transition-opacity duration-300">
            2022
          </span>
          <div className="flex items-center gap-4 flex-wrap">
            {legalLinks.map((link) => (
              <a key={link} href="#" className="relative group font-body text-blue text-xs">
                {link}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-blue transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 font-body text-blue text-xs transition-opacity duration-300 hover:opacity-70">
            <span>🇺🇸</span>
            <span>English</span>
          </div>
        </div>
      </AnimateIn>
    </footer>
  );
}

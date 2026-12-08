import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { COMPANY_INFO, NAV_ITEMS, buildWhatsAppUrl } from "../data/homeData";

interface NavbarProps {
  activeHref?: string;
  surface?: "dark" | "light";
}

export default function Navbar({
  activeHref = "/",
  surface = "dark",
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const useLightBar = surface === "light" || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = buildWhatsAppUrl(
    "Halo CV RIM PROJECTS, saya ingin berkonsultasi mengenai rencana desain / pembangunan proyek saya."
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useLightBar
          ? "border-b border-black/[0.06] bg-white/92 py-3.5 shadow-[0_4px_24px_rgba(28,30,29,0.05)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5 lg:py-7"
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left Logo: Larger 100% Pure White on Hero sky -> Compact Original Brand Logo on Scroll */}
        <a
          href="/"
          aria-label={`${COMPANY_INFO.name} — Beranda`}
          className={`relative inline-flex items-center transition-all duration-300 ${
            useLightBar
              ? "h-[32px] w-[108px] sm:h-[34px] sm:w-[114px]"
              : "h-[40px] w-[132px] sm:h-[44px] sm:w-[146px]"
          }`}
        >
          <img
            src="/rim-projects-logo-light.png"
            alt="Logo RIM Projects"
            width={146}
            height={44}
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${
              useLightBar ? "opacity-0" : "opacity-100"
            }`}
          />
          <img
            src="/rim-projects-logo.png"
            alt=""
            aria-hidden="true"
            width={114}
            height={34}
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${
              useLightBar ? "opacity-100" : "opacity-0"
            }`}
          />
        </a>

        {/* Desktop Navigation: Floating Glass Pill on Hero -> Clean Integrated Links on Scroll */}
        <nav
          aria-label="Navigasi utama"
          className={`hidden items-center gap-1 rounded-full transition-all duration-300 lg:flex ${
            useLightBar
              ? "bg-transparent p-0 ring-0"
              : "bg-white/14 p-1.5 backdrop-blur-md ring-1 ring-white/30"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return isActive ? (
              <a
                key={item.label}
                href={item.href}
                aria-current="page"
                className={`rounded-full px-4.5 py-2.5 text-[11px] font-medium tracking-[0.11em] transition-all ${
                  useLightBar ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className={`rounded-full px-4 py-2.5 text-[11px] font-medium tracking-[0.11em] transition-colors ${
                  useLightBar
                    ? "text-ink-muted hover:bg-black/[0.04] hover:text-ink"
                    : "text-white/92 hover:bg-white/12 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full bg-teal px-4.5 py-2.5 text-[11px] font-medium tracking-[0.11em] text-white transition-colors hover:bg-teal-dark ${
              useLightBar ? "ml-2" : "ml-0.5"
            }`}
          >
            KONSULTASI ↗
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all lg:hidden ${
            useLightBar
              ? "bg-black/[0.05] text-ink hover:bg-black/[0.09]"
              : "bg-white/20 text-white backdrop-blur-md ring-1 ring-white/35"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-5 mt-3 overflow-hidden rounded-2xl border border-black/[0.08] bg-white/96 p-4 text-ink shadow-xl backdrop-blur-xl sm:mx-8 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-xs font-medium tracking-[0.12em] transition-colors ${
                    isActive
                      ? "bg-ink text-white"
                      : "text-ink-muted hover:bg-black/[0.04] hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 border-t border-hairline pt-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-teal px-5 py-3 text-xs font-medium tracking-[0.12em] text-white transition-colors hover:bg-teal-dark"
            >
              KONSULTASI VIA WHATSAPP ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import * as React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, Phone, Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "navHome", to: "/" },
  { key: "navAbout", to: "/about" },
  { key: "navAcademics", to: "/academics" },
  { key: "navAdmissions", to: "/admissions" },\n  { key: "schoolGearNav", to: "/school-gear" },
  { key: "navFacilities", to: "/facilities" },
  { key: "navNews", to: "/news" },
  { key: "navContact", to: "/contact" },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = React.useState(false);
  const isEn = i18n.language === "en";

  const handleLangChange = () => {
    i18n.changeLanguage(isEn ? "fr" : "en");
  };

  const isActive = (to: string) => location.pathname === to;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2"
              onClick={() => setOpen(false)}
            >
              <div className="w-8 h-8 rounded bg-brand-main flex items-center justify-center text-white font-bold text-xs">
                LR
              </div>
              <span className="font-bold text-xl tracking-tight text-brand-dark">
                {t("schoolNameShort")}
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-brand-main",
                    isActive(item.to) ? "text-brand-main" : "text-brand-dark"
                  )}
                  onClick={() => setOpen(false)}
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="flex items-center gap-3 ml-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden md:block"
                  onClick={handleLangChange}
                  aria-label={t("langToggleAria")}
                >
                  {isEn ? t("btnToggleFr") : t("btnToggleEn")}
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href="https://racinesgbugesera.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium flex items-center gap-1 px-3 py-2"
                  >
                    <Globe size={14} strokeWidth={2} />
                    {t("parentPortal")}
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => {
                  setOpen(!open);
                }}
                aria-label="Open menu"
              >
                {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
              </Button>
              <Button variant="outline" size="sm" className="md:hidden" asChild>
                <a
                  href="https://racinesgbugesera.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-xs font-medium flex items-center gap-1.5"
                >
                  <Globe size={14} strokeWidth={2} />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-line bg-white">
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    navigate(item.to);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full text-left text-sm font-medium py-2 transition-colors hover:text-brand-main",
                    isActive(item.to) ? "text-brand-main" : "text-brand-dark"
                  )}
                >
                  {t(item.key)}
                </button>
              ))}
              <div className="pt-2 border-t border-line/50">
                <button
                  onClick={handleLangChange}
                  className="w-full text-left text-sm font-medium py-2 flex items-center justify-between"
                >
                  <span>{isEn ? t("btnToggleFr") : t("btnToggleEn")}</span>
                  <Globe size={16} strokeWidth={2} />
                </button>
                <a
                  href="https://racinesgbugesera.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block w-full text-left text-sm font-medium py-2 text-brand-main"
                >
                  {t("parentPortal")}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="md:hidden" onClick={() => setOpen(false)} />
    </>
  );
}

export function ContactBar() {
  const { t } = useTranslation();

  return (
    <div className="bg-brand-dark text-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-1.5">
          <Phone size={14} strokeWidth={2} className="text-brand-accent" />
          <span>{t("contactPhone")}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Mail size={14} strokeWidth={2} className="text-brand-accent" />
          <span>{t("contactEmail")}</span>
        </div>
        <div className="flex items-center gap-1.5 text-brand-accent/90">
          <MapPin size={14} strokeWidth={2} />
          <span>{t("location")}</span>
        </div>
      </div>
    </div>
  );
}

export function LanguageToggle() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === "en";

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => i18n.changeLanguage(isEn ? "fr" : "en")}
      aria-label={t("langToggleAria")}
    >
      <Globe size={16} strokeWidth={2} className="mr-1.5" />
      {isEn ? t("btnToggleFr") : t("btnToggleEn")}
    </Button>
  );
}

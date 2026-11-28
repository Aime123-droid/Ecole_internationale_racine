"use client";

import * as React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import {
  Star,
  School,
  BookOpen,
  Building2,
  GraduationCap,
  Users,
  Trophy,
  MapPin,
  Phone,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const statItems = [
  { labelKey: "homeWhy1Title", value: "#1", descKey: "homeWhy1Desc", icon: Trophy },
  { labelKey: "homeWhy2Title", value: "Creche→P6", descKey: "homeWhy2Desc", icon: School },
  { labelKey: "homeWhy3Title", value: "Modern", descKey: "homeWhy3Desc", icon: Building2 },
];

export function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-brand-light text-brand-dark">
      <Navbar />
      <ContactBar />

      {/* Hero */}
      <section className="relative pt-20 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-medium uppercase tracking-wider mb-6">
            <Star size={14} strokeWidth={2} className="text-brand-accent" />
            {t("ranking")}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            {t("homeHeroTitle")}
          </h1>
          <p className="text-lg md:text-xl text-brand-light/90 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("homeHeroSub")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/admissions">
                {t("btnApply")} <ArrowRight size={18} strokeWidth={2} />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-brand-dark" asChild>
              <a
                href="https://racinesgbugesera.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("parentPortal")} <ExternalLink size={16} strokeWidth={2} />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {statItems.map((item) => (
              <div
                key={item.labelKey}
                className="flex items-center gap-4 p-6 rounded-xl bg-brand-light border border-line"
              >
                <div className="p-3 rounded-xl bg-white shadow-sm text-brand-main">
                  <item.icon size={26} strokeWidth={2} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-brand-dark">{item.value}</div>
                  <div className="text-sm text-brand-dark/70">{t(item.descKey)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us / Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <SectionTitle titleKey="homeWhyTitle" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<School size={32} strokeWidth={2} />}
              titleKey="homeWhy1Title"
              descKey="homeWhy1Desc"
            />
            <FeatureCard
              icon={<BookOpen size={32} strokeWidth={2} />}
              titleKey="homeWhy2Title"
              descKey="homeWhy2Desc"
            />
            <FeatureCard
              icon={<Building2 size={32} strokeWidth={2} />}
              titleKey="homeWhy3Title"
              descKey="homeWhy3Desc"
            />
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-center lg:text-left mb-8">
                <SectionTitle titleKey="homeAboutTitle" className="text-left" />
              </div>
              <p className="text-brand-dark/80 leading-relaxed mb-6">
                {t("homeAboutDesc")}
              </p>
              <p className="text-brand-dark/80 leading-relaxed mb-8">
                {t("aboutDesc3")}
              </p>
              <div className="flex gap-3">
                <Button asChild>
                  <Link to="/about">{t("btnLearnMore")}</Link>
                </Button>
                <Button variant="outline" className="text-brand-dark border-brand-dark/30 hover:border-brand-main hover:text-brand-main">
                  {t("contactVisit")}
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-line aspect-[4/3] bg-brand-main">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80"
                  alt="School campus"
                  className="object-cover w-full h-full opacity-90"
                />
                <div className="absolute inset-0 bg-brand-dark/40" />
                <div className="absolute bottom-6 left-6">
                  <div className="p-4 rounded-xl bg-white/90 backdrop-blur shadow-sm">
                    <div className="flex items-center gap-2 text-brand-dark font-bold text-lg">
                      <MapPin size={20} strokeWidth={2} className="text-brand-main" />
                      {t("location")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions preview + portal */}
      <section className="py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="text-center lg:text-left mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
                  {t("homeAdmissionsTitle")}
                </h2>
                <p className="mt-2 text-brand-main font-medium text-sm tracking-wide uppercase">
                  {t("admissions")}
                </p>
              </div>
              <p className="text-brand-dark/80 leading-relaxed mb-8">
                {t("homeAdmissionsDesc")}
              </p>
              <div className="space-y-3">
                <PortalLink
                  label={t("parentPortal")}
                  url={t("portalUrlText")}
                  desc={t("portalDesc")}
                />
                <Button size="lg" className="w-full" asChild>
                  <Link to="/admissions">{t("btnApply")} <ArrowRight size={18} strokeWidth={2} /></Link>
                </Button>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-line aspect-[4/3] bg-gradient-to-br from-brand-dark to-brand-main p-8 text-white">
                <div className="flex items-center gap-2 mb-6">
                  <GraduationCap size={24} strokeWidth={2} className="text-brand-accent" />
                  <span className="font-bold">{t("admissions")}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Users size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-xl font-bold">Open</div>
                    <div className="text-sm opacity-90">Admissions Open</div>
                  </div>
                </div>
                <div className="mt-8 flex items-center gap-2 text-sm opacity-90">
                  <Phone size={16} strokeWidth={2} />
                  <span>{t("contactPhone")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities preview */}
      <section className="py-20 bg-brand-light border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
              {t("navFacilities")}
            </h2>
            <p className="mt-2 text-brand-main font-medium text-sm tracking-wide uppercase">
              {t("facilitiesSub")}
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <FacilityChip label="IT lab" />
            <FacilityChip label="Library" />
            <FacilityChip label="Playgrounds" />
            <FacilityChip label="Dining area" />
            <FacilityChip label="School buses" />
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" asChild>
              <Link to="/facilities">{t("btnLearnMore")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* News preview */}
      <section className="py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
                {t("navNews")}
              </h2>
              <p className="mt-2 text-brand-main font-medium text-sm tracking-wide uppercase">
                {t("newsSub")}
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/news">{t("btnViewAll")}</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <NewsCard
              titleKey="news1Title"
              date="January 8, 2026"
              descKey="news1Desc"
            />
            <NewsCard
              titleKey="news2Title"
              date="March 15, 2026"
              descKey="news2Desc"
            />
            <NewsCard
              titleKey="news3Title"
              date="May 2, 2026"
              descKey="news3Desc"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("homeContactTitle")}</h2>
          <p className="text-brand-light/90 mb-10 leading-relaxed">
            {t("homeContactDesc")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/250788441241?text=${encodeURIComponent("Hello Ecole Internationale La Racine, I would like to make an inquiry.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-accent text-brand-dark px-6 py-3 rounded-lg font-medium hover:bg-yellow-400 transition-colors"
            >
              <Phone size={20} strokeWidth={2} />
              {t("contactWhatsApp")}
            </a>
            <Button variant="ghost" size="lg" className="border-white/20 text-white hover:bg-white/10" asChild>
              <Link to="/contact">{t("btnLearnMore")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
}

function FeatureCard({ icon, titleKey, descKey }: FeatureCardProps) {
  const { t } = useTranslation();
  return (
    <div className="p-8 rounded-xl border border-line bg-white hover:shadow-lg transition-shadow">
      <div className="w-14 h-14 rounded-xl bg-brand-light flex items-center justify-center text-brand-main mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-brand-dark mb-3">{t(titleKey)}</h3>
      <p className="text-brand-dark/70 leading-relaxed">{t(descKey)}</p>
    </div>
  );
}

interface PortalLinkProps {
  label: string;
  url: string;
  desc: string;
}

function PortalLink({ label, url, desc }: PortalLinkProps) {
  return (
    <a
      href={`https://${url}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-4 rounded-xl border border-brand-main/20 bg-brand-light/50 hover:bg-brand-light/80 transition-colors group"
    >
      <div>
        <div className="font-bold text-brand-dark">{label}</div>
        <div className="text-xs text-brand-dark/60 mt-1">{desc}</div>
      </div>
      <div className="text-xs font-bold text-brand-main group-hover:text-brand-dark">
        {url}
        <ExternalLink size={14} strokeWidth={2} className="ml-1 inline" />
      </div>
    </a>
  );
}

interface FacilityChipProps {
  label: string;
}

function FacilityChip({ label }: FacilityChipProps) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line text-brand-dark/80 text-sm font-medium shadow-sm">
      <Building2 size={16} strokeWidth={2} />
      {label}
    </span>
  );
}

interface NewsCardProps {
  titleKey: string;
  date: string;
  descKey: string;
}

function NewsCard({ titleKey, date, descKey }: NewsCardProps) {
  const { t } = useTranslation();
  return (
    <div className="p-6 rounded-xl border border-line bg-white hover:shadow-lg transition-shadow">
      <div className="text-xs text-brand-main font-medium uppercase mb-2">{date}</div>
      <h3 className="text-lg font-bold text-brand-dark mb-3">{t(titleKey)}</h3>
      <p className="text-brand-dark/70 leading-relaxed mb-4 line-clamp-2">
        {t(descKey)}
      </p>
      <Button variant="ghost" size="sm" className="w-auto">
        {t("btnReadMore")} <ArrowRight size={14} strokeWidth={2} className="ml-1" />
      </Button>
    </div>
  );
}

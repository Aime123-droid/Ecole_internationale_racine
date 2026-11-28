"use client";

import * as React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionTitle, Breadcrumb } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import {
  Target,
  Users,
  Shield,
  MapPin,
} from "lucide-react";

export function About() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white text-brand-dark">
      <Navbar />
      <ContactBar />

      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Breadcrumb label={t("navAbout")} />
            <SectionTitle titleKey="aboutTitle" />
          </div>

          <div className="space-y-16">
            <div className="space-y-6">
              <p className="text-brand-dark/90 leading-relaxed text-lg">
                {t("aboutDesc1")}
              </p>
              <p className="text-brand-dark/90 leading-relaxed text-lg">
                {t("aboutDesc2")}
              </p>
              <p className="text-brand-dark/90 leading-relaxed text-lg">
                {t("aboutDesc3")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <ValueCard
                  icon={<Target size={32} strokeWidth={2} />}
                  title={t("aboutMissionTitle")}
                  desc={t("aboutMission")}
                />
                <ValueCard
                  icon={<Users size={32} strokeWidth={2} />}
                  title={t("aboutVisionTitle")}
                  desc={t("aboutVision")}
                />
              </div>
              <div className="space-y-8">
                <ValueCard
                  icon={<Shield size={32} strokeWidth={2} />}
                  title={t("aboutValuesTitle")}
                  desc={t("aboutValue1")}
                />
                <ValueCard
                  icon={<MapPin size={32} strokeWidth={2} />}
                  title={t("aboutValue2")}
                  desc={t("aboutValue3")}
                />
              </div>
            </div>
          </div>

          <div className="mt-20 rounded-2xl bg-brand-dark p-10 md:p-16 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("schoolNameShort")}
            </h2>
            <p className="text-brand-light/90 mb-8 max-w-xl mx-auto leading-relaxed">
              {t("aboutDesc1")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">{t("contactVisit")}</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-dark" asChild>
                <Link to="/admissions">{t("btnApply")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function ValueCard({ icon, title, desc }: ValueCardProps) {
  return (
    <div className="p-6 rounded-xl border border-line bg-brand-light/30">
      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-brand-main mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-brand-dark mb-2">{title}</h3>
      <p className="text-brand-dark/70 leading-relaxed">{desc}</p>
    </div>
  );
}

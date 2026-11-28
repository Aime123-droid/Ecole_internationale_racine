"use client";

import * as React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { SectionTitle, Breadcrumb } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import { WhatsAppInline } from "@/components/WhatsAppButton";
import { Phone, Mail, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export function Contact() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-brand-light text-brand-dark">
      <Navbar />
      <ContactBar />

      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Breadcrumb label={t("navContact")} />
            <SectionTitle titleKey="contactTitle" subtitleKey="contactSub" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <div className="order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-line shadow-lg aspect-[16/9] relative">
                <iframe
                  title="Ecole Internationale La Racine location"
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyDUMMY&query=Ecole+Internationale+La+Racine,Nyamata,Bugesera,Rwanda"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
              <p className="mt-4 text-center text-brand-dark/60 text-sm">
                {t("contactMapTitle")} — Nyamata, Bugesera, Rwanda
              </p>
            </div>

            {/* Contact details */}
            <div className="order-1 lg:order-2 space-y-8">
              <ContactCard
                icon={<MapPin size={22} strokeWidth={2} />}
                title={t("contactLabelAddress")}
                value={t("contactAddress")}
              />
              <ContactCard
                icon={<Phone size={22} strokeWidth={2} />}
                title={t("contactLabelPhone")}
                value="+250 788 441 241"
                href="tel:+250788441241"
              />
              <ContactCard
                icon={<Mail size={22} strokeWidth={2} />}
                title={t("contactLabelEmail")}
                value="contact.laracine.nyamata@gmail.com"
                href="mailto:contact.laracine.nyamata@gmail.com"
              />

              <div className="rounded-2xl border border-line bg-brand-main p-8 text-white">
                <h3 className="text-xl font-bold mb-3">{t("schoolNameShort")}</h3>
                <p className="text-brand-light/90 mb-6 leading-relaxed">
                  {t("homeContactDesc")}
                </p>
                <div className="space-y-3">
                  <WhatsAppInline />
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-dark w-full" asChild>
                    <Link to="/admissions">{t("btnApply")} <ArrowRight size={18} strokeWidth={2} /></Link>
                  </Button>
                </div>
                <div className="mt-6 flex gap-3 text-brand-light/70">
                  <a href="https://racinesgbugesera.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    {t("portalUrlText")}
                    <ExternalLink size={16} strokeWidth={2} className="ml-1 inline" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}

function ContactCard({ icon, title, value, href }: ContactCardProps) {
  return (
    <a
      href={href}
      className={href ? "hover:bg-brand-main/5 transition-colors" : undefined}
    >
    <div className="flex items-start gap-4 p-6 rounded-xl border border-line bg-white">
      <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center text-brand-main shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-sm text-brand-main font-medium uppercase">{title}</div>
        <div className="text-brand-dark font-medium leading-relaxed">{value}</div>
      </div>
    </div>
    </a>
  );
}

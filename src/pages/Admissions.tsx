import { useTranslation } from "react-i18next";
import { SectionTitle, Breadcrumb } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import { WhatsAppInline } from "@/components/WhatsAppButton";
import { Link } from "react-router-dom";
import {
  FileText,
  Calendar,
  Check,
  Globe,
  Mail,
  Phone,
  ArrowRight,
  School as SchoolIcon,
} from "lucide-react";

export function Admissions() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white text-brand-dark">
      <Navbar />
      <ContactBar />

      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Breadcrumb label={t("navAdmissions")} />
            <SectionTitle titleKey="admissionsTitle" subtitleKey="admissionsSub" />
            <p className="mt-6 text-brand-dark/80 leading-relaxed max-w-2xl mx-auto">
              {t("admissionsDesc")}
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-brand-dark mb-8 text-center">
              {t("admissionsStepsTitle")}
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { num: "01", title: t("admissionsStep1"), icon: FileText },
                { num: "02", title: t("admissionsStep2"), icon: Calendar },
                { num: "03", title: t("admissionsStep3"), icon: Check },
                { num: "04", title: t("admissionsStep4"), icon: Mail },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="text-center">
                    <div className="w-10 h-10 rounded-full bg-brand-main text-white flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                      {step.num}
                    </div>
                    <Icon size={24} strokeWidth={2} className="mx-auto mb-3 text-brand-main" />
                    <p className="text-brand-dark/80 text-sm leading-relaxed">
                      {step.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-brand-dark">{t("feesTitle")}</h3>
              <p className="text-brand-dark/70 leading-relaxed">
                {t("feesNote")}
              </p>
              <div className="space-y-4">
                {[
                  { label: t("feesCreche"), icon: <Calendar size={18} strokeWidth={2} /> },
                  { label: t("feesNursery"), icon: <SchoolIcon size={18} strokeWidth={2} /> },
                  { label: t("feesPrimary"), icon: <Globe size={18} strokeWidth={2} /> },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl border border-line bg-brand-light/30">
                    <div className="w-8 h-8 rounded bg-brand-main flex items-center justify-center text-white text-xs">
                      {item.icon}
                    </div>
                    <span className="text-brand-dark font-medium">{item.label}</span>
                    <span className="ml-auto text-brand-main font-medium">{t("feesPerTerm")}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-brand-dark/60 mt-4">
                Contact the office for the current fee schedule.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-brand-main p-8 text-white">
              <h3 className="text-xl font-bold mb-3">{t("contactAdmissions")}</h3>
              <p className="text-brand-light/90 mb-6 leading-relaxed">
                Ready to enrol? Reach out to our admissions team.
              </p>
              <div className="space-y-3">
                <ContactRow
                  icon={<Phone size={18} strokeWidth={2} />}
                  label={t("contactLabelPhone")}
                  value="+250 788 441 241"
                  href="tel:+250788441241"
                />
                <ContactRow
                  icon={<Mail size={18} strokeWidth={2} />}
                  label={t("contactLabelEmail")}
                  value="contact.laracine.nyamata@gmail.com"
                  href="mailto:contact.laracine.nyamata@gmail.com"
                />
              </div>
              <div className="mt-6">
                <WhatsAppInline />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-brand-light p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-brand-main shrink-0">
                <Globe size={30} strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-brand-dark">{t("portalTitle")}</h3>
                <p className="text-brand-dark/70 leading-relaxed">
                  {t("portalDesc")}
                </p>
              </div>
              <div className="ml-auto">
                <a
                  href="https://racinesgbugesera.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-main text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-dark transition-colors"
                >
                  {t("portalLink")} <ArrowRight size={18} strokeWidth={2} />
                </a>
                <p className="mt-2 text-xs text-brand-dark/60 text-center">
                  {t("portalUrlText")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ContactRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

function ContactRow({ icon, label, value, href }: ContactRowProps) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 p-3 rounded-lg border border-brand-main/20 hover:bg-brand-main/5 transition-colors"
    >
      <div className="w-8 h-8 rounded bg-brand-main flex items-center justify-center text-white text-xs">
        {icon}
      </div>
      <div>
        <div className="text-xs text-brand-main font-medium uppercase">{label}</div>
        <div className="text-sm font-medium text-brand-dark">{value}</div>
      </div>
    </a>
  );
}

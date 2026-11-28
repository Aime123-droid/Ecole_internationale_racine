import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { SectionTitle, Breadcrumb } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import { School, BookOpen, Globe, Languages } from "lucide-react";
import { Link } from "react-router-dom";

const levels = [
  {
    key: "academicsLevel1",
    descKey: "academicsLevel1Desc",
    ages: "3 months - 3 years",
    icon: School,
  },
  {
    key: "academicsLevel2",
    descKey: "academicsLevel2Desc",
    ages: "3 - 5 years",
    icon: BookOpen,
  },
  {
    key: "academicsLevel3",
    descKey: "academicsLevel3Desc",
    ages: "Grades 1 - 6",
    icon: Globe,
  },
];

export function Academics() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-brand-light text-brand-dark">
      <Navbar />
      <ContactBar />

      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Breadcrumb label={t("navAcademics")} />
            <SectionTitle titleKey="academicsTitle" subtitleKey="academicsSub" />
            <p className="mt-6 text-brand-dark/80 leading-relaxed max-w-2xl mx-auto">
              {t("academicsDesc")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {levels.map((level) => {
              const Icon = level.icon;
              return (
                <div
                  key={level.key}
                  className="p-8 rounded-2xl border border-line bg-white hover:shadow-xl transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-main flex items-center justify-center text-white mb-6">
                    <Icon size={28} strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-brand-dark mb-2">
                    {t(level.key)}
                  </h3>
                  <div className="text-xs text-brand-main font-medium uppercase mb-3">
                    {level.ages}
                  </div>
                  <p className="text-brand-dark/70 leading-relaxed">
                    {t(level.descKey)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 rounded-2xl border border-line bg-white p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="w-16 h-16 rounded-xl bg-brand-light flex items-center justify-center text-brand-main shrink-0">
                <Languages size={30} strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-brand-dark mb-2">
                  {t("academicsLangTitle")}
                </h3>
                <p className="text-brand-dark/70 leading-relaxed">
                  {t("academicsLangDesc")}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Button asChild>
              <Link to="/admissions">{t("btnApply")} <span className="ml-2">→</span></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

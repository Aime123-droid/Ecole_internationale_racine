import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { SectionTitle, Breadcrumb } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import { Calendar, ArrowRight } from "lucide-react";

const news = [
  {
    titleKey: "news1Title",
    date: "January 8, 2026",
    descKey: "news1Desc",
  },
  {
    titleKey: "news2Title",
    date: "March 15, 2026",
    descKey: "news2Desc",
  },
  {
    titleKey: "news3Title",
    date: "May 2, 2026",
    descKey: "news3Desc",
  },
];

export function News() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white text-brand-dark">
      <Navbar />
      <ContactBar />

      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Breadcrumb label={t("navNews")} />
            <SectionTitle titleKey="newsTitle" subtitleKey="newsSub" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item) => (
              <article
                key={item.titleKey}
                className="p-6 rounded-2xl border border-line bg-white hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-2 text-xs text-brand-main font-medium uppercase mb-4">
                  <Calendar size={14} strokeWidth={2} />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">
                  {t(item.titleKey)}
                </h3>
                <p className="text-brand-dark/70 leading-relaxed mb-6 line-clamp-3">
                  {t(item.descKey)}
                </p>
                <Button variant="ghost" size="sm" className="w-auto">
                  {t("btnReadMore")} <ArrowRight size={14} strokeWidth={2} className="ml-1" />
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

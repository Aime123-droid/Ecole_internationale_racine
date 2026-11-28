import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { SectionTitle, Breadcrumb } from "@/components/SectionTitle";
import { Navbar, ContactBar } from "@/components/Navbar";
import { Laptop, Book, Sparkles, Utensils, Bus } from "lucide-react";

const facilities = [
  { key: "facilityItLab", descKey: "facilityItLabDesc", icon: Laptop },
  { key: "facilityLibrary", descKey: "facilityLibraryDesc", icon: Book },
  { key: "facilityPlaygrounds", descKey: "facilityPlaygroundsDesc", icon: Sparkles },
  { key: "facilityDining", descKey: "facilityDiningDesc", icon: Utensils },
  { key: "facilityBuses", descKey: "facilityBusesDesc", icon: Bus },
];

export function Facilities() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-brand-light text-brand-dark">
      <Navbar />
      <ContactBar />

      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Breadcrumb label={t("navFacilities")} />
            <SectionTitle titleKey="facilitiesTitle" subtitleKey="facilitiesSub" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {facilities.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.key} className="p-8 rounded-2xl border border-line bg-white hover:shadow-xl transition-shadow group">
                  <div className="w-16 h-16 rounded-xl bg-brand-main flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={30} strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-brand-dark mb-3">
                    {t(f.key)}
                  </h3>
                  <p className="text-brand-dark/70 leading-relaxed">
                    {t(f.descKey)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Button variant="outline" asChild>
              <Button asChild>
                <a href="tel:+250788441241">Book a campus tour</a>
              </Button>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, Backpack, CheckCircle2, Shirt, ShoppingBag, Sparkles } from "lucide-react";
import { Navbar, ContactBar } from "@/components/Navbar";

const items = [
  { title: "School uniform", detail: "Everyday uniform options for school days.", icon: Shirt, tag: "Daily essentials" },
  { title: "Sportswear", detail: "Comfortable kit for physical education and sports activities.", icon: Sparkles, tag: "Active days" },
  { title: "School bag", detail: "A practical bag for books and learning materials.", icon: Backpack, tag: "Student favourite" },
  { title: "Learning essentials", detail: "Ask the school about the required stationery and class supplies.", icon: ShoppingBag, tag: "Ready to learn" },
];

export function SchoolGear() {
  const message = encodeURIComponent("Hello Ecole Internationale La Racine, I would like information about school gear, available sizes, prices and how to order.");
  return <div className="min-h-screen bg-[#f5f8fc] text-[#0b2545]"><Navbar/><ContactBar/>
    <section className="racine-page-hero px-4 py-16 md:py-24"><div className="relative z-10 mx-auto max-w-5xl"><span className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em]">La Racine school shop</span><h1 className="mb-5 text-4xl font-extrabold md:text-6xl">School Gear</h1><p className="max-w-2xl text-lg leading-relaxed text-white/85">Get ready for every school day with the essentials students need to learn, play and belong.</p><a className="racine-primary-btn mt-8" href={`https://wa.me/250788441241?text=${message}`}>Ask about school gear <ArrowRight size={18}/></a></div></section>
    <main className="mx-auto max-w-6xl px-4 py-14 md:py-20"><div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-widest text-[#0e4d92]">Student essentials</p><h2 className="mt-2 text-3xl font-extrabold">Everything for the school journey</h2></div><p className="max-w-md text-sm leading-relaxed text-slate-600">Contact the school to confirm available products, sizes, current prices and collection arrangements.</p></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map(({title,detail,icon:Icon,tag})=><article className="racine-feature-card" key={title}><div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f1fa] text-[#0e4d92]"><Icon size={28}/></div><span className="text-xs font-bold uppercase tracking-wider text-[#b77712]">{tag}</span><h3 className="mt-2 text-xl font-bold">{title}</h3><p className="mt-3 min-h-16 text-sm leading-relaxed text-slate-600">{detail}</p><a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0e4d92]" href={`https://wa.me/250788441241?text=${encodeURIComponent("Hello, I am interested in: "+title+". Please share availability, sizes and prices.")}`}>Enquire now <ArrowRight size={16}/></a></article>)}</div>
      <section className="mt-12 rounded-2xl bg-[#0b2545] p-7 text-white md:flex md:items-center md:justify-between md:p-10"><div><h2 className="text-2xl font-bold">Need help choosing the right gear?</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">Our school team can confirm the official uniform requirements and guide you on sizes and availability.</p></div><a className="racine-primary-btn mt-6 shrink-0 md:mt-0" href={`https://wa.me/250788441241?text=${message}`}>Contact the school <ArrowRight size={18}/></a></section>
      <div className="mt-8 text-center"><Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0e4d92]"><CheckCircle2 size={17}/> Back to school home</Link></div>
    </main>
  </div>;
}

import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, GraduationCap, Mail, Phone } from "lucide-react";
import { Navbar, ContactBar } from "@/components/Navbar";

const admissionsEmail = "contact.laracine.nyamata@gmail.com";

export function Apply() {
  const [sent, setSent] = useState(false);
  const [student, setStudent] = useState({ name: "", birthDate: "", level: "Creche", previousSchool: "", guardian: "", phone: "", email: "", message: "" });

  function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      "NEW ADMISSIONS ENQUIRY — ECOLE INTERNATIONALE LA RACINE",
      `Student name: ${student.name}`,
      `Date of birth: ${student.birthDate}`,
      `Applying for: ${student.level}`,
      `Previous school: ${student.previousSchool || "Not provided"}`,
      `Parent/guardian: ${student.guardian}`,
      `Phone: ${student.phone}`,
      `Email: ${student.email}`,
      `Additional information: ${student.message || "None"}`,
    ].join("\n");
    window.location.href = `mailto:${admissionsEmail}?subject=${encodeURIComponent("New student application enquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return <div className="min-h-screen bg-[#f5f8fc] text-[#0b2545]">
    <Navbar /><ContactBar />
    <section className="racine-page-hero px-4 py-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-5xl">
        <Link to="/admissions" className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"><ArrowLeft size={16}/> Admissions information</Link>
        <div className="max-w-3xl">
          <span className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em]">Start your journey</span>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight md:text-6xl">Apply to La Racine</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">Take the first step towards a bilingual education built on Excellence, Responsibility and Integrity. Complete the enquiry form and our admissions team will guide you through the next steps.</p>
        </div>
      </div>
    </section>
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_320px] lg:py-16">
      <section className="racine-panel p-6 md:p-9">
        <div className="mb-8 flex items-start gap-4">
          <div className="rounded-xl bg-[#e8f1fa] p-3 text-[#0e4d92]"><FileText size={25}/></div>
          <div><h2 className="text-2xl font-bold">Student application enquiry</h2><p className="mt-1 text-sm text-slate-600">Fields marked * are required. This form prepares an email to the school.</p></div>
        </div>
        <form onSubmit={submitApplication} className="space-y-6">
          <div><h3 className="mb-4 font-bold text-[#0e4d92]">1. Student information</h3><div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Student full name *<input required className="racine-field mt-2" value={student.name} onChange={e=>setStudent({...student,name:e.target.value})} placeholder="Enter student's full name"/></label>
            <label className="text-sm font-semibold">Date of birth *<input required type="date" className="racine-field mt-2" value={student.birthDate} onChange={e=>setStudent({...student,birthDate:e.target.value})}/></label>
            <label className="text-sm font-semibold">Class / level applying for *<select required className="racine-field mt-2" value={student.level} onChange={e=>setStudent({...student,level:e.target.value})}><option>Creche</option><option>Nursery</option><option>Kindergarten</option><option>Primary 1</option><option>Primary 2</option><option>Primary 3</option><option>Primary 4</option><option>Primary 5</option><option>Primary 6</option></select></label>
            <label className="text-sm font-semibold">Previous school (if any)<input className="racine-field mt-2" value={student.previousSchool} onChange={e=>setStudent({...student,previousSchool:e.target.value})} placeholder="Previous school name"/></label>
          </div></div>
          <div className="border-t border-slate-100 pt-6"><h3 className="mb-4 font-bold text-[#0e4d92]">2. Parent / guardian details</h3><div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Parent / guardian full name *<input required className="racine-field mt-2" value={student.guardian} onChange={e=>setStudent({...student,guardian:e.target.value})} placeholder="Your full name"/></label>
            <label className="text-sm font-semibold">Phone / WhatsApp number *<input required type="tel" className="racine-field mt-2" value={student.phone} onChange={e=>setStudent({...student,phone:e.target.value})} placeholder="+250 ..."/></label>
            <label className="text-sm font-semibold sm:col-span-2">Email address *<input required type="email" className="racine-field mt-2" value={student.email} onChange={e=>setStudent({...student,email:e.target.value})} placeholder="you@example.com"/></label>
          </div></div>
          <label className="block text-sm font-semibold">Additional information<textarea rows={4} className="racine-field mt-2" value={student.message} onChange={e=>setStudent({...student,message:e.target.value})} placeholder="Tell us anything the admissions team should know"/></label>
          <button type="submit" className="racine-primary-btn w-full sm:w-auto">Send application enquiry <ArrowRight size={18}/></button>
          {sent && <p role="status" className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"><CheckCircle2 size={18} className="mt-0.5 shrink-0"/> Your email app should open with the enquiry details. Please send the email to complete your enquiry.</p>}
          <p className="text-xs leading-relaxed text-slate-500">This is an enquiry form, not a confirmed admission. Your email application is sent only after you review and send it from your email app.</p>
        </form>
      </section>
      <aside className="space-y-5">
        <div className="racine-panel p-6"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f1fa] text-[#0e4d92]"><GraduationCap size={26}/></div><h3 className="text-xl font-bold">What happens next?</h3><ol className="mt-5 space-y-4">{["Our admissions team reviews your enquiry","We contact you to arrange a visit or assessment","You receive guidance on documents and fees","Complete enrolment after an offer"].map((item,i)=><li className="flex gap-3 text-sm leading-relaxed text-slate-600" key={item}><span className="racine-step-number shrink-0">{i+1}</span>{item}</li>)}</ol></div>
        <div className="racine-panel space-y-3 p-6"><h3 className="font-bold">Need help?</h3><a className="flex items-center gap-2 text-sm text-[#0e4d92]" href="tel:+250788441241"><Phone size={17}/> +250 788 441 241</a><a className="flex items-center gap-2 break-all text-sm text-[#0e4d92]" href={`mailto:${admissionsEmail}`}><Mail size={17}/> {admissionsEmail}</a><Link to="/contact" className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-[#0e4d92]">Contact the school <ArrowRight size={16}/></Link></div>
      </aside>
    </main>
  </div>;
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Dumbbell, Activity, Users, Menu, Share2, Loader2, CheckCircle2 } from "lucide-react";
import { useState, useTransition } from "react";
import { submitTrialBooking } from "./actions";

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.56, delay, ease: [0.23, 1, 0.32, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [formState, setFormState] = useState<{ success?: boolean; message?: string; error?: string } | null>(null);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await submitTrialBooking(formData);
      setFormState(result);
      if (result.success) {
        (e.target as HTMLFormElement).reset();
      }
    });
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-carbon text-bone">
      {/* 1. Header */}
      <header className="absolute top-0 left-0 right-0 z-50 p-6 md:px-12 flex justify-between items-center bg-gradient-to-b from-carbon/80 to-transparent">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 border-[3px] border-reset-red rounded-full border-t-transparent -rotate-45" />
            <div className="w-[3px] h-4 bg-carbon absolute top-0" />
            <div className="w-[3px] h-2 bg-bone absolute top-1" />
          </div>
          <span className="font-barlow text-2xl font-bold tracking-wider text-bone">BODY REBOOT</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 font-barlow text-sm font-bold tracking-widest text-bone">
          <a href="#training" className="hover:text-reset-red transition-colors">TRAINING</a>
          <a href="#schedule" className="hover:text-reset-red transition-colors">HOURS</a>
          <a href="#membership" className="hover:text-reset-red transition-colors">MEMBERSHIP</a>
          <a href="#trial" className="bg-reset-red hover:bg-signal-pink text-bone px-6 py-2 transition-all duration-200 hover:-translate-y-[2px]">BOOK A TRIAL</a>
        </nav>
        
        <button className="md:hidden text-bone p-2 z-50 relative" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu />
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-carbon z-40 flex flex-col items-center justify-center gap-8 font-barlow text-3xl font-bold">
          <a href="#training" onClick={() => setIsMenuOpen(false)}>TRAINING</a>
          <a href="#schedule" onClick={() => setIsMenuOpen(false)}>HOURS</a>
          <a href="#membership" onClick={() => setIsMenuOpen(false)}>MEMBERSHIP</a>
          <a href="#trial" onClick={() => setIsMenuOpen(false)} className="text-reset-red">BOOK A TRIAL</a>
        </div>
      )}

      {/* 2. Hero */}
      <section className="relative min-h-[100svh] md:min-h-[820px] flex items-end pb-16 md:pb-24 px-6 md:px-12 pt-32">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" alt="Athlete training" className="w-full h-full object-cover object-right md:object-center grayscale opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/80 to-transparent" />
          <div className="absolute inset-0 bg-carbon/20" />
        </div>
        
        <div className="relative z-10 w-full max-w-4xl">
          <Reveal>
            <p className="font-barlow text-reset-red tracking-[0.15em] uppercase text-sm md:text-base font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-reset-red" /> Porvorim, Goa
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-barlow text-7xl md:text-[132px] font-black leading-[0.85] tracking-tighter mb-6 text-bone">
              RESET YOUR<br /><span className="text-reset-red">ROUTINE.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-manrope text-bone/80 text-lg md:text-xl max-w-md mb-8 leading-relaxed font-medium">
              Walk in with intent. Leave with momentum. A high-energy training space for those ready to build a sustainable rhythm.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <a href="#trial" className="group relative inline-flex items-center justify-center bg-reset-red text-bone font-barlow font-bold text-lg tracking-widest px-8 py-4 overflow-hidden transition-transform duration-200 hover:-translate-y-[2px] min-h-[52px]">
                <span className="absolute inset-0 bg-signal-pink translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]" />
                <span className="relative z-10 flex items-center gap-3">START YOUR REBOOT <ArrowRight size={20} /></span>
              </a>
              <span className="text-bone/60 font-manrope text-xs md:text-sm uppercase tracking-widest mt-4 sm:mt-0">Explore the signal</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Ticker */}
      <section className="bg-reset-red py-4 overflow-hidden border-y border-carbon/20 hidden md:block">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-4">
              <span className="font-barlow font-bold text-2xl tracking-widest text-bone">STRENGTH</span>
              <span className="w-2 h-2 bg-bone rounded-full" />
              <span className="font-barlow font-bold text-2xl tracking-widest text-bone">CONDITIONING</span>
              <span className="w-2 h-2 bg-bone rounded-full" />
              <span className="font-barlow font-bold text-2xl tracking-widest text-bone">COMMUNITY</span>
              <span className="w-2 h-2 bg-bone rounded-full" />
              <span className="font-barlow font-bold text-2xl tracking-widest text-bone">CONSISTENCY</span>
              <span className="w-2 h-2 bg-bone rounded-full" />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Method */}
      <section className="bg-bone text-carbon py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2.5fr] gap-12 md:gap-24">
          <Reveal>
            <h2 className="font-barlow text-lg font-bold tracking-widest text-reset-red mb-6 flex items-center gap-4">
              <span className="w-12 h-[2px] bg-reset-red" /> THE METHOD
            </h2>
            <p className="font-manrope text-base md:text-lg text-carbon/80 leading-relaxed max-w-sm">
              We don't do generic templates. We build functional athletes through disciplined movement and collective energy.
            </p>
          </Reveal>
          
          <div>
            <Reveal delay={0.1}>
              <h3 className="font-barlow text-5xl md:text-7xl lg:text-[84px] font-black leading-[0.9] tracking-tighter mb-12 text-carbon">
                WALK IN WITH INTENT.<br />
                <span className="text-reset-red">LEAVE WITH MOMENTUM.</span>
              </h3>
            </Reveal>
            
            <div className="grid sm:grid-cols-3 gap-8 border-t border-carbon/20 pt-8">
              {[
                { num: "01", title: "MAKE THE DECISION" },
                { num: "02", title: "PUT IN THE WORK" },
                { num: "03", title: "KEEP YOUR RHYTHM" }
              ].map((step, i) => (
                <Reveal key={step.num} delay={0.2 + i * 0.1}>
                  <div className="font-barlow">
                    <span className="text-reset-red text-xl font-bold block mb-1">{step.num}</span>
                    <span className="text-xl md:text-2xl font-bold tracking-wider text-carbon">{step.title}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Training */}
      <section id="training" className="bg-graphite py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <Reveal>
            <div className="relative h-[450px] md:h-[600px] overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" alt="Strength training" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.045] grayscale opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/20 to-transparent" />
              <h3 className="absolute bottom-8 left-8 font-barlow text-4xl md:text-5xl font-bold text-bone tracking-tighter">HOLD YOUR GROUND.</h3>
            </div>
          </Reveal>
          
          <div className="flex flex-col justify-center">
            {[
              { num: "01", title: "BUILD STRENGTH", desc: "Core lifts and resistance protocols to build functional power.", icon: Dumbbell },
              { num: "02", title: "MOVE WITH INTENT", desc: "High-intensity conditioning to maximize endurance and mobility.", icon: Activity },
              { num: "03", title: "FIND YOUR CREW", desc: "Train alongside people who push you to break your limits.", icon: Users }
            ].map((lane, i) => (
              <Reveal key={lane.num} delay={i * 0.1}>
                <div className="group relative border-b border-slate py-8 pl-8 cursor-pointer transition-all duration-200 hover:bg-slate/30 hover:translate-x-1">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-reset-red scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-200" />
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="flex items-center gap-5 mb-2">
                        <span className="font-barlow text-4xl md:text-5xl font-black text-transparent [-webkit-text-stroke:1px_var(--color-slate)] group-hover:[-webkit-text-stroke:1px_var(--color-reset-red)] transition-colors">{lane.num}</span>
                        <h4 className="font-barlow text-2xl md:text-[32px] font-bold tracking-wider text-bone">{lane.title}</h4>
                      </div>
                      <p className="font-manrope text-bone/60 max-w-sm ml-12 md:ml-16 text-sm md:text-base">{lane.desc}</p>
                    </div>
                    <lane.icon size={28} className="text-slate group-hover:text-bone transition-colors hidden sm:block" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Schedule */}
      <section id="schedule" className="bg-bone text-carbon py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
          <Reveal>
            <h2 className="font-barlow text-5xl md:text-6xl lg:text-[76px] font-black tracking-tighter mb-4 leading-[0.9] text-carbon">THE SIGNAL<br />TIMES</h2>
            <p className="font-manrope text-carbon/70 text-base max-w-xs mt-6 border-l-2 border-reset-red pl-4">
              Group session timings vary based on capacity. We'll match you to a suitable session during your trial.
            </p>
            <a href="#trial" className="inline-block mt-8 font-barlow font-bold tracking-widest text-reset-red hover:text-signal-pink text-sm uppercase">CHOOSE A TRIAL TIME &rarr;</a>
          </Reveal>
          
          <div className="flex flex-col">
            {[
              { days: "MONDAY–SATURDAY", hours: "5:30 AM – 11:00 PM", note: "Training floor open" },
              { days: "SUNDAY", hours: "7:00 AM – 1:00 PM", note: "Training floor open" },
              { days: "GROUP CLASSES", hours: "SHARED WEEKLY", note: "Ask the team for times" },
            ].map((row, i) => (
              <Reveal key={row.days} delay={i * 0.1}>
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-carbon/20 py-6 hover:bg-reset-red/5 hover:pl-2 transition-all duration-200 gap-2 md:gap-4">
                  <div className="font-barlow text-xl md:text-[28px] font-bold tracking-wider text-carbon md:w-1/3">{row.days}</div>
                  <div className="font-barlow text-xl md:text-[28px] font-bold text-reset-red md:w-1/3">{row.hours}</div>
                  <div className="font-manrope text-carbon/60 text-sm md:text-base font-medium md:w-1/3 md:text-right">{row.note}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Membership */}
      <section id="membership" className="bg-carbon py-20 md:py-28 px-6 md:px-12 border-t border-slate">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <h2 className="font-barlow text-5xl md:text-7xl font-black tracking-tighter text-bone">COMMITMENT</h2>
              <p className="font-manrope text-bone/60 max-w-sm md:text-right text-sm md:text-base">Packages are published for transparency. Please confirm availability with the team before payment.</p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { duration: "01 MONTH", price: "₹2,500", label: "Monthly reset" },
              { duration: "03 MONTHS", price: "₹6,000", label: "Build the rhythm" },
              { duration: "06 MONTHS", price: "₹10,000", label: "Stay in motion", recommended: true },
              { duration: "12 MONTHS", price: "₹16,000", label: "Own the long run" },
            ].map((pkg, i) => (
              <Reveal key={pkg.duration} delay={i * 0.1}>
                <div className="bg-graphite border border-[#F4F1EB]/15 p-8 relative group transition-transform duration-240 hover:-translate-y-2 flex flex-col h-full">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-reset-red scale-x-0 group-hover:scale-x-100 transition-transform duration-240 origin-left" />
                  <div className="flex justify-between items-start mb-8">
                    <p className="font-barlow text-reset-red font-bold tracking-widest uppercase text-xs">{pkg.label}</p>
                    {pkg.recommended && <span className="text-[10px] uppercase tracking-widest font-barlow bg-bone text-carbon px-2 py-1 font-bold">Recommended</span>}
                  </div>
                  <h3 className="font-barlow text-3xl font-black tracking-wider mb-1 text-bone">{pkg.duration}</h3>
                  <div className="font-manrope text-[28px] font-bold text-bone mb-8">{pkg.price}</div>
                  <a href="#trial" className="mt-auto inline-block border border-bone/20 text-bone/80 text-center py-3 font-barlow font-bold tracking-widest text-sm hover:bg-bone hover:text-carbon transition-colors">CONFIRM AT GYM</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Trial Booking */}
      <section id="trial" className="bg-reset-red py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-20 items-start">
          <Reveal>
            <div className="sticky top-32 text-bone">
              <h2 className="font-barlow text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[0.9]">BOOK YOUR<br />FREE TRIAL.</h2>
              <p className="font-manrope text-bone/90 text-lg max-w-sm mb-8 leading-relaxed">
                Drop your details. We'll reach out to slot you into the right session and show you the signal. No payment required today.
              </p>
              <div className="hidden md:block w-16 h-[2px] bg-bone/30" />
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="bg-carbon p-8 md:p-10 border border-bone/20 relative shadow-2xl">
              <form className="space-y-6 flex flex-col" onSubmit={handleFormSubmit}>
                {formState?.message && (
                  <div className="bg-bone/10 border border-bone/30 p-4 flex gap-3 items-start text-bone font-manrope text-sm mb-4">
                    <CheckCircle2 className="text-reset-red shrink-0" size={20} />
                    <p>{formState.message}</p>
                  </div>
                )}
                {formState?.error && (
                  <div className="bg-red-950/50 border border-red-500/50 p-4 flex gap-3 items-start text-bone font-manrope text-sm mb-4">
                    <p className="text-red-400 font-bold">Error:</p>
                    <p>{formState.error}</p>
                  </div>
                )}

                <div>
                  <label className="block font-barlow text-xs font-bold tracking-widest text-bone/60 mb-2 uppercase">Full Name</label>
                  <input type="text" name="name" required minLength={2} maxLength={120} disabled={isPending} className="w-full bg-[#F4F1EB]/10 border border-[#F4F1EB]/20 focus:border-reset-red outline-none px-4 py-3 font-manrope text-bone text-sm transition-colors disabled:opacity-50" />
                </div>
                <div>
                  <label className="block font-barlow text-xs font-bold tracking-widest text-bone/60 mb-2 uppercase">Phone Number</label>
                  <input type="tel" name="phone" required disabled={isPending} className="w-full bg-[#F4F1EB]/10 border border-[#F4F1EB]/20 focus:border-reset-red outline-none px-4 py-3 font-manrope text-bone text-sm transition-colors disabled:opacity-50" />
                </div>
                <div>
                  <label className="block font-barlow text-xs font-bold tracking-widest text-bone/60 mb-2 uppercase">Email Address</label>
                  <input type="email" name="email" required disabled={isPending} className="w-full bg-[#F4F1EB]/10 border border-[#F4F1EB]/20 focus:border-reset-red outline-none px-4 py-3 font-manrope text-bone text-sm transition-colors disabled:opacity-50" />
                </div>
                <div>
                  <label className="block font-barlow text-xs font-bold tracking-widest text-bone/60 mb-3 uppercase">Best Time To Train</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Morning', 'Afternoon', 'Evening', 'Flexible'].map(time => (
                      <label key={time} className="cursor-pointer group relative">
                        <input type="radio" name="preferredTime" value={time} required disabled={isPending} className="peer sr-only" />
                        <span className="block w-full text-center px-4 py-3 bg-[#F4F1EB]/5 border border-[#F4F1EB]/20 font-barlow font-bold tracking-wider text-sm text-bone peer-checked:bg-reset-red peer-checked:border-reset-red hover:border-reset-red transition-colors">
                          {time}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block font-barlow text-xs font-bold tracking-widest text-bone/60 mb-2 uppercase">Goal (Optional)</label>
                  <textarea name="goal" rows={3} maxLength={500} disabled={isPending} className="w-full bg-[#F4F1EB]/10 border border-[#F4F1EB]/20 focus:border-reset-red outline-none px-4 py-3 font-manrope text-bone text-sm transition-colors resize-none disabled:opacity-50" />
                </div>
                <button type="submit" disabled={isPending} className="w-full bg-reset-red text-bone font-barlow font-bold text-lg tracking-widest py-4 mt-2 hover:bg-signal-pink transition-colors flex items-center justify-center gap-2 group disabled:opacity-70 disabled:hover:bg-reset-red">
                  {isPending ? <Loader2 className="animate-spin" size={20} /> : "SEND TRIAL REQUEST"}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Community */}
      <section className="relative min-h-[500px] flex items-center py-24 overflow-hidden border-t border-carbon">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" alt="Community training" className="w-full h-full object-cover grayscale opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/80 to-transparent" />
          <div className="absolute inset-0 bg-carbon/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 text-left text-bone">
          <Reveal>
            <h2 className="font-barlow text-6xl md:text-8xl lg:text-[112px] font-black tracking-tighter mb-6 leading-[0.9]">BRING YOUR<br /><span className="text-reset-red">ENERGY.</span></h2>
            <p className="font-manrope text-bone/80 text-lg max-w-md mb-8">
              Join a collective of individuals pushing their limits. We set the standard, you bring the effort.
            </p>
            <a href="https://instagram.com/bodyreboot.gym" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-barlow text-xl font-bold tracking-widest border-b-2 border-reset-red pb-1 hover:text-reset-red transition-colors">
              <Share2 size={24} /> SEE THE FLOOR
            </a>
          </Reveal>
        </div>
      </section>

      {/* 10. Contact */}
      <section className="bg-carbon py-20 md:py-24 px-6 md:px-12 border-b border-slate">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <Reveal>
            <a href="tel:+917058802014" className="flex items-center gap-6 group">
              <div className="w-14 h-14 shrink-0 rounded-full border border-slate flex items-center justify-center group-hover:border-reset-red group-hover:bg-reset-red/10 transition-colors">
                <Phone size={20} className="text-bone group-hover:text-reset-red transition-colors" />
              </div>
              <div>
                <p className="font-barlow text-xs font-bold tracking-widest text-bone/50 mb-1 uppercase">Call Us</p>
                <p className="font-barlow text-3xl md:text-4xl font-bold tracking-wider text-bone group-hover:text-reset-red transition-colors">+91 70588 02014</p>
              </div>
            </a>
          </Reveal>
          
          <Reveal delay={0.1}>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="flex items-center gap-6 group">
              <div className="w-14 h-14 shrink-0 rounded-full border border-slate flex items-center justify-center group-hover:border-reset-red group-hover:bg-reset-red/10 transition-colors">
                <MapPin size={20} className="text-bone group-hover:text-reset-red transition-colors" />
              </div>
              <div>
                <p className="font-barlow text-xs font-bold tracking-widest text-bone/50 mb-1 uppercase">Location</p>
                <p className="font-barlow text-3xl md:text-4xl font-bold tracking-wider text-bone group-hover:text-reset-red transition-colors">PORVORIM, GOA</p>
              </div>
            </a>
          </Reveal>
        </div>
        
        <Reveal delay={0.2}>
          <div className="max-w-7xl mx-auto mt-16 flex gap-8">
            <a href="https://instagram.com/bodyreboot.gym" className="font-barlow text-sm font-bold tracking-widest text-bone/60 hover:text-reset-red transition-colors uppercase">Instagram</a>
            <a href="https://facebook.com/people/Body-Reboot/61589700119745/" className="font-barlow text-sm font-bold tracking-widest text-bone/60 hover:text-reset-red transition-colors uppercase">Facebook</a>
          </div>
        </Reveal>
      </section>

      {/* 11. Footer */}
      <footer className="bg-carbon py-12 px-6 md:px-12 text-center flex flex-col items-center">
        <div className="relative w-8 h-8 flex items-center justify-center mb-6 opacity-30">
          <div className="absolute inset-0 border-[3px] border-bone rounded-full border-t-transparent -rotate-45" />
          <div className="w-[3px] h-4 bg-carbon absolute top-0" />
          <div className="w-[3px] h-2 bg-bone absolute top-1" />
        </div>
        <p className="font-barlow text-xs font-bold text-bone/40 uppercase tracking-widest">BODY REBOOT • PORVORIM, GOA</p>
        <p className="font-manrope text-xs text-bone/20 mt-2">&copy; {new Date().getFullYear()} Body Reboot. All rights reserved.</p>
      </footer>

      {/* Styles for marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-[marquee_20s_linear_infinite] {
            animation: none !important;
            transform: none !important;
          }
          * {
            scroll-behavior: auto !important;
          }
        }
      `}} />
    </main>
  );
}

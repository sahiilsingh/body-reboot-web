"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Dumbbell, Activity, Users, Menu, Share2 } from "lucide-react";
import { useState } from "react";

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.56, delay, ease: [0.23, 1, 0.32, 1] }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* 1. Header */}
      <header className="absolute top-0 left-0 right-0 z-50 p-6 md:px-12 flex justify-between items-center">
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
        
        <button className="md:hidden text-bone p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu />
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-carbon z-40 flex flex-col items-center justify-center gap-8 font-barlow text-2xl font-bold">
          <a href="#training" onClick={() => setIsMenuOpen(false)}>TRAINING</a>
          <a href="#schedule" onClick={() => setIsMenuOpen(false)}>HOURS</a>
          <a href="#membership" onClick={() => setIsMenuOpen(false)}>MEMBERSHIP</a>
          <a href="#trial" onClick={() => setIsMenuOpen(false)} className="text-reset-red">BOOK A TRIAL</a>
        </div>
      )}

      {/* 2. Hero */}
      <section className="relative min-h-[790px] md:min-h-[820px] flex items-end pb-24 md:pb-32 px-6 md:px-12 pt-40">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" alt="Athlete training" className="w-full h-full object-cover object-right md:object-center grayscale opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/80 to-transparent" />
          <div className="absolute inset-0 bg-carbon/40" />
        </div>
        
        <div className="relative z-10 w-full max-w-4xl">
          <Reveal>
            <p className="font-barlow text-reset-red tracking-[0.15em] uppercase text-sm md:text-base font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-reset-red" /> Porvorim, Goa
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-barlow text-7xl md:text-[140px] font-black leading-[0.85] tracking-tighter mb-6">
              RESET YOUR<br /><span className="text-reset-red">ROUTINE.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-manrope text-bone/70 text-lg md:text-xl max-w-md mb-10 leading-relaxed">
              Walk in with intent. Leave with momentum. A high-energy training space for those ready to build a sustainable rhythm.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <a href="#trial" className="group relative inline-flex items-center justify-center bg-reset-red text-bone font-barlow font-bold text-lg tracking-widest px-8 py-4 overflow-hidden transition-transform duration-200 hover:-translate-y-[2px]">
                <span className="absolute inset-0 bg-signal-pink translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]" />
                <span className="relative z-10 flex items-center gap-3">START YOUR REBOOT <ArrowRight size={20} /></span>
              </a>
              <span className="text-bone/50 font-manrope text-sm uppercase tracking-widest">Explore the signal</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Ticker */}
      <section className="bg-reset-red py-4 overflow-hidden border-y border-reset-red/20">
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
      <section className="bg-bone text-carbon py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24">
          <Reveal>
            <h2 className="font-barlow text-xl font-bold tracking-widest text-reset-red mb-6 flex items-center gap-4">
              <span className="w-12 h-[2px] bg-reset-red" /> THE METHOD
            </h2>
            <p className="font-manrope text-lg text-carbon/80 leading-relaxed">
              We don't do generic templates. We build functional athletes through disciplined movement and collective energy.
            </p>
          </Reveal>
          
          <div>
            <Reveal delay={0.1}>
              <h3 className="font-barlow text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-16">
                WALK IN WITH INTENT.<br />
                <span className="text-reset-red">LEAVE WITH MOMENTUM.</span>
              </h3>
            </Reveal>
            
            <div className="grid sm:grid-cols-3 gap-8 border-t-2 border-carbon/10 pt-8">
              {[
                { num: "01", title: "MAKE THE DECISION" },
                { num: "02", title: "PUT IN THE WORK" },
                { num: "03", title: "KEEP YOUR RHYTHM" }
              ].map((step, i) => (
                <Reveal key={step.num} delay={0.2 + i * 0.1}>
                  <div className="font-barlow">
                    <span className="text-reset-red text-2xl font-bold block mb-2">{step.num}</span>
                    <span className="text-xl font-bold tracking-wider">{step.title}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Training */}
      <section id="training" className="bg-graphite py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16">
          <Reveal>
            <div className="relative h-[600px] overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" alt="Strength training" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.045] grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-transparent to-transparent" />
              <h3 className="absolute bottom-8 left-8 font-barlow text-5xl font-bold text-bone tracking-tighter">HOLD YOUR GROUND.</h3>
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
                      <div className="flex items-center gap-6 mb-2">
                        <span className="font-barlow text-5xl font-black text-transparent [-webkit-text-stroke:1px_var(--color-slate)] group-hover:[-webkit-text-stroke:1px_var(--color-reset-red)] transition-colors">{lane.num}</span>
                        <h4 className="font-barlow text-3xl font-bold tracking-wider">{lane.title}</h4>
                      </div>
                      <p className="font-manrope text-bone/60 max-w-sm ml-[4.5rem]">{lane.desc}</p>
                    </div>
                    <lane.icon size={32} className="text-slate group-hover:text-bone transition-colors" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Schedule */}
      <section id="schedule" className="bg-bone text-carbon py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-barlow text-6xl md:text-8xl font-black tracking-tighter mb-16 text-center">THE SIGNAL TIMES</h2>
          </Reveal>
          
          <div className="flex flex-col">
            {[
              { days: "MONDAY–SATURDAY", hours: "5:30 AM – 11:00 PM", note: "Training floor open" },
              { days: "SUNDAY", hours: "7:00 AM – 1:00 PM", note: "Training floor open" },
              { days: "GROUP CLASSES", hours: "SHARED WEEKLY", note: "Ask the team for times" },
            ].map((row, i) => (
              <Reveal key={row.days} delay={i * 0.1}>
                <div className="grid md:grid-cols-3 gap-4 md:gap-8 border-b-2 border-carbon/10 py-8 hover:bg-reset-red/5 hover:translate-x-1 transition-all duration-200">
                  <div className="font-barlow text-2xl font-bold tracking-wider">{row.days}</div>
                  <div className="font-barlow text-xl font-bold text-reset-red md:text-center">{row.hours}</div>
                  <div className="font-manrope text-carbon/60 md:text-right">{row.note}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.4}>
            <p className="text-center font-manrope text-sm text-carbon/60 mt-12 max-w-lg mx-auto">
              Group session timings vary based on capacity and training focus. We'll match you to a suitable session during your trial.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. Membership */}
      <section id="membership" className="bg-carbon py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <h2 className="font-barlow text-6xl md:text-8xl font-black tracking-tighter">COMMITMENT</h2>
              <p className="font-manrope text-bone/60 max-w-sm text-right">Packages are published for transparency. Please confirm availability with the team before payment.</p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { duration: "01 MONTH", price: "₹2,500", label: "Monthly reset" },
              { duration: "03 MONTHS", price: "₹6,000", label: "Build the rhythm" },
              { duration: "06 MONTHS", price: "₹10,000", label: "Stay in motion" },
              { duration: "12 MONTHS", price: "₹16,000", label: "Own the long run" },
            ].map((pkg, i) => (
              <Reveal key={pkg.duration} delay={i * 0.1}>
                <div className="bg-graphite p-8 relative group transition-transform duration-240 hover:-translate-y-2">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-reset-red scale-x-0 group-hover:scale-x-100 transition-transform duration-240 origin-left" />
                  <p className="font-barlow text-reset-red font-bold tracking-widest mb-16 uppercase text-sm">{pkg.label}</p>
                  <h3 className="font-barlow text-4xl font-black tracking-wider mb-2">{pkg.duration}</h3>
                  <div className="font-manrope text-xl text-bone/80 mb-8">{pkg.price}</div>
                  <p className="font-manrope text-sm text-bone/40">Confirm at gym</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Trial Booking */}
      <section id="trial" className="bg-reset-red py-24 md:py-32 px-6 md:px-12 text-carbon">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div>
              <h2 className="font-barlow text-6xl md:text-8xl font-black tracking-tighter mb-6">BOOK YOUR<br />FREE TRIAL.</h2>
              <p className="font-manrope text-xl font-medium max-w-md">
                Drop your details. We'll reach out to slot you into the right session and show you the signal. No payment required today.
              </p>
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="bg-carbon p-8 md:p-12 text-bone relative">
              {/* Form goes here, will implement next */}
              <form className="space-y-6" action={async (formData) => {
                const { submitTrialBooking } = await import('./actions');
                const result = await submitTrialBooking(formData);
                if (result.success) {
                  alert(result.message);
                } else {
                  alert(result.error);
                }
              }}>
                <div>
                  <label className="block font-barlow text-sm font-bold tracking-widest text-bone/60 mb-2 uppercase">Full Name</label>
                  <input type="text" name="name" required minLength={2} maxLength={120} className="w-full bg-transparent border-b-2 border-slate focus:border-reset-red outline-none py-3 font-manrope transition-colors" />
                </div>
                <div>
                  <label className="block font-barlow text-sm font-bold tracking-widest text-bone/60 mb-2 uppercase">Phone Number</label>
                  <input type="tel" name="phone" required className="w-full bg-transparent border-b-2 border-slate focus:border-reset-red outline-none py-3 font-manrope transition-colors" />
                </div>
                <div>
                  <label className="block font-barlow text-sm font-bold tracking-widest text-bone/60 mb-2 uppercase">Email Address</label>
                  <input type="email" name="email" required className="w-full bg-transparent border-b-2 border-slate focus:border-reset-red outline-none py-3 font-manrope transition-colors" />
                </div>
                <div>
                  <label className="block font-barlow text-sm font-bold tracking-widest text-bone/60 mb-4 uppercase">Best Time To Train</label>
                  <div className="flex flex-wrap gap-3">
                    {['Morning', 'Afternoon', 'Evening', 'Flexible'].map(time => (
                      <label key={time} className="cursor-pointer group">
                        <input type="radio" name="preferredTime" value={time} required className="peer sr-only" />
                        <span className="inline-block px-6 py-2 border-2 border-slate font-barlow font-bold tracking-wider text-sm peer-checked:border-reset-red peer-checked:text-reset-red hover:border-reset-red transition-colors">
                          {time}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block font-barlow text-sm font-bold tracking-widest text-bone/60 mb-2 uppercase">Goal (Optional)</label>
                  <textarea name="goal" rows={3} maxLength={500} className="w-full bg-transparent border-b-2 border-slate focus:border-reset-red outline-none py-3 font-manrope transition-colors resize-none" />
                </div>
                <button type="submit" className="w-full bg-reset-red text-bone font-barlow font-bold text-xl tracking-widest py-4 mt-4 hover:bg-signal-pink transition-colors">
                  SEND TRIAL REQUEST
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Community */}
      <section className="bg-reset-red relative py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" alt="Community training" className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-end text-right text-carbon">
          <Reveal>
            <h2 className="font-barlow text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-none">BRING YOUR<br />ENERGY.</h2>
            <a href="https://instagram.com/bodyreboot.gym" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-barlow text-2xl font-bold tracking-widest hover:text-bone transition-colors">
              <Share2 size={28} /> SEE THE FLOOR
            </a>
          </Reveal>
        </div>
      </section>

      {/* 10. Contact */}
      <section className="bg-carbon py-24 px-6 md:px-12 border-b border-slate">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <Reveal>
            <a href="tel:+917058802014" className="flex items-center gap-8 group">
              <div className="w-16 h-16 rounded-full border-2 border-slate flex items-center justify-center group-hover:border-reset-red group-hover:text-reset-red transition-colors">
                <Phone size={24} />
              </div>
              <div>
                <p className="font-barlow text-sm font-bold tracking-widest text-bone/50 mb-1 uppercase">Call Us</p>
                <p className="font-barlow text-4xl font-bold tracking-wider group-hover:text-reset-red transition-colors">+91 70588 02014</p>
              </div>
            </a>
          </Reveal>
          
          <Reveal delay={0.1}>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="flex items-center gap-8 group">
              <div className="w-16 h-16 rounded-full border-2 border-slate flex items-center justify-center group-hover:border-reset-red group-hover:text-reset-red transition-colors">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-barlow text-sm font-bold tracking-widest text-bone/50 mb-1 uppercase">Location</p>
                <p className="font-barlow text-4xl font-bold tracking-wider group-hover:text-reset-red transition-colors">PORVORIM, GOA</p>
              </div>
            </a>
          </Reveal>
        </div>
        
        <Reveal delay={0.2}>
          <div className="max-w-7xl mx-auto mt-16 flex gap-8">
            <a href="https://instagram.com/bodyreboot.gym" className="font-barlow text-lg font-bold tracking-widest border-b border-transparent hover:border-reset-red hover:text-reset-red transition-colors">INSTAGRAM</a>
            <a href="https://facebook.com/people/Body-Reboot/61589700119745/" className="font-barlow text-lg font-bold tracking-widest border-b border-transparent hover:border-reset-red hover:text-reset-red transition-colors">FACEBOOK</a>
          </div>
        </Reveal>
      </section>

      {/* 11. Footer */}
      <footer className="bg-carbon py-12 px-6 md:px-12 text-center flex flex-col items-center">
        <div className="relative w-8 h-8 flex items-center justify-center mb-6 opacity-50">
          <div className="absolute inset-0 border-[3px] border-bone rounded-full border-t-transparent -rotate-45" />
          <div className="w-[3px] h-4 bg-carbon absolute top-0" />
          <div className="w-[3px] h-2 bg-bone absolute top-1" />
        </div>
        <p className="font-manrope text-sm text-bone/40 uppercase tracking-widest">BODY REBOOT • PORVORIM, GOA</p>
        <p className="font-manrope text-xs text-bone/20 mt-4">&copy; {new Date().getFullYear()} Body Reboot. All rights reserved.</p>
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
        }
      `}} />
    </main>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { 
  Menu, 
  X, 
  ChevronRight,
  ArrowUpRight,
  Globe,
  ShieldCheck,
  Zap,
  Leaf,
  Clock,
  Package,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const products = [
  {
    id: 1,
    name: "Jumbo W180",
    category: "Signature Selection",
    image: "https://images.unsplash.com/photo-1541571400620-80d8591ef563?q=80&w=1200&auto=format&fit=crop",
    spec: "Grade: W180 (Super Jumbo)",
    description: "The crown jewel of our harvest. These exceptionally large kernels offer an unparalleled crunch and rich milky flavor."
  },
  {
    id: 2,
    name: "Premium W240",
    category: "Export Standard",
    image: "https://images.unsplash.com/photo-1543325916-24ba9ed50529?q=80&w=1200&auto=format&fit=crop",
    spec: "Grade: W240 (Large Selection)",
    description: "The preferred choice for premium retail and high-end snacking. Perfect balance of size and cost-efficiency."
  },
  {
    id: 3,
    name: "Standard W320",
    category: "Industrial Grade",
    image: "https://images.unsplash.com/photo-1509919753163-3923acf65860?q=80&w=1200&auto=format&fit=crop",
    spec: "Grade: W320 (Standard)",
    description: "Ideal for the nut butter industry, confectionery, and large-scale food manufacturing requiring consistent quality."
  }
];

const ethos = [
  { 
    icon: <Globe size={24} />,
    title: "Sovereign Origin", 
    desc: "100% traceable sourcing from the protected GI regions of Binh Phuoc, Vietnam." 
  },
  { 
    icon: <ShieldCheck size={24} />,
    title: "Architectural Quality", 
    desc: "Triple-pass optical sorting paired with BRC and ISO 22000 standards." 
  },
  { 
    icon: <Zap size={24} />,
    title: "Integrated Supply", 
    desc: "Direct-to-port logistics hub ensuring the shortest lead times." 
  },
  { 
    icon: <Leaf size={24} />,
    title: "Ethical Legacy", 
    desc: "Direct partnership contracts with local farming collectives for total stability." 
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS credentials missing. Please configure .env file.");
      alert("System configuration error. Please try again later.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setSubmitStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error("FAILED...", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary selection:text-white antialiased">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-500 px-8 py-8 flex items-center justify-between ${
          isScrolled ? "glass-nav py-4 shadow-ambient" : "bg-transparent"
        }`}
      >
        <a href="https://greenievietnam.live" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm transition-transform group-hover:rotate-12">
            <Leaf className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-serif font-bold tracking-widest text-primary uppercase">
            Greennie <span className="text-on-surface font-light italic">Vietnam</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">
          {["Story", "Products", "Ethos"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors">
              {item}
            </a>
          ))}
          <a href="#contact" className="btn-gradient text-white px-8 py-3 rounded-sm flex items-center gap-2 shadow-ambient">
            Inquiry <ArrowUpRight size={14} />
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Hero */}
      <section className="h-screen flex items-center justify-center px-8 relative overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-10">
          <motion.img 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3 }}
            src="https://images.unsplash.com/photo-1541571400620-80d8591ef563?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale"
          />
        </div>

        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <div className="text-[12px] uppercase tracking-[0.6em] text-primary mb-12 font-bold">
              The Sovereign Harvest
            </div>
            <h1 className="text-7xl md:text-[140px] leading-[0.8] text-on-surface mb-16 tracking-tight font-serif font-light">
               Defined <br />
               <span className="italic text-primary">By Nature.</span>
            </h1>
            <p className="text-on-surface-variant max-w-xl mx-auto text-xl mb-16 leading-relaxed font-light">
              Premium cashew supply chains curated through radical transparency 
              and precise agricultural hardware.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
              <a href="#contact" className="btn-gradient text-white text-xs font-bold uppercase tracking-[0.4em] px-12 py-5 rounded-sm shadow-ambient transition-transform hover:scale-105">
                Bulk Inquiry
              </a>
              <a href="#products" className="text-xs font-bold uppercase tracking-[0.4em] text-secondary hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1">
                The Portfolio
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story / Narrative */}
      <section id="story" className="py-60 bg-surface-container-low px-8 overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-32 items-center">
            <div className="order-2 md:order-1">
              <div className="text-[10px] uppercase tracking-[0.4em] text-secondary mb-10">01 / The Narrative</div>
              <h2 className="text-6xl md:text-8xl text-on-surface font-serif font-light tracking-tight leading-tight mb-12">
                A Legacy of <br /><span className="text-primary italic">Iron Earth.</span>
              </h2>
              <div className="space-y-10 text-on-surface-variant leading-relaxed text-xl font-light max-w-lg">
                <p>
                  Our harvest thrives in the red basaltic plateau of Binh Phuoc—a soil so rich in minerals it dictates the bone-white ivory of our nuts and the density of their crunch.
                </p>
                <p>
                  Today, we process thousands of tons annually, but we maintain the artisanal precision of a single-estate harvest. Every kernel is a structural masterpiece.
                </p>
                <div className="pt-12 border-t border-secondary/10 flex gap-12">
                  <div className="flex flex-col gap-2">
                    <span className="text-3xl font-serif font-light italic text-primary">20k+</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-secondary">Export Tons</span>
                  </div>
                   <div className="flex flex-col gap-2">
                    <span className="text-3xl font-serif font-light italic text-primary">35+</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-secondary">Core Markets</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 relative aspect-[3/4] bg-surface-container-low overflow-hidden shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1543325916-24ba9ed50529?q=80&w=1200&auto=format&fit=crop" 
                 className="w-full h-full object-cover transition-all duration-[3s] hover:scale-110"
                 alt="Legacy"
               />
               <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* Products Selection */}
      <section id="products" className="py-60 bg-surface px-8 lg:px-20">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32">
            <div className="max-w-2xl">
              <div className="text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">02 / The Portfolio</div>
              <h2 className="text-7xl font-serif font-light text-on-surface tracking-tight leading-tight">Master <br /> <span className="text-primary italic">Grades.</span></h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            {products.map((product) => (
              <motion.div 
                key={product.id} 
                whileHover={{ y: -10 }}
                className="group bg-surface-container-low shadow-ambient"
              >
                <div className="overflow-hidden aspect-[4/5] relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                  />
                  <div className="absolute top-6 left-6 bg-white px-4 py-2 text-[9px] font-bold tracking-widest text-primary uppercase">
                    {product.category}
                  </div>
                </div>
                <div className="p-12">
                   <h3 className="text-3xl mb-4 text-on-surface font-serif italic tracking-tight">{product.name}</h3>
                   <div className="text-[11px] font-bold text-primary tracking-[0.2em] mb-10 border-b border-primary/20 pb-2 inline-block leading-none">{product.spec}</div>
                   <p className="text-on-surface-variant font-light text-sm leading-relaxed mb-12">{product.description}</p>
                   <a href="#inquiry" className="text-[10px] font-bold uppercase tracking-[0.5em] group-hover:text-primary transition-colors flex items-center gap-2">
                     Request Logistics Spec <ChevronRight size={14} />
                   </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethos */}
      <section id="ethos" className="py-60 bg-surface-container-low px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-40">
             <div className="text-[10px] uppercase tracking-[0.4em] text-secondary mb-10">03 / The Approach</div>
             <h2 className="text-6xl md:text-8xl text-on-surface mb-16 tracking-tight font-serif font-light">Efficient. <span className="text-primary italic">Transparent.</span> Stable.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-32 gap-y-24">
             {ethos.map((item, i) => (
               <div key={i} className="pb-16 border-b border-secondary/10 last:border-0 group">
                 <div className="text-primary mb-8 group-hover:scale-110 transition-transform origin-left">{item.icon}</div>
                 <h4 className="text-2xl text-on-surface mb-4 font-serif italic tracking-tight">{item.title}</h4>
                 <p className="text-on-surface-variant font-light text-lg leading-relaxed">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Inquiry Desk */}
      <section id="inquiry" className="py-60 bg-surface px-8 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10 text-on-surface">
          <div className="flex flex-col md:flex-row gap-40 items-start">
             <div className="md:w-1/2">
                <h2 className="text-7xl md:text-9xl font-serif font-light mb-16 tracking-tight leading-[0.85]">Inquiry <br /> <span className="text-primary italic">Desk.</span></h2>
                <div className="space-y-16 text-on-surface-variant text-sm tracking-widest font-light leading-loose uppercase">
                  <div className="group">
                    <div className="text-primary font-extrabold mb-4 flex items-center gap-2">
                      <MapPin size={16} /> Location
                    </div>
                    <p className="group-hover:text-primary transition-colors">Dong Xoai II Park <br /> Binh Phuoc, Vietnam</p>
                  </div>
                  <div className="group">
                    <div className="text-primary font-extrabold mb-4 flex items-center gap-2">
                      <Mail size={16} /> Global Trade
                    </div>
                    <p className="group-hover:text-primary transition-colors">export@greenievietnam.live</p>
                  </div>
                  <div className="group">
                    <div className="text-primary font-extrabold mb-4 flex items-center gap-2">
                      <Phone size={16} /> Trade Desk
                    </div>
                    <p className="group-hover:text-primary transition-colors">+84 987 654 321</p>
                  </div>
                </div>
             </div>
             
             <div className="md:w-1/2 w-full bg-surface-container-low p-12 lg:p-20 shadow-ambient">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-16">
                  <div className="border-b border-primary/20 pb-4 focus-within:border-primary transition-colors">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-4 block">Identity</label>
                    <input name="user_name" required className="w-full bg-transparent outline-none placeholder:text-stone-300 font-light text-on-surface text-xl" placeholder="Full Name / Brand" />
                  </div>
                  <div className="border-b border-primary/20 pb-4 focus-within:border-primary transition-colors">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-4 block">Destination Portfolio</label>
                    <input name="destination" required className="w-full bg-transparent outline-none placeholder:text-stone-300 font-light text-on-surface text-xl" placeholder="Target Market (Country)" />
                  </div>
                  <div className="border-b border-primary/20 pb-4 focus-within:border-primary transition-colors">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-4 block">Specific Resource Requirements</label>
                    <textarea name="message" required className="w-full bg-transparent outline-none placeholder:text-stone-300 font-light resize-none min-h-[120px] text-xl" placeholder="Grades, estimated tonage..." />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full btn-gradient text-white px-12 py-8 shadow-ambient text-[11px] font-extrabold uppercase tracking-[0.5em] transition-transform hover:scale-[1.02] disabled:opacity-50"
                  >
                    {isSubmitting ? "Processing..." : "Establish Discussion"}
                  </button>
                  {submitStatus === "success" && (
                    <p className="text-primary text-xs font-bold uppercase tracking-widest">Inquiry sent successfully. Our desk will contact you.</p>
                  )}
                  {submitStatus === "error" && (
                    <p className="text-red-600 text-xs font-bold uppercase tracking-widest">Submission failed. Please check credentials or try again.</p>
                  )}
                </form>
             </div>
          </div>
        </div>
      </section>

      {/* Trust & Cert */}
      <section className="py-32 bg-primary text-white text-center">
         <div className="container mx-auto px-8">
            <h2 className="text-4xl md:text-6xl font-serif font-light mb-12 tracking-tight">Radical Infrastructure.</h2>
            <div className="flex flex-wrap justify-center gap-12 text-[11px] font-bold uppercase tracking-[0.3em] opacity-40">
               <span>ISO 22000</span>
               <span>HACCP</span>
               <span>BRC Grade A</span>
               <span>Halal Verified</span>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-surface px-8">
        <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-secondary">
           <a href="https://greenievietnam.live" target="_blank" rel="noopener noreferrer" className="text-primary font-serif font-bold italic text-2xl tracking-tighter">Greennie Vietnam</a>
           <div className="flex gap-16">
              <a href="#" className="hover:text-primary transition-colors">Digital Standards</a>
              <a href="#" className="hover:text-primary transition-colors">Trade Compliance</a>
              <a href="#" className="hover:text-primary transition-colors">Logistics Privacy</a>
           </div>
           <div className="italic font-serif normal-case text-base text-secondary font-light">The Sovereign Harvest.</div>
        </div>
      </footer>
    </div>
  );
}

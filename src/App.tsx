/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  Menu, 
  X, 
  ChevronRight,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const products = [
  {
    id: 1,
    name: "Jumbo W180",
    category: "The King of Cashews",
    image: "https://images.unsplash.com/photo-1541571400620-80d8591ef563?q=80&w=1000&auto=format&fit=crop",
    spec: "Grade: W180 (Super Jumbo)"
  },
  {
    id: 2,
    name: "Premium W240",
    category: "Large Selection",
    image: "https://images.unsplash.com/photo-1543325916-24ba9ed50529?q=80&w=1000&auto=format&fit=crop",
    spec: "Grade: W240 (Large)"
  },
  {
    id: 3,
    name: "Standard W320",
    category: "Global Export Grade",
    image: "https://images.unsplash.com/photo-1509919753163-3923acf65860?q=80&w=1000&auto=format&fit=crop",
    spec: "Grade: W320 (Standard)"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-stone-900 selection:text-white antialiased">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-700 px-8 py-10 flex items-center justify-between ${
          isScrolled ? "bg-white/90 backdrop-blur-md py-6" : "bg-transparent"
        }`}
      >
        <span className="text-xl font-serif tracking-widest text-stone-900 uppercase">
          Binh Phuoc <span className="font-light text-brand-accent italic">Core</span>
        </span>

        <div className="hidden md:flex items-center gap-16 text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">
          {["Story", "Products", "Ethos"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-stone-900 transition-colors">
              {item}
            </a>
          ))}
          <a href="#contact" className="text-stone-900 flex items-center gap-2 group">
            Inquiry <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Hero */}
      <section className="h-screen flex items-center justify-center px-8 relative overflow-hidden bg-white">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.img 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.07, scale: 1 }}
            transition={{ duration: 3, ease: [0.19, 1, 0.22, 1] }}
            src="https://images.unsplash.com/photo-1541571400620-80d8591ef563?q=80&w=2000&auto=format&fit=crop" 
            alt="Cashews Background" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/60" />
        </div>

        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="text-[10px] uppercase tracking-[0.5em] text-stone-400 mb-12">
              Origin: Binh Phuoc, Vietnam
            </div>
            <h1 className="text-7xl md:text-[140px] leading-[0.85] text-stone-900 mb-16 tracking-tighter">
               Defined <br />
               <span className="italic font-serif">By Nature.</span>
            </h1>
            <p className="text-stone-400 max-w-lg mx-auto text-lg mb-16 leading-relaxed font-light">
              We design premium cashew supply chains through radical transparency 
              and precise agricultural hardware.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
              <a href="#contact" className="text-xs font-bold uppercase tracking-[0.4em] border-b border-stone-900 pb-2 hover:text-brand-accent hover:border-brand-accent transition-all">
                Wholesale Inquiry
              </a>
              <a href="#products" className="text-xs font-bold uppercase tracking-[0.4em] text-stone-300 hover:text-stone-900 transition-colors">
                Catalog
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Minimalism Background Detail */}
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-stone-100 pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-full h-[1px] bg-stone-100 pointer-events-none" />
      </section>

      {/* Story / Legacy */}
      <section id="story" className="py-60 bg-white px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-32 items-center">
            <div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-stone-300 mb-10">01 / Legacy</div>
              <h2 className="text-5xl md:text-6xl text-stone-900 leading-tight mb-12 font-serif italic">
                From the red soil of the capital.
              </h2>
              <div className="space-y-10 text-stone-400 leading-relaxed text-xl font-light">
                <p>
                  Binh Phuoc's unique red basaltic soil is the master architect of 
                  our cashew quality. It infuses every nut with a density and flavor
                  unmatched by global rivals.
                </p>
                <p>
                  We treat agriculture as a precise discipline, ensuring that every 
                  harvest honors this mineral-rich legacy.
                </p>
              </div>
            </div>
            <div className="relative aspect-[3/4] bg-stone-50 overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1543325916-24ba9ed50529?q=80&w=1000&auto=format&fit=crop" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                 alt="Legacy"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Short Storytelling Narrative */}
      <section className="py-60 bg-white border-y border-stone-100">
        <div className="container mx-auto max-w-4xl px-8">
          <div className="flex flex-col gap-40">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-md"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-300 block mb-6">The Beginning</span>
              <p className="text-2xl font-serif italic text-stone-800 leading-relaxed">
                "It starts in silence, beneath a layer of iron-rich earth. The red basaltic plateau of Binh Phuoc breathes life into a single seed."
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-md self-end text-right"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-300 block mb-6">The Bloom</span>
              <p className="text-2xl font-serif italic text-stone-800 leading-relaxed text-right transition-all">
                "Small white blossoms appear with the first rains, a fragrant promise of the harvest to come. Nature takes its time."
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-md"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-300 block mb-6">The Craft</span>
              <p className="text-2xl font-serif italic text-stone-800 leading-relaxed">
                "Sun-dried and steam-refined. We do not rush the transformation. We honor the structure that the soil provided."
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-md self-end"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-300 block mb-6">The Destination</span>
              <p className="text-3xl font-serif text-stone-900 leading-tight">
                From our hands to yours. <br />
                <span className="italic">Pure. Defined. Eternal.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-60 bg-stone-50 px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-end mb-32 border-b border-stone-200 pb-12">
            <h2 className="text-6xl text-stone-900 font-serif lowercase italic">Products.</h2>
            <div className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold mb-2">Grade AFI Standards</div>
          </div>

          <div className="grid md:grid-cols-3 gap-20">
            {products.map((product) => (
              <div key={product.id} className="group">
                <div className="overflow-hidden bg-white aspect-[4/5] mb-12 relative flex items-center justify-center p-8">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" 
                  />
                </div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-stone-300 mb-6">{product.category}</div>
                <h3 className="text-3xl mb-4 text-stone-900">{product.name}</h3>
                <div className="text-[10px] font-bold text-stone-400 tracking-[0.2em]">{product.spec}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethos Section */}
      <section id="ethos" className="py-60 bg-white px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-40">
             <div className="text-[10px] uppercase tracking-[0.4em] text-stone-300 mb-10">02 / Ethos</div>
             <h2 className="text-5xl md:text-7xl text-stone-900 mb-16 leading-tight">Strict. <br /> Transparent. <br /> Sustainable.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-24">
             {[
               { title: "Controlled Origin", desc: "100% direct sourcing from Binh Phuoc's protected GI zones." },
               { title: "Precision QC", desc: "Triple-pass optical sorting with human verification at every node." },
               { title: "Logistics", desc: "Integrated hub-and-spoke delivery for global readiness." },
               { title: "Ethics", desc: "Fair-trade certified partnerships with local farming families." }
             ].map((item, i) => (
               <div key={i} className="pb-12 border-b border-stone-100 last:border-0">
                 <h4 className="text-xl text-stone-800 mb-4 font-serif italic">{item.title}</h4>
                 <p className="text-stone-400 font-light leading-relaxed">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-60 bg-stone-900 text-white px-8 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="flex flex-col md:flex-row gap-32 items-start">
             <div className="md:w-1/2">
                <h2 className="text-5xl md:text-7xl font-serif mb-12 italic">Connect.</h2>
                <div className="space-y-12 text-stone-400 text-sm tracking-widest font-light leading-loose uppercase">
                  <div>
                    <div className="text-white font-bold mb-4">Location</div>
                    Dong Xoai II Park <br /> Binh Phuoc, Vietnam
                  </div>
                  <div>
                    <div className="text-white font-bold mb-4">Inquiry</div>
                    export@binhphuoc-core.com <br /> +84 987 654 321
                  </div>
                </div>
             </div>
             
             <div className="md:w-1/2 w-full">
                <form className="space-y-16">
                  <div className="border-b border-stone-800 pb-4">
                    <input className="w-full bg-transparent outline-none placeholder:text-stone-700 font-light" placeholder="Full Name" />
                  </div>
                  <div className="border-b border-stone-800 pb-4">
                    <input className="w-full bg-transparent outline-none placeholder:text-stone-700 font-light" placeholder="Industry Role" />
                  </div>
                  <div className="border-b border-stone-800 pb-4">
                    <textarea className="w-full bg-transparent outline-none placeholder:text-stone-700 font-light resize-none min-h-[100px]" placeholder="Specific Requirements" />
                  </div>
                  <button className="text-xs font-bold uppercase tracking-[0.5em] border border-stone-800 px-12 py-6 hover:bg-white hover:text-stone-900 transition-all">
                    Initiate
                  </button>
                </form>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white px-8">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-stone-300">
           <div>© 2024 BINH PHUOC CORE</div>
           <div className="flex gap-16">
              <a href="#" className="hover:text-stone-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-stone-900 transition-colors">Standards</a>
           </div>
           <div className="italic font-serif normal-case text-base text-stone-400">Pure Harvest.</div>
        </div>
      </footer>
    </div>
  );
}

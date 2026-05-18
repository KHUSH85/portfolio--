import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';

// --- Types ---
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  year: string;
  isFeatured?: boolean;
}

// --- Data ---
const SELECTED_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Aether Protocol',
    description: 'A resilient Layer 1 solution designed for ultra-secure institutional settlement and cross-chain liquidity orchestration.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2832',
    tech: ['Next.js', 'Solidity', 'D3.js', 'PostgreSQL'],
    year: '2024',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Nexus Intelligence',
    description: 'Visualizing multi-vector market data with sub-second latency for high-frequency trading desk monitoring.',
    image: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&q=80&w=2832',
    tech: ['React', 'Node.js', 'WebSocket'],
    year: '2024',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Neural Node',
    description: 'Autonomous AI agents that manage liquidity across DEX protocols using deep reinforcement learning.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2832',
    tech: ['Python', 'PyTorch', 'Next.js'],
    year: '2023',
    isFeatured: true,
  },
];

const ARCHIVE_PROJECTS = [
  { id: 'a1', name: 'Zk-Identity SDK', tags: 'Privacy Middleware · Cairo + TypeScript', year: '2025' },
  { id: 'a2', name: 'Internal Treasury Tool', tags: 'DAO Ops · React + PostgreSQL', year: '2025' },
  { id: 'a3', name: 'Oracle Aggregator', tags: 'Smart Contracts · Solidity', year: '2024' },
  { id: 'a4', name: 'Flux Governance', tags: 'Voting System · Next.js + IPFS', year: '2024' },
];

const PROCESS_STEPS = [
  { id: '01', title: 'Discover & Define', desc: 'Deep dive into user needs and project constraints to define a clear roadmap.' },
  { id: '02', title: 'Architect the Stack', desc: 'Selecting the most robust primitives from data model to security protocols.' },
  { id: '03', title: 'Design & Interactions', desc: 'Crafting intuitive interfaces where data density meets effortless usability.' },
  { id: '04', title: 'Ship & Iterate', desc: 'Continuous deployment followed by iterative improvements based on real feedback.' },
];

// --- Components ---

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'Archive', href: '#archive' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 lg:px-24",
        isScrolled ? "bg-bg-start/90 backdrop-blur-md py-4 border-b border-accent-gold/10" : "bg-transparent py-8"
      )}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between font-sans">
        <motion.a 
          href="#"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xl font-serif text-text-main tracking-widest font-black"
        >
          <span className="text-accent-gold">KHUSH</span> CHAUHAN
        </motion.a>

        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-[11px] uppercase tracking-[0.2em] font-medium text-text-muted hover:text-accent-gold transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>

        <button 
          className="md:hidden text-text-main"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bg-start border-b border-accent-gold/10 px-6 py-12 flex flex-col gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-serif text-text-main italic"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="bg-hero-gradient relative min-h-screen flex items-center px-6 lg:px-24 py-24 md:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 md:order-1"
        >
          <div className="absolute inset-0 bg-accent-gold/10 blur-[100px] rounded-full" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl glow-gold border border-accent-gold/20">
            <img 
              src="/src/assets/images/abstract_portrait_luxury_1779011904021.png" 
              alt="Portrait" 
              className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-1 md:order-2 flex flex-col items-start gap-8"
        >
          <motion.div variants={itemVariants}>
            <span className="text-accent-gold text-xs uppercase tracking-[0.4em] font-bold font-sans">
              FULL-STACK DEVELOPER
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-serif text-text-main font-semibold leading-[1.1] tracking-tight"
          >
            Crafting Digital <br />
            <span className="text-accent-gold italic text-glow-gold font-semibold">Experiences</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-text-muted text-lg lg:text-xl font-sans font-light leading-relaxed max-w-lg"
          >
            I architect high-performance applications where technical complexity meets refined design. Built with Next.js, Node.js, and strategic precision.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-5 mt-4"
          >
            <motion.a 
              href="#work"
              whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(200, 162, 74, 0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-lg bg-accent-gold text-bg-start text-xs uppercase tracking-widest font-black shadow-lg"
            >
              View Work
            </motion.a>
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.03, borderColor: "#F5F0E6" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-lg border border-accent-gold text-text-main text-xs uppercase tracking-widest font-bold"
            >
              Contact
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="py-24 md:py-36 px-6 lg:px-24 bg-bg-start">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <span className="text-accent-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-3 block">CASE STUDIES</span>
          <h2 className="text-4xl md:text-5xl font-serif text-text-main font-semibold">Selected Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* First card full width */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="md:col-span-2 group relative rounded-xl border border-accent-gold/10 bg-bg-end/50 overflow-hidden p-8 md:p-12 hover:shadow-[0_0_40px_rgba(200,162,74,0.05)] transition-all"
          >
             <div className="grid md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-12 lg:col-span-5">
                   <h3 className="text-3xl font-serif text-text-main mb-6 leading-tight">{SELECTED_PROJECTS[0].title}</h3>
                   <p className="text-text-muted text-lg mb-8 leading-relaxed font-sans font-light">
                      {SELECTED_PROJECTS[0].description}
                   </p>
                   <div className="flex flex-wrap gap-2 mb-10">
                      {SELECTED_PROJECTS[0].tech.map(t => (
                        <span key={t} className="px-3 py-1 rounded bg-accent-gold/5 border border-accent-gold/10 text-accent-gold/80 text-[10px] font-bold uppercase tracking-widest">{t}</span>
                      ))}
                   </div>
                   <a href="#" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-black text-accent-gold hover:translate-x-2 transition-transform">
                      View Live Demo <ArrowRight size={14} />
                   </a>
                </div>
                <div className="hidden lg:block lg:col-span-7 relative">
                   <div className="aspect-[16/9] rounded-xl overflow-hidden shadow-2xl relative z-10">
                      <img 
                        src={SELECTED_PROJECTS[0].image} 
                        alt={SELECTED_PROJECTS[0].title}
                        className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                        referrerPolicy="no-referrer"
                      />
                   </div>
                   <div className="absolute -inset-4 bg-accent-gold/5 blur-2xl rounded-full" />
                </div>
             </div>
          </motion.div>

          {/* Next two cards side by side */}
          {SELECTED_PROJECTS.slice(1).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col gap-8 p-8 rounded-xl border border-white/5 bg-bg-end/30 hover:border-accent-gold/20 transition-all"
            >
               <div className="aspect-video rounded-lg overflow-hidden border border-white/5 relative">
                  <img 
                    src={p.image} 
                    alt={p.title}
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
               </div>
               <div className="flex flex-col flex-grow">
                  <h3 className="text-2xl font-serif text-text-main mb-4 leading-tight">{p.title}</h3>
                  <p className="text-text-muted text-sm font-sans font-light leading-relaxed mb-6 line-clamp-2">
                     {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8 items-center">
                     {p.tech.map(t => (
                        <span key={t} className="text-[10px] uppercase tracking-widest text-text-muted/60 px-2 py-1 border border-white/10 rounded">{t}</span>
                     ))}
                  </div>
                  <a href="#" className="mt-auto flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-accent-gold group-hover:gap-4 transition-all">
                     Explore Build <ArrowRight size={14} />
                  </a>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SignatureStatement() {
  return (
    <section className="py-40 px-6 lg:px-24 bg-hero-gradient flex flex-col items-center justify-center text-center overflow-hidden">
       <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl relative"
       >
          <div className="text-accent-gold text-4xl mb-8 font-serif italic text-glow-gold">"</div>
          <h2 className="text-4xl md:text-6xl font-serif text-text-main font-semibold leading-[1.2] mb-12">
             I build full-stack apps where <span className="italic text-accent-gold font-semibold">complex logic</span> stays under the hood and the interface stays effortless to use.
          </h2>
          <p className="text-text-muted text-lg md:text-xl font-sans font-light leading-relaxed max-w-2xl mx-auto">
             From data models to micro‑interactions, I care about how everything connects on screen and under the surface.
          </p>
          <div className="mt-12 w-12 h-[1px] bg-accent-gold/40 mx-auto" />
       </motion.div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-32 px-6 lg:px-24 bg-bg-start">
       <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <span className="text-accent-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-3 block">METHODOLOGY</span>
            <h2 className="text-4xl md:text-5xl font-serif text-text-main font-semibold">How I Build Apps</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
             {/* Progress line */}
             <div className="absolute top-[32px] left-0 w-full h-[1px] bg-accent-gold/10 hidden lg:block" />
             
             {PROCESS_STEPS.map((step, i) => (
               <motion.div 
                 key={step.id}
                 initial={{ opacity: 0, y: 24 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.15 }}
                 className="relative z-10 group"
               >
                  <div className="flex flex-col gap-8">
                     <div className="w-16 h-16 rounded-xl bg-bg-start border border-accent-gold/20 flex items-center justify-center text-accent-gold font-serif text-2xl italic shadow-[0_0_20px_rgba(200,162,74,0.1)] group-hover:border-accent-gold group-hover:shadow-[0_0_30px_rgba(200,162,74,0.2)] transition-all">
                        {step.id}
                     </div>
                     <div>
                        <h4 className="text-xl font-serif text-text-main mb-4 leading-tight">{step.title}</h4>
                        <p className="text-text-muted text-sm leading-relaxed font-sans font-light">{step.desc}</p>
                     </div>
                  </div>
               </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-6 lg:px-24 bg-bg-end">
       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 relative"
          >
             <div className="absolute -inset-4 border border-accent-gold/20 rounded-2xl" />
             <div className="relative aspect-[4/5] overflow-hidden rounded-xl grayscale filter hover:grayscale-0 transition-all duration-1000 border border-white/5">
                <img 
                  src="/src/assets/images/khush_portrait_with_logo_v2_1779013904233.png" 
                  alt="Khush Chauhan" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
             <div className="absolute top-8 right-8 w-12 h-12 rounded-full glass border border-accent-gold/40 flex items-center justify-center pointer-events-none">
                <span className="text-[10px] text-accent-gold font-bold">KC</span>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 flex flex-col gap-10 p-8 md:p-12 rounded-2xl bg-bg-start/40 border border-white/5"
          >
             <div>
                <span className="text-accent-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">BEHIND THE BUILDS</span>
                <h2 className="text-4xl md:text-5xl font-serif text-text-main font-semibold mb-8">About Khush</h2>
                <p className="text-text-muted text-lg font-sans font-light leading-relaxed mb-8">
                   I am a full-stack developer dedicated to building high‑performance, interactive web applications. I bridge technical architecture with refined design, ensuring that every layer of an application feels intentional.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-accent-gold shrink-0" />
                         <span className="text-text-main font-serif text-lg">Full-Stack Excellence</span>
                      </div>
                      <p className="text-text-muted text-sm leading-relaxed font-sans font-light">React/Next.js, Node.js, SQL & NoSQL architecture mastery.</p>
                   </div>
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-accent-gold shrink-0" />
                         <span className="text-text-main font-serif text-lg">Interactive UX</span>
                      </div>
                      <p className="text-text-muted text-sm leading-relaxed font-sans font-light">Driven by real-time features, dashboards, and smooth animations.</p>
                   </div>
                </div>
                <div className="mt-8 flex items-center gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-accent-gold shrink-0" />
                   <div>
                      <span className="text-text-main font-serif text-lg">Clean Architecture</span>
                      <p className="text-text-muted text-sm leading-relaxed font-sans font-light mt-1">Focus on reusable components and robust systems.</p>
                   </div>
                </div>
             </div>
          </motion.div>
       </div>
    </section>
  );
}

function ProjectArchive() {
  return (
    <section id="archive" className="py-32 px-6 lg:px-24 bg-bg-start">
       <div className="max-w-6xl mx-auto">
          <div className="mb-16">
             <span className="text-accent-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-3 block">ENTRIES</span>
             <h2 className="text-4xl font-serif text-text-main font-semibold">Project Archive</h2>
          </div>
          <div className="flex flex-col border-t border-accent-gold/10">
             {ARCHIVE_PROJECTS.map((p, i) => (
               <motion.div 
                 key={p.id}
                 initial={{ opacity: 0, y: 15 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.05 }}
                 whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                 className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-accent-gold/10 items-center transition-colors cursor-pointer px-4 relative"
               >
                  <div className="md:col-span-5 text-xl font-serif text-text-main group-hover:text-accent-gold transition-colors">{p.name}</div>
                  <div className="md:col-span-5 text-sm text-text-muted font-sans font-light">{p.tags}</div>
                  <div className="md:col-span-2 text-[10px] text-text-muted/40 font-black uppercase tracking-widest text-right flex items-center justify-end gap-6">
                     {p.year}
                     <ArrowRight size={16} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-accent-gold" />
                  </div>
               </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-40 px-6 lg:px-24 bg-bg-start">
       <motion.div 
         initial={{ opacity: 0, y: 40 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         className="max-w-4xl mx-auto p-12 md:p-20 rounded-3xl bg-hero-gradient border border-accent-gold/10 text-center relative overflow-hidden shadow-2xl"
       >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <h2 className="text-4xl md:text-7xl font-serif text-text-main mb-8 font-semibold leading-tight tracking-tight">
             Let's Build <br />
             <span className="text-accent-gold italic text-glow-gold font-semibold">Something Complex.</span>
          </h2>
          <p className="text-text-muted text-lg md:text-xl font-sans font-light leading-relaxed mb-12 max-w-xl mx-auto">
             Currently accepting new projects and consulting engagements. Reach out if you have an idea that needs precise, high-end execution.
          </p>
          
          <motion.a 
             href="mailto:khushchauhan185@gmail.com"
             whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(200, 162, 74, 0.3)" }}
             whileTap={{ scale: 0.95 }}
             className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-accent-gold text-bg-start font-black uppercase tracking-widest text-xs shadow-xl"
          >
             Contact Me <ArrowRight size={16} />
          </motion.a>
       </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-20 px-6 lg:px-24 bg-bg-start border-t border-accent-gold/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="text-2xl font-serif italic text-text-main">Say Hello.</div>
          <a href="mailto:khushchauhan185@gmail.com" className="text-accent-gold text-lg border-b border-accent-gold/30 pb-1 font-sans">khushchauhan185@gmail.com</a>
        </div>

        <div className="flex gap-10">
          <a href="#" className="text-text-muted hover:text-accent-gold transition-colors"><Twitter size={20} /></a>
          <a href="https://github.com/KHUSH85" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-gold transition-colors"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/khush-chauhan-445425346" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-gold transition-colors"><Linkedin size={20} /></a>
        </div>

        <p className="text-[10px] uppercase tracking-[0.4em] text-text-muted/40 font-black">
          © 2026 KHUSH CHAUHAN. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="bg-bg-start min-h-screen selection:bg-accent-gold/30 selection:text-text-main scroll-smooth overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SignatureStatement />
        <SelectedWork />
        <Process />
        <About />
        <ProjectArchive />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

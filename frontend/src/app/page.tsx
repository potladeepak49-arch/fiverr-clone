"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  Code,
  Smartphone,
  Palette,
  BrainCircuit,
  FileText,
  Megaphone,
  ArrowRight,
  Search,
  Sparkles,
  Zap,
  ShieldCheck,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthGuard } from "@/components/auth-guard";

// Mock Marquee Skills
const SKILLS = [
  "React", "Node.js", "UI/UX Design", "3D Modeling", "Next.js", 
  "Tailwind CSS", "Python", "Machine Learning", "Copywriting",
  "SEO", "Figma", "Framer Motion", "Video Editing", "Swift"
];

// Beautiful Unsplash Images for the Hero
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600&auto=format&fit=crop",
];

// Bento Grid Categories
const BENTO_CATEGORIES = [
  { name: "Web Development", colSpan: "md:col-span-2 md:row-span-2", icon: <Code />, color: "bg-blue-500/10", text: "text-blue-500", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop" },
  { name: "UI/UX Design", colSpan: "md:col-span-1 md:row-span-1", icon: <Palette />, color: "bg-purple-500/10", text: "text-purple-500", image: null },
  { name: "Mobile Apps", colSpan: "md:col-span-1 md:row-span-1", icon: <Smartphone />, color: "bg-emerald-500/10", text: "text-emerald-500", image: null },
  { name: "AI & Machine Learning", colSpan: "md:col-span-2 md:row-span-1", icon: <BrainCircuit />, color: "bg-orange-500/10", text: "text-orange-500", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop" },
  { name: "Digital Marketing", colSpan: "md:col-span-1 md:row-span-1", icon: <Megaphone />, color: "bg-pink-500/10", text: "text-pink-500", image: null },
  { name: "Content Writing", colSpan: "md:col-span-1 md:row-span-1", icon: <FileText />, color: "bg-indigo-500/10", text: "text-indigo-500", image: null },
];

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col relative overflow-hidden bg-zinc-950 text-white min-h-screen font-body" ref={containerRef}>
      {/* --- HERO SECTION --- */}
      <section className="relative w-full min-h-[95vh] flex items-center justify-center overflow-hidden py-20 lg:py-0">
        <motion.div style={{ y: yParallax }} className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/30 blur-[150px]" />
          <div className="absolute top-[30%] right-[-10%] w-[40%] h-[60%] rounded-full bg-indigo-600/20 blur-[130px]" />
          <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[40%] rounded-full bg-purple-600/20 blur-[150px]" />
        </motion.div>
        
        <div className="container relative z-10 px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <motion.div 
              initial="hidden" animate="show" variants={containerVariants}
              className="flex flex-col space-y-8"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-fit backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-white/90">The Premium Network for Experts</span>
              </motion.div>
              
              <motion.div variants={itemVariants} className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter font-headline leading-[1.1]">
                  Discover<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-purple-400">
                    World-Class
                  </span><br/>
                  Talent.
                </h1>
                <p className="max-w-[600px] text-zinc-400 md:text-xl lg:text-2xl font-light leading-relaxed">
                  FreelanceHub is the exclusive marketplace connecting visionary clients with top-tier creative and technical professionals.
                </p>
              </motion.div>
              
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="relative flex-1 max-w-sm">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <Search className="w-5 h-5 text-zinc-500" />
                  </div>
                  <Input 
                    type="search" 
                    placeholder="Search for any service..." 
                    className="w-full pl-12 h-14 bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 rounded-2xl focus-visible:ring-primary/50 text-lg backdrop-blur-md" 
                  />
                  <Button type="submit" className="absolute right-1 top-1 bottom-1 h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold px-6 shadow-lg shadow-primary/25 cursor-pointer">
                    Search
                  </Button>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex space-x-6 pt-4 items-center text-sm font-medium text-zinc-400">
                <div className="flex items-center"><Zap className="w-4 h-4 mr-2 text-yellow-500" /> Fast Hiring</div>
                <div className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-emerald-500" /> Secure Escrow</div>
                <div className="flex items-center"><Globe className="w-4 h-4 mr-2 text-blue-500" /> Global Talent</div>
              </motion.div>
            </motion.div>
            
            {/* Right Visuals - Floating Images */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1 }}
               className="relative h-[600px] hidden lg:block"
            >
              <div className="absolute inset-0 w-full h-full perspective-1000">
                <motion.div 
                  animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[10%] left-[10%] w-[250px] h-[350px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[-6deg]"
                >
                  <img src={HERO_IMAGES[0]} alt="Creative 1" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <h3 className="text-white font-bold">UI/UX Design</h3>
                      <p className="text-white/60 text-sm">Top Rated</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute top-[30%] right-[5%] w-[300px] h-[200px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[4deg]"
                >
                  <img src={HERO_IMAGES[1]} alt="Creative 2" className="w-full h-full object-cover" />
                </motion.div>

                <motion.div 
                  animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  className="absolute bottom-[5%] left-[25%] w-[320px] h-[220px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[2deg] z-10 box-shadow-glow"
                >
                  <img src={HERO_IMAGES[3]} alt="Creative 4" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent mix-blend-multiply" />
                  <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 flex items-center space-x-2">
                     <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                     <span className="text-sm font-medium text-white">Available for work</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- INFINITE MARQUEE --- */}
      <section className="w-full py-10 bg-white/5 border-y border-white/10 overflow-hidden relative flex">
         <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap min-w-max"
         >
            {[...SKILLS, ...SKILLS].map((skill, idx) => (
               <div key={idx} className="flex items-center px-8">
                  <Sparkles className="w-6 h-6 text-primary/40 mr-4" />
                  <span className="text-2xl font-black font-headline text-white/40 uppercase tracking-widest">{skill}</span>
               </div>
            ))}
         </motion.div>
      </section>

      {/* --- BENTO GRID CATEGORIES --- */}
      <section id="categories" className="w-full py-32 relative">
        <div className="container px-4 md:px-6">
          <motion.div 
             initial="hidden" 
             whileInView="show" 
             viewport={{ once: true, margin: "-100px" }}
             variants={containerVariants}
             className="flex flex-col items-center space-y-4 text-center mb-16"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter font-headline">
                Breathtaking <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Categories</span>
              </h2>
              <p className="mx-auto max-w-[700px] text-zinc-400 md:text-xl font-light">
                Explore a highly curated selection of specialized services offered by the world's finest freelancers.
              </p>
            </motion.div>
          </motion.div>
          
          <motion.div 
             initial="hidden" 
             whileInView="show" 
             viewport={{ once: true, margin: "-50px" }}
             variants={containerVariants}
             className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]"
          >
            {BENTO_CATEGORIES.map((category, idx) => (
                <motion.div key={idx} variants={itemVariants} className={`${category.colSpan} relative group rounded-3xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer`}>
                  {category.image && (
                    <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105 transform" />
                  )}
                  <div className={`absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent ${!category.image && 'bg-zinc-900/50'}`} />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className={`p-4 rounded-full ${category.color} ${category.text} w-fit mb-4 backdrop-blur-md border border-white/5 group-hover:scale-110 transition-transform`}>
                      {category.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{category.name}</h3>
                    <div className="mt-4 flex items-center text-sm font-medium text-white/80 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Explore services <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="w-full py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/20" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
          
          <div className="container relative z-10 px-4 md:px-6">
            <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="max-w-4xl mx-auto text-center space-y-8 p-12 rounded-[3rem] border border-white/10 bg-zinc-950/50 backdrop-blur-3xl shadow-2xl shadow-primary/20"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter font-headline text-white">
                Ready to elevate your next project?
              </h2>
              <p className="mx-auto text-zinc-300 md:text-2xl font-light">
                Join a global network of top-tier talent and innovative minds. Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
                <Button asChild className="h-16 px-10 rounded-full text-xl font-bold bg-white text-zinc-950 hover:bg-zinc-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 border-0">
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <AuthGuard>
                  <Button asChild variant="outline" className="h-16 px-10 rounded-full text-xl font-bold border-white/20 hover:bg-white/10 text-white bg-transparent transition-all backdrop-blur-md hover:scale-105">
                    <Link href="/explore">Browse Talent</Link>
                  </Button>
                </AuthGuard>
              </div>
            </motion.div>
          </div>
      </section>

    </div>
  );
}

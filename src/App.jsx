import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react"; 
import { Routes, Route, Link } from "react-router-dom"; 

// --- PROJECT PAGE IMPORTS ---
import HipocampusProject from "./HipocampusProject"; 
import RealSeqProject from "./RealSeqProject";       
import TamalesProject from "./TamalesProject";       
import EconometricsProject from "./EconometricsProject"; 
import SCUContentProject from "./SCUContentProject"; 
import TShirtProject from "./TShirtProject";      
import TeamLinkProject from "./TeamLinkProject"; 
import CrocsProject from "./CrocsProject";
import Hero from "./Hero";
import SiteNav from "./SiteNav";
import Contact from "./Contact";
import Experience from "./Experience";
import CustomCursor from "./CustomCursor";
import ProjectMosaic from "./ProjectMosaic";
import IntroLoader, { shouldPlayIntro } from "./IntroLoader";

/* =============================================================================
  SECTION TITLE COMPONENT
  =============================================================================
*/
const SectionTitle = ({ title }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="flex items-center md:justify-center mb-8 md:mb-12 mt-4"
  >
    <h4
      className="text-3xl md:text-4xl font-semibold tracking-tight text-white text-center"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {title}
    </h4>
  </motion.div>
);

/* =============================================================================
  SUBTITLE COMPONENT
  =============================================================================
*/
const Subtitle = ({ children, className = "" }) => (
  <motion.h4 
    className={`text-lime-400 font-bold uppercase tracking-widest text-xs mb-4 cursor-default inline-block ${className}`}
    whileHover={{ scale: 1.1, originX: 0 }} 
    transition={{ type: "spring", stiffness: 300 }}
  >
    {children}
  </motion.h4>
);

/* =============================================================================
  INTEREST CARD COMPONENT
  =============================================================================
*/
const InterestCard = ({ name, image }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -5 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className="group relative overflow-hidden rounded-2xl aspect-square max-md:last:col-span-2 max-md:last:aspect-[2/1]"
  >
    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
    <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
    <div className="absolute bottom-4 left-4 z-20">
      <h3 className="text-lg md:text-xl font-bold text-white uppercase tracking-wider" style={{ fontFamily: "'Oswald', sans-serif" }}>
        {name}
      </h3>
    </div>
  </motion.div>
);

/* =============================================================================
  HOME PAGE COMPONENT
  =============================================================================
*/
function Home() {
  const [showIntro] = useState(shouldPlayIntro);

  const bodyTextAnim = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white selection:bg-lime-400 selection:text-black overflow-x-clip w-full">

      {showIntro && <IntroLoader />}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Space+Mono:wght@400;700&display=swap');
        
        /* 1. HIDE SCROLLBARS */
        ::-webkit-scrollbar { display: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        /* 2. BASE STYLES */
        html, body {
            overflow-x: clip; /* clip, not hidden: hidden stops position: sticky */
            width: 100%;
            -webkit-overflow-scrolling: touch;
        }

      `}</style>

      <SiteNav />

      <Hero />

      <div className="flex px-6 md:justify-center pb-8 pt-2 md:py-8">
          <div className="w-16 h-1 bg-lime-400 rounded-full"></div>
      </div>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-16 relative z-10 flex items-center justify-center px-6 py-6 md:py-12">
        <div className="max-w-6xl w-full flex flex-col md:flex-row gap-8 md:gap-10 lg:gap-16 items-start">
            
            <div className="hidden md:flex md:w-56 lg:w-80 flex-col gap-8 shrink-0 relative md:sticky md:top-32">
                <div className="flex flex-col gap-4">
                    <motion.div 
                        className="w-full aspect-square relative"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }} 
                        transition={{ duration: 0.4 }}
                    >
                        <div className="absolute inset-0 bg-lime-400 rounded-full blur-3xl opacity-20"></div>
                        <img src="/flowers.jpg" alt="About Me" className="relative w-full h-full object-cover rounded-full border-2 border-zinc-800" />
                    </motion.div>
                </div>

                <motion.div 
                    initial={{ opacity: 0 }} 
                    whileInView={{ opacity: 1 }} viewport={{ once: true }}
                >
                    <Subtitle>Involvements</Subtitle>
                    <ul className="text-zinc-400 text-sm space-y-2 mb-6 mt-2">
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>Undergraduate Student Ambassador</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>BUSN70 (Lead TA)</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>Miller Center Data Intern</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>SCU INFORMS (President)</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>Redwood Yearbook (Managing Editor)</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>The Santa Clara (Photographer)</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>IS Network (Dir. Marketing)</li>
                        <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>GetVirtual (Project Manager)</li>
                    </ul>
                    <motion.a 
                      href="#experiences" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 bg-lime-400 px-6 py-3 text-xs font-bold uppercase tracking-widest text-black rounded-full pointer-events-auto"
                    >
                      Read More <ArrowRight size={14} />
                    </motion.a>
                </motion.div>
            </div>

            <div className="flex-1 space-y-8 w-full">
                
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <h2 className="text-lime-400 font-serif italic text-xl mb-2">About Me.</h2>
                    <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white" style={{ fontFamily: "'Oswald', sans-serif" }}>
                        The story behind the numbers.
                    </h3>
                </motion.div>

                <motion.div 
                    variants={bodyTextAnim}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <p className="text-zinc-400 leading-relaxed text-base lg:text-lg w-full mb-6">
                        Whether I’m behind a camera, leading a tour, or deep in a dataset, I’m always looking for the story. 
                        I believe the best decisions come from understanding the narrative behind the numbers. 
                        By combining technical skills and human insight, I help projects find their voice and make a tangible impact.
                    </p>
                </motion.div>
                
                <div className="grid grid-cols-1 min-[520px]:grid-cols-2 gap-x-8 gap-y-10 md:gap-8 lg:gap-12 pt-4">
                    <div className="space-y-8">
                        <motion.div variants={bodyTextAnim} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <Subtitle>Education</Subtitle>
                            <div className="space-y-3 text-zinc-400 text-sm">
                                <p className="text-lg text-white font-bold mb-1">Santa Clara University</p>
                                <div>
                                    <div className="flex gap-2">
                                        <strong className="text-white shrink-0">Major:</strong>
                                        <span>Accounting Information Systems & <br />Economics (Data Analysis)</span>
                                    </div>

                                    <p className="mt-3">
                                        <strong className="text-white">Minors:</strong> 
                                        <span> Japanese Studies</span>
                                    </p>
                                    
                                    <p className="mt-3"><strong className="text-white">GPA:</strong> 3.951 / 4.0</p>
                                    <p className="mt-3"><strong className="text-white">Expected Graduation:</strong> June 12, 2027</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div variants={bodyTextAnim} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <Subtitle>Honors</Subtitle>
                            <ul className="text-zinc-400 text-sm space-y-2">
                                <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>University Honors Program (top 5%)</li>
                                <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>ACE Program (top 25 of class)</li>
                                <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>Leavey Scholars Program (top 10% GPA)</li>
                                <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>Beta Gamma Sigma</li>
                                <li className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0"/>Alpha Sigma Nu (top 4%)</li>
                            </ul>
                        </motion.div>
                    </div>

                    <div className="space-y-8">
                        <motion.div variants={bodyTextAnim} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                             <Subtitle>Skills</Subtitle>
                             <div className="flex flex-wrap gap-2">
                                {["Tableau", "Excel Modeling", "SQL", "R", "Python", "SAP (ERP)", "Generative AI", "ARGUS Enterprise"].map((skill) => (
                                    <span key={skill} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-zinc-300">
                                        {skill}
                                    </span>
                                ))}
                             </div>
                        </motion.div>

                        <motion.div variants={bodyTextAnim} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <Subtitle>Relevant Coursework</Subtitle>
                            <div className="text-zinc-400 text-sm lg:text-xs space-y-4  pl-0 md:pl-0">
                                <div>
                                    <p className="text-white font-medium italic text-sm mb-1">Data Architecture & Informatics</p>
                                    <ul className="space-y-1 list-none">
                                        <li>Database Management Systems (OMIS 105)</li>
                                        <li>Accounting Data Analysis (ACTG 120)</li>
                                        <li>Applied Econometrics (ECON 173)</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="text-white font-medium italic text-sm mb-1">Financial Rigor & Modeling</p>
                                    <ul className="space-y-1 list-none">
                                        <li>Intermediate Financial Accounting (ACTG 130)</li>
                                        <li>Financial Management (FNCE 121S)</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="text-white font-medium italic text-sm mb-1">Strategic Ventures & Research</p>
                                    <ul className="space-y-1 list-none">
                                        <li>Venture Capitalist Essentials (MGMT 167)</li>
                                        <li>Santa Clara Urban Issues Research Lab (ECON 192)</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* SEPARATOR BETWEEN ABOUT AND PROJECTS */}
      <div className="flex px-6 md:justify-center pb-4 pt-2 md:pb-4 md:pt-4">
          <div className="w-16 h-1 bg-lime-400 rounded-full"></div>
      </div>

      {/* PROJECTS SECTION */}
      <section id="projects" className="relative z-10 lg:min-h-screen px-6 pt-0 pb-12 md:pb-12 flex flex-col justify-start lg:justify-center scroll-mt-32">
        <div className="w-full max-w-7xl mx-auto">
          <ProjectMosaic
            heading={
              <div>
                <h2 className="text-lime-400 font-serif italic text-xl mb-2">My Work.</h2>
            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white" style={{ fontFamily: "'Oswald', sans-serif" }}>
                Projects.
            </h3>
              </div>
            }
          />
        </div>
      </section>

      {/* SEPARATOR BETWEEN PROJECTS AND EXPERIENCES */}
      <div className="flex px-6 md:justify-center pb-4 pt-2 md:pb-8 md:pt-4">
          <div className="w-16 h-1 bg-lime-400 rounded-full"></div>
      </div>

      {/* EXPERIENCES SECTION */}
      <section id="experiences" className="scroll-mt-10 relative z-10 lg:min-h-screen px-6 py-12 flex flex-col justify-start lg:justify-center border-t-0 border-zinc-800/50">
        <div className="max-w-7xl w-full mx-auto">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="mb-12"
            >
                <h2 className="text-lime-400 font-serif italic text-xl mb-2">My Journey.</h2>
                <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white" style={{ fontFamily: "'Oswald', sans-serif" }}>
                    Experience & Leadership.
                </h3>
            </motion.div>

            <Experience />
        </div>
      </section>

      {/* SEPARATOR BETWEEN EXPERIENCES AND INTERESTS */}
      <div className="flex px-6 md:justify-center pb-4 pt-2 md:pb-8 md:pt-4">
          <div className="w-16 h-1 bg-lime-400 rounded-full"></div>
      </div>

      {/* INTERESTS SECTION */}
      <section id="interests" className="scroll-mt-24 relative z-10 lg:min-h-screen px-6 pb-12 pt-0 md:pb-12 flex flex-col justify-start lg:justify-center border-t-0 border-zinc-800/50">
        <div className="max-w-6xl w-full mx-auto">
            <SectionTitle title="Beyond Work" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                <InterestCard name="Technology & AI" image="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2670&auto=format&fit=crop" />
                <InterestCard name="Photography" image="/hobby2.jpg" />
                <InterestCard name="Travel" image="/hobby3.jpg" />
                <InterestCard name="Digital Art" image="https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?q=80&w=2670&auto=format&fit=crop" />
                <InterestCard name="Piano" image="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2670&auto=format&fit=crop" />
                <InterestCard name="Anime" image="https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=2670&auto=format&fit=crop" />
                <InterestCard name="Building Websites" image="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2664&auto=format&fit=crop" />
            </div>
        </div>
      </section>

      {/* SEPARATOR BETWEEN INTERESTS AND CONTACT */}
      <div className="flex px-6 md:justify-center pb-4 pt-0 md:pb-8 md:pt-0">
          <div className="w-16 h-1 bg-lime-400 rounded-full"></div>
      </div>

     {/* CONTACT SECTION */}
      <section id="contact" className="scroll-mt-28 relative z-10 px-6 pt-12 pb-24 flex flex-col justify-center items-center border-t-0 border-zinc-800/50">
        <div className="w-full max-w-7xl">
            <Contact />
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/hipocampus" element={<HipocampusProject />} />
        <Route path="/internships/teamlink" element={<TeamLinkProject />} />
        <Route path="/projects/realseq" element={<RealSeqProject />} />
        <Route path="/projects/tamales" element={<TamalesProject />} />
        <Route path="/projects/econometrics" element={<EconometricsProject />} />
        <Route path="/projects/scu-content" element={<SCUContentProject />} />
        <Route path="/projects/tshirt" element={<TShirtProject />} />
        <Route path="/internships/crocs" element={<CrocsProject />} />
      </Routes>
    </>
  );
}
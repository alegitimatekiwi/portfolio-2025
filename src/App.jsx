import React, { useState } from "react";
import { motion } from "framer-motion";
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
import InformsProject from "./InformsProject";
import EverpureInternship from "./EverpureInternship";
import Hero from "./Hero";
import SiteNav from "./SiteNav";
import Contact from "./Contact";
import Experience from "./Experience";
import Memberships from "./Memberships";
import BeyondWork from "./BeyondWork";
import CustomCursor from "./CustomCursor";
import SoftSelection from "./SoftSelection";
import ProjectMosaic from "./ProjectMosaic";
import IntroLoader, { shouldPlayIntro } from "./IntroLoader";

/* =============================================================================
  SECTION HEADING AND DIVIDER
  Every section opens the same way: lime dash, then heading, on one left edge.
  =============================================================================
*/
const SectionHeading = ({ label, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {label && <p className="mb-2 text-lg font-medium text-lime-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{label}</p>}
    <h2 className="text-4xl font-bold uppercase tracking-tighter text-white md:text-5xl" style={{ fontFamily: "'Oswald', sans-serif" }}>{children}</h2>
  </motion.div>
);

const Divider = ({ space = "pt-14 md:pt-20" }) => (
  <div aria-hidden="true" className={`px-6 pb-8 md:pb-10 ${space}`}>
    <div className="mx-auto max-w-7xl"><div className="h-1 w-16 rounded-full bg-lime-400" /></div>
  </div>
);

// Menu links glide to their section instead of jumping.
const glide = (e) => {
  const id = e.target.closest?.('a[href^="#"]')?.getAttribute("href").slice(1);
  const section = id && document.getElementById(id);
  if (!section || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  window.history.replaceState(window.history.state, "", `#${id}`);
};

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
    <div onClick={glide} className="relative min-h-screen bg-zinc-950 text-white overflow-x-clip w-full">

      {showIntro && <IntroLoader />}

      <style>{`
        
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

      <Divider />

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-28 relative z-10 px-6">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-8 md:gap-10 lg:gap-16 items-start">
            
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

            </div>

            <div className="flex-1 space-y-8 w-full">
                
                <SectionHeading label="About me">The story behind the numbers.</SectionHeading>

                <motion.div 
                    variants={bodyTextAnim}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <div className="mb-6 max-w-3xl space-y-4 text-pretty text-base leading-relaxed text-zinc-300 lg:text-lg lg:leading-relaxed">
                        <p>Whether behind a camera, leading a tour, or deep in a dataset, I&rsquo;m always looking for the story. I love meeting new people, seeing things for myself, and finding new ways to share my findings!</p>
                        <p>Having only viewed the website before coming to Santa Clara, I became a tour guide to learn more about the community. Eventually I asked if I could help other families who can&rsquo;t visit to see it too, and that became the university&rsquo;s WeChat channel.</p>
                        <p>What about things I can&rsquo;t verify in person? There&rsquo;s always a way :) For a research project on sports and crime, I had to know which bars in California were active during the game. The license records had dates, but I wanted to be sure, so I looked up each bar in my sample on old Google Street View photos. (One was blocked by a train.)</p>
                    </div>
                </motion.div>
                
                <div className="grid grid-cols-1 min-[520px]:grid-cols-2 gap-x-8 gap-y-10 md:gap-8 lg:gap-12 pt-4">
                    <div className="space-y-8">
                        <motion.div variants={bodyTextAnim} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <Subtitle>Education</Subtitle>
                            <div className="space-y-3 text-zinc-400 text-sm">
                                <p className="text-lg text-white font-bold mb-1">Santa Clara University</p>
                                <div>
                                    <p className="font-medium text-white">Accounting Information Systems, BSC (STEM)</p>
                                    <p className="mt-3 font-medium text-white">Economics, BS</p>
                                    <p>Data Analysis Concentration</p>

                                    <p className="mt-3">
                                        <strong className="text-white">Minor:</strong> 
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
                            <div className="text-zinc-400 text-sm space-y-4">
                                <div>
                                    <p className="text-white font-medium italic text-sm mb-1">Data &amp; analytics</p>
                                    <ul className="space-y-1 list-none">
                                        <li>Data Science with Python (OMIS&nbsp;114)</li>
                                        <li>Database Management Systems (OMIS&nbsp;105)</li>
                                        <li>Systems Analysis and Design (OMIS&nbsp;106)</li>
                                        <li>Financial Information Systems (ACTG&nbsp;155, winter&nbsp;2027)</li>
                                        <li>Accounting Data Analysis and Visualization (ACTG&nbsp;120)</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="text-white font-medium italic text-sm mb-1">Economics &amp; research</p>
                                    <ul className="space-y-1 list-none">
                                        <li>Applied Econometrics (ECON&nbsp;173)</li>
                                        <li>Data Wrangling and Visualization (ECON&nbsp;43)</li>
                                        <li>Santa Clara Urban Issues Research Lab (ECON&nbsp;192)</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="text-white font-medium italic text-sm mb-1">Accounting &amp; business</p>
                                    <ul className="space-y-1 list-none">
                                        <li>Intermediate Financial Accounting I &amp; II (ACTG&nbsp;130,&nbsp;131)</li>
                                        <li>Advanced Financial Accounting (ACTG&nbsp;132)</li>
                                        <li>Auditing (ACTG&nbsp;135)</li>
                                        <li>Financial Management (FNCE&nbsp;121S)</li>
                                        <li>Venture Capitalist Essentials (MGMT&nbsp;167)</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <Divider />

      {/* EXPERIENCES SECTION */}
      <section id="experiences" className="scroll-mt-28 relative z-10 px-6">
        <div className="max-w-7xl w-full mx-auto">
            <div className="mb-8 md:mb-10"><SectionHeading>Experience &amp; Leadership.</SectionHeading></div>

            <Experience />
        </div>
      </section>

      {/* MEMBERSHIPS SECTION */}
      <section id="programs" className="scroll-mt-28 relative z-10 px-6 pt-16 md:pt-20">
        <div className="max-w-7xl w-full mx-auto">
            <Memberships />
        </div>
      </section>

      <Divider />

      {/* PROJECTS SECTION */}
      <section id="projects" className="scroll-mt-28 relative z-10 px-6">
        <div className="w-full max-w-7xl mx-auto">
          <ProjectMosaic heading={<SectionHeading>Projects.</SectionHeading>} />
        </div>
      </section>

      <Divider />

      {/* INTERESTS SECTION */}
      <section id="interests" className="scroll-mt-28 relative z-10 px-6">
        <div className="max-w-7xl w-full mx-auto">
            <div className="mb-8 md:mb-10"><SectionHeading>Beyond Work.</SectionHeading></div>
            <BeyondWork />
        </div>
      </section>

      <Divider space="pt-28 md:pt-44" />

     {/* CONTACT SECTION */}
      <section id="contact" className="scroll-mt-28 relative z-10 px-6 pb-24">
        <div className="mx-auto w-full max-w-7xl">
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
      <SoftSelection />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/hipocampus" element={<HipocampusProject />} />
        <Route path="/internships/teamlink" element={<TeamLinkProject />} />
        <Route path="/projects/realseq" element={<RealSeqProject />} />
        <Route path="/projects/tamales" element={<TamalesProject />} />
        <Route path="/projects/econometrics" element={<EconometricsProject />} />
        <Route path="/projects/scu-content" element={<SCUContentProject />} />
        <Route path="/projects/tshirt" element={<TShirtProject />} />
        <Route path="/internships/everpure" element={<EverpureInternship />} />
        <Route path="/internships/crocs" element={<CrocsProject />} />
        <Route path="/campus/informs" element={<InformsProject />} />
      </Routes>
    </>
  );
}
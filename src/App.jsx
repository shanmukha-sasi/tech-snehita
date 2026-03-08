import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Brain, 
  UserCheck, 
  Cpu, 
  TrendingUp, 
  MapPin, 
  DollarSign, 
  Lock, 
  Globe, 
  Smartphone, 
  Zap,
  ChevronRight,
  Target,
  Users,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [activeSection, setActiveSection] = useState(0);

  // Mirific Theme Colors
  const colors = {
    navy: '#001f3f',
    gold: '#D4AF37',
    bronze: '#CD7F32',
    silver: '#E5E4E2',
    glass: 'rgba(15, 23, 42, 0.7)'
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const GlassCard = ({ children, className = "" }) => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 shadow-2xl hover:shadow-gold/10 transition-all duration-500 ${className}`}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-amber-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-slate-800/50 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-amber-600 to-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-amber-900/20">
              <Shield className="text-slate-950" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">TECHSNEHITA <span className="text-amber-500 italic">PATHAKAM</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-slate-400">
            <a href="#intro" className="hover:text-amber-500 transition-colors">Intro</a>
            <a href="#problem" className="hover:text-amber-500 transition-colors">The Crisis</a>
            <a href="#curriculum" className="hover:text-amber-500 transition-colors">Curriculum</a>
            <a href="#strategy" className="hover:text-amber-500 transition-colors">Strategy</a>
          </div>
        </div>
      </nav>

      <main className="relative pt-20">
        {/* HERO SECTION */}
        <section id="intro" className="min-h-[90vh] flex items-center justify-center px-6 relative">
          <div className="max-w-5xl text-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/5 text-amber-500 text-xs font-bold uppercase tracking-[0.2em] mb-4"
            >
              Mirific International Initiative
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight"
            >
              Bridging the <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-500 to-amber-700">Digital & Psychological</span> Gap
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
            >
              Transforming Andhra Pradesh Government Schools into world-class centers of excellence. We've built the hardware; now it's time to upgrade the <span className="text-amber-500 font-semibold italic">Software of the mind.</span>
            </motion.p>
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
            >
              <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2">
                Launch Program <ChevronRight size={18} />
              </button>
              <button className="px-8 py-4 bg-slate-900/50 border border-slate-700 hover:border-amber-500/50 rounded-xl transition-all backdrop-blur-md">
                View Pilot Phase
              </button>
            </motion.div>
          </div>
        </section>

        {/* THE PROBLEM STATEMENT */}
        <section id="problem" className="py-24 px-6 bg-slate-950/40">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-2">The Problem Statement</h2>
              <h3 className="text-4xl font-bold text-white">Why This Is Urgent</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <GlassCard className="border-l-4 border-l-red-500/50">
                <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 text-red-500">
                  <Lock size={28} />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">The Digital Trap</h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  10-year-olds are active online without a "Digital Shield." Cyber-bullying, data theft, and predatory content are silent threats to our youth.
                </p>
              </GlassCard>

              <GlassCard className="border-l-4 border-l-blue-500/50">
                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                  <TrendingUp size={28} />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">Institutional Vitality</h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Countering the perception that private schools offer better exposure. We make Government schools the leaders in "Future-Tech" education.
                </p>
              </GlassCard>

              <GlassCard className="border-l-4 border-l-purple-500/50">
                <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 text-purple-500">
                  <Brain size={28} />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">The Focus Crisis</h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  "Reel" culture and mobile addiction are barriers to learning. If a student cannot control their mind, they cannot master their subjects.
                </p>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* CORE PILLARS / CURRICULUM */}
        <section id="curriculum" className="py-24 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-2">Core Pillars</h2>
              <h3 className="text-4xl font-bold text-white">The TechSnehita Curriculum</h3>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <GlassCard className="group">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-amber-500/10 rounded-2xl text-amber-500 group-hover:scale-110 transition-transform">
                    <Shield size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-4">Cyber Security & Social Media Intelligence Awareness</h4>
                    <ul className="space-y-3 text-slate-400 text-sm">
                      <li className="flex gap-2">
                        <ChevronRight className="text-amber-500 shrink-0" size={16} />
                        <span><strong>Safe Usage:</strong> Training on End 2 End encryption, 2 Factor Authentication, and identifying fake news.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-amber-500 shrink-0" size={16} />
                        <span><strong>Threat ID:</strong> Identifying Phishing, Malware, and Online Scams.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-amber-500 shrink-0" size={16} />
                        <span><strong>Digital Identity:</strong> Managing digital footprints for future career safety.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="group">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-500 group-hover:scale-110 transition-transform">
                    <Brain size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-4">Psychology & Behavioral Health</h4>
                    <ul className="space-y-3 text-slate-400 text-sm">
                      <li className="flex gap-2">
                        <ChevronRight className="text-emerald-500 shrink-0" size={16} />
                        <span><strong>Addiction Recovery:</strong> Reclaiming time from gaming and social media apps.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-emerald-500 shrink-0" size={16} />
                        <span><strong>Stress Management:</strong> Handling emotional challenges of the modern world.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-emerald-500 shrink-0" size={16} />
                        <span><strong>Tech-Ethics:</strong> Ethical hacking basics and respecting digital privacy.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="group">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500 group-hover:scale-110 transition-transform">
                    <UserCheck size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-4">Holistic Personality & Self-Learning</h4>
                    <ul className="space-y-3 text-slate-400 text-sm">
                      <li className="flex gap-2">
                        <ChevronRight className="text-blue-500 shrink-0" size={16} />
                        <span><strong>Communication Mastery:</strong> Public speaking and logical idea presentation.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-blue-500 shrink-0" size={16} />
                        <span><strong>Self-Learning:</strong> Mastering Khan Academy, YouTube, and global resources.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-blue-500 shrink-0" size={16} />
                        <span><strong>Character Foundation:</strong> Instilling morality to build responsible citizens.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="group">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-purple-500/10 rounded-2xl text-purple-500 group-hover:scale-110 transition-transform">
                    <Cpu size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-4">Tech Advancement & AP Initiatives</h4>
                    <ul className="space-y-3 text-slate-400 text-sm">
                      <li className="flex gap-2">
                        <ChevronRight className="text-purple-500 shrink-0" size={16} />
                        <span><strong>Future-Tech:</strong> Quantum Computing, AI, and Machine Learning.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-purple-500 shrink-0" size={16} />
                        <span><strong>AP Governance:</strong> Infrastructure projects and government tech programs.</span>
                      </li>
                      <li className="flex gap-2">
                        <ChevronRight className="text-purple-500 shrink-0" size={16} />
                        <span><strong>Global Readiness:</strong> Preparing students for the international labor market.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* STRATEGY: THE MIRIFIC MODEL */}
        <section id="strategy" className="py-24 px-6 bg-slate-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 space-y-6">
                <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-2">The Mirific Model</h2>
                <h3 className="text-4xl font-bold text-white">Direct Mentorship Strategy</h3>
                <p className="text-slate-400">
                  We move away from one-time seminars. We propose a hands-on, high-frequency engagement model that ensures sustainable behavioral change.
                </p>
                <div className="space-y-4">
                  {[
                    { title: "Specialized Mentors", desc: "Recruiting 'Tech-Friends' for school clusters.", icon: Users },
                    { title: "High Frequency", desc: "1-2 high-impact sessions per week per school.", icon: Zap },
                    { title: "Job Creation", desc: "Prestigious career paths for AP's skilled youth.", icon: Award }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-xl border border-slate-800 bg-slate-950/40">
                      <item.icon className="text-amber-500 shrink-0" size={24} />
                      <div>
                        <h5 className="font-bold text-white">{item.title}</h5>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex-1 w-full">
                <GlassCard className="aspect-square flex items-center justify-center relative border-dashed border-slate-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent rounded-2xl" />
                  <div className="text-center space-y-4 z-10">
                    <MapPin size={64} className="text-amber-500 mx-auto mb-4" />
                    <h4 className="text-3xl font-bold text-white">Pilot Phase: Krishna</h4>
                    <p className="text-slate-400 max-w-sm">
                      Central educational hub with urban/rural diversity. Progress dashboards provided by Mirific.
                    </p>
                    <div className="mt-8 pt-8 border-t border-slate-700/50 flex justify-around w-full">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">100%</div>
                        <div className="text-[10px] text-slate-500 uppercase">Monitoring</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">Weekly</div>
                        <div className="text-[10px] text-slate-500 uppercase">Audit</div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        {/* FINANCIALS */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <GlassCard className="bg-gradient-to-br from-slate-900 to-slate-950 border-amber-500/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                 <DollarSign size={120} />
               </div>
               <h3 className="text-3xl font-bold text-white mb-8">Financial & Human Capital Value</h3>
               <div className="grid md:grid-cols-2 gap-12 mb-12">
                 <div>
                   <div className="text-5xl font-black text-amber-500 mb-2">₹35,000</div>
                   <div className="text-sm text-slate-500 uppercase tracking-widest">Monthly Remuneration per Mentor</div>
                 </div>
                 <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-sm">Prevents State Brain-Drain</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-sm">High-Tier Education at Fraction of Cost</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-sm">Saves Crores in Cyber-crime costs</span>
                    </div>
                 </div>
               </div>
               <p className="text-slate-500 italic text-sm border-t border-slate-800 pt-6">
                 "We are building a generation of students who are technically skilled, psychologically strong, and ethically grounded."
               </p>
            </GlassCard>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="py-24 px-6 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-slate-900 border border-slate-800 text-amber-500 font-bold mb-4">
               <Target size={20} /> MISSION SUPERIORITY
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Leaving Private Schools <span className="text-amber-500">Behind.</span>
            </h2>
            <p className="text-slate-400 text-lg">
              TechSnehita Pathakam is the final piece of the puzzle. We have the buildings, we have the books, and now, we will have the visionary students.
            </p>
            <div className="pt-8 flex justify-center gap-6">
               <div className="w-20 h-1 bg-amber-500/20 rounded-full" />
               <div className="w-20 h-1 bg-amber-500 rounded-full" />
               <div className="w-20 h-1 bg-amber-500/20 rounded-full" />
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-950 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-300">MIRIFIC INTERNATIONAL PVT LTD</span>
            <span className="text-slate-700">|</span>
            <span>LEARN • EARN • GROW</span>
          </div>
          <div>© 2026 Strategic Implementation Proposal. All Rights Reserved.</div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        html { scroll-behavior: smooth; }
      `}} />
    </div>
  );
};

export default App;

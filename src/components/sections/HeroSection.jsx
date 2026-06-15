import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, MeshDistortMaterial, Ring } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

// EXACT IMPORT PATH FOR YOUR FOLDER STRUCTURE
import { MagneticButton, PremiumHeading } from './ui/Animations';

const projects = [
  {
    num: "01",
    title: "WRATHREADER",
    category: "FULL STACK WEB APP",
    description: "A high-octane content publishing ecosystem. Designed with high-contrast UI layouts and backed by deep optimized Java queries for bulletproof read performance.",
    tech: ["REACT", "JAVA", "SPRING BOOT", "POSTGRESQL"],
    liveUrl: "#",
    githubUrl: "https://github.com/SoulehBhat/WrathReader"
  },
  {
    num: "02",
    title: "CRYPTOPORTFOLIO",
    category: "BLOCKCHAIN TRACKER",
    description: "A hardened portfolio tracker running real-time asset analysis. Built around high-density typography rendering massive data streams cleanly without performance drops.",
    tech: ["REACT", "FASTAPI", "PYTHON", "TAILWIND"],
    liveUrl: "#",
    githubUrl: "https://github.com/SoulehBhat/CryptoPortfolioTracker"
  }
];

const GlowOrb = ({ position, color, speed, activeState }) => {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      const currentSpeed = activeState ? speed * 3 : speed; 
      meshRef.current.rotation.x += 0.005 * currentSpeed;
      meshRef.current.rotation.y += 0.01 * currentSpeed;
      const targetScale = activeState ? 1.5 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);
    }
  });
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1.4, 64, 64]} />
      <MeshDistortMaterial color={color} envMapIntensity={1} clearcoat={1} metalness={0.9} roughness={0.1} distort={activeState ? 0.6 : 0.4} speed={activeState ? 3 : 1.5} />
    </mesh>
  );
};

const CameraRig = ({ activeState }) => {
  useFrame((state) => {
    const targetZ = activeState === 'contact' ? 2 : activeState === 'projects' ? 4 : 6;
    const targetY = activeState === 'projects' ? -0.5 : 0; 
    state.camera.position.lerp(new THREE.Vector3(0, targetY, targetZ), 0.04);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

const HolographicPortal = ({ activeState }) => {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.z = state.clock.elapsedTime * (activeState ? 0.5 : 0.2); 
  });
  return (
    <group ref={groupRef} visible={!!activeState}>
      <Ring args={[2.5, 2.55, 64]} position={[0, 0, 0.5]}><meshBasicMaterial color={activeState === 'projects' ? "#ffffff" : "#00ffff"} transparent opacity={0.3} side={THREE.DoubleSide} /></Ring>
      <Ring args={[2.8, 2.82, 64]} position={[0, 0, 0.2]}><meshBasicMaterial color={activeState === 'projects' ? "#00ffff" : "#ff0055"} transparent opacity={0.2} side={THREE.DoubleSide} /></Ring>
    </group>
  );
};

const Icons = {
  github: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
  email: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="#00ffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="20 6 9 17 4 12"/></svg>,
  external: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
};

const ContactCard = ({ icon, title, value, onClick, highlightColor }) => (
  <motion.div whileHover={{ y: -2, backgroundColor: "rgba(255,255,255,0.03)" }} whileTap={{ scale: 0.98 }} onClick={onClick} className="group flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-black/40 cursor-pointer transition-all relative overflow-hidden">
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-r from-transparent via-${highlightColor} to-transparent`} />
    <div className={`relative z-10 p-2.5 rounded-lg bg-white/5 border border-white/5 group-hover:border-${highlightColor}/30 transition-colors`}>{icon}</div>
    <div className="relative z-10"><h4 className="text-[10px] text-gray-500 font-mono mb-1 uppercase tracking-wider">{title}</h4><p className="text-sm font-medium text-gray-200 tracking-wide group-hover:text-white transition-colors">{value}</p></div>
  </motion.div>
);

export default function HeroSection() {
  const [activeModal, setActiveModal] = useState(null);
  const [copied, setCopied] = useState(false);

  const openModal = (modalName) => {
    setActiveModal(modalName);
    window.history.pushState(null, '', `#${modalName}`);
  };

  const closeModal = () => {
    setActiveModal(null);
    window.history.replaceState(null, '', window.location.pathname); 
  };

  useEffect(() => {
    const handlePopState = () => setActiveModal(null);
    const handleEsc = (e) => e.key === 'Escape' && closeModal();
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("soulehbhat999@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
          <CameraRig activeState={activeModal} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
          <pointLight position={[-10, 5, -2]} intensity={1.5} color="#ff0055" />
          <pointLight position={[10, -5, 2]} intensity={1.5} color="#00ffff" />
          <Stars radius={80} depth={40} count={activeModal ? 3000 : 1500} factor={4} saturation={0.5} fade speed={1} />
          <GlowOrb position={[-3, 1.5, -1]} color="#ff0055" speed={0.2} activeState={activeModal} />
          <GlowOrb position={[3, -1.5, -1]} color="#00ffff" speed={0.3} activeState={activeModal} />
          <HolographicPortal activeState={activeModal} />
        </Canvas>
      </div>

      <AnimatePresence>
        {!activeModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.98, filter: "blur(5px)" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col justify-between h-full py-12 pointer-events-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-4 uppercase tracking-[0.2em] text-xs text-gray-500 font-mono">
              <div>[ PORTFOLIO_V1.0 ]</div>
              <div className="hidden sm:block">KL university</div>
            </div>
            <div className="my-auto max-w-4xl">
              <motion.p className="text-[#ff0055] font-mono tracking-widest uppercase text-xs mb-6 font-bold">// CREATIVE DEVELOPER & ENGINEER</motion.p>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight select-none drop-shadow-2xl mb-4">
                <PremiumHeading text="Mohmmad Souleh" /> <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white/20">Bhat.</span>
              </h1>
              <motion.div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-400 font-mono">
                <span className="flex items-center gap-2"><span className="h-1 w-1 bg-[##7FFFD4] rounded-full" /> Java Full-Stack Developer</span>
                <span className="flex items-center gap-2"><span className="h-1 w-1 bg-[#ff0055] rounded-full" /> Full Stack Developer</span>
                <span className="flex items-center gap-2"><span className="h-1 w-1 bg-[#ff0053] rounded-full" /> AI Engineer</span>
              </motion.div>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-t border-white/10 pt-6">
              <p className="text-xs text-gray-500 max-w-sm font-mono leading-relaxed">SYSTEM STANDBY. READY FOR INITIALIZATION.</p>
              <div className="flex gap-4">
                <MagneticButton primary={true} onClick={() => openModal('projects')}>Explore Projects</MagneticButton>
                <MagneticButton primary={false} onClick={() => openModal('contact')}>Initialize Contact</MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.4 } }} className="absolute inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-black/40 cursor-pointer" onClick={closeModal}>
            {activeModal === 'contact' && (
              <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 10, filter: "blur(10px)" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="w-full max-w-md relative cursor-default" onClick={(e) => e.stopPropagation()}>
                <div className="absolute inset-0 bg-[#0a0a0a]/90 rounded-2xl backdrop-blur-3xl border border-white/10 shadow-2xl" />
                <div className="relative z-10 p-8 rounded-2xl pointer-events-auto">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h2 className="text-[#00ffff] font-mono text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#00ffff] rounded-full animate-pulse" /> SECURE CHANNEL OPEN</h2>
                      <h3 className="text-2xl font-black text-white tracking-tight uppercase">Communicate.</h3>
                    </div>
                    <button onClick={closeModal} className="relative z-50 p-2 rounded-full bg-white/5 border border-white/5 hover:bg-[#ff0055] transition-colors duration-300 group cursor-pointer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
                  </div>
                  <div className="flex flex-col gap-3">
                    <ContactCard icon={Icons.linkedin} title="Professional Network" value="Mohammad Souleh" highlightColor="[#00ffff]" onClick={() => window.open('https://www.linkedin.com/in/mohmmad-souleh-a1272839a/', '_blank')} />
                    <ContactCard icon={Icons.github} title="Code Repository" value="@SoulehBhat" highlightColor="[#ff0055]" onClick={() => window.open('https://github.com/SoulehBhat', '_blank')} />
                    <ContactCard icon={copied ? Icons.check : Icons.email} title="Direct Comm-Link" value={copied ? "COPIED TO CLIPBOARD" : "soulehbhat999@gmail.com"} highlightColor="white" onClick={copyEmail} />
                  </div>
                </div>
              </motion.div>
            )}

            {activeModal === 'projects' && (
              <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 10, filter: "blur(10px)" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="w-full max-w-6xl relative cursor-default" onClick={(e) => e.stopPropagation()}>
                <div className="absolute inset-0 bg-[#0a0a0a]/95 rounded-2xl backdrop-blur-3xl border border-white/10 shadow-2xl" />
                <div className="relative z-10 p-6 md:p-10 rounded-2xl pointer-events-auto h-[80vh] flex flex-col">
                  <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-6 shrink-0">
                    <div>
                      <h2 className="text-[#00ffff] font-mono text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#00ffff] rounded-full animate-pulse" /> ARCHIVE ACCESS GRANTED</h2>
                      <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight uppercase">System Deployments.</h3>
                    </div>
                    <button onClick={closeModal} className="relative z-50 p-2 rounded-full bg-white/5 border border-white/5 hover:bg-[#ff0055] transition-colors duration-300 group cursor-pointer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
                  </div>
                  <div className="overflow-y-auto pr-2 custom-scrollbar flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
                      {projects.map((project, index) => (
                        <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="group border border-white/10 p-6 md:p-8 flex flex-col justify-between relative bg-black/50 hover:bg-black hover:border-white/30 transition-all duration-300 rounded-xl">
                          <div className="absolute top-0 right-0 p-4 text-right font-mono text-3xl font-black text-white/5 group-hover:text-[#00ffff]/10 transition-colors pointer-events-none">{project.num}</div>
                          <div>
                            <span className="text-[10px] font-mono text-[#00ffff] uppercase tracking-widest block mb-2">// {project.category}</span>
                            <h3 className="text-2xl font-bold tracking-tight mb-3 uppercase group-hover:text-white text-gray-200 transition-colors">{project.title}</h3>
                            <p className="text-gray-400 font-sans text-sm mb-6 leading-relaxed">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-8">
                              {project.tech.map((tech, i) => <span key={i} className="px-2 py-1 text-[9px] font-mono bg-white/5 border border-white/10 text-gray-300 tracking-wider rounded-md">{tech}</span>)}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 font-mono text-[10px] uppercase font-bold hover:bg-white hover:text-black transition-all">{Icons.github} Source</a>
                            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white text-black font-mono text-[10px] uppercase font-bold hover:bg-[#00ffff] hover:text-black transition-all">Launch {Icons.external}</a>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
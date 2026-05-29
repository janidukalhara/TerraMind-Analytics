import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Globe, AlertTriangle } from "lucide-react";
import logoImg from "@assets/Screenshot_2026-05-29_101554_1780030627503.png";
import bgVideo from "@assets/0529_1780030153219.mp4";

const ZONES = [
  { zone: "Pettah", risk: "HIGH", color: "text-orange-400", border: "border-orange-400/30" },
  { zone: "Colombo Central", risk: "MEDIUM", color: "text-yellow-400", border: "border-yellow-400/30" },
  { zone: "Borella", risk: "CRITICAL", color: "text-red-400", border: "border-red-400/30" },
  { zone: "Wellawatte", risk: "MEDIUM", color: "text-yellow-400", border: "border-yellow-400/30" },
  { zone: "Kelaniya", risk: "HIGH", color: "text-orange-400", border: "border-orange-400/30" },
  { zone: "Moratuwa", risk: "LOW", color: "text-green-400", border: "border-green-400/30" },
  { zone: "Nugegoda", risk: "HIGH", color: "text-orange-400", border: "border-orange-400/30" },
  { zone: "Kotte", risk: "MEDIUM", color: "text-yellow-400", border: "border-yellow-400/30" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
});

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5, delay },
});

export default function Welcome() {
  const [, navigate] = useLocation();
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center select-none bg-black">

      {/* Instant dark fallback */}
      <div
        className="absolute inset-0"
        style={{ zIndex: 0, background: "radial-gradient(ellipse at 50% 40%, #071a20 0%, #000 70%)" }}
      />

      {/* Lazy video — fades in when ready */}
      <motion.video
        autoPlay muted loop playsInline preload="none"
        onCanPlay={() => setVideoReady(true)}
        initial={{ opacity: 0 }}
        animate={{ opacity: videoReady ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 1 }}
      >
        <source src={bgVideo} type="video/mp4" />
      </motion.video>

      {/* Overlay */}
      <div className="absolute inset-0" style={{ zIndex: 2, background: "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.84) 100%)" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3, background: "radial-gradient(ellipse at 50% 38%, rgba(6,182,212,0.09) 0%, transparent 65%)" }} />

      {/* Top bar */}
      <motion.div {...fadeIn(0.15)} className="absolute top-5 left-4 right-4 sm:top-7 sm:left-8 sm:right-8 flex items-center justify-between" style={{ zIndex: 10 }}>
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[0.62rem] font-mono text-white/55 uppercase tracking-[0.18em]">All Systems Nominal</span>
        </div>
        <span className="hidden sm:block text-[0.65rem] font-mono text-white/35 tracking-wide">EcoTrace '26 · Smart Landfill Track</span>
      </motion.div>

      {/* Main content */}
      <div className="relative flex flex-col items-center text-center px-4 sm:px-6 max-w-2xl w-full" style={{ zIndex: 10 }}>

        {/* Circle logo — smaller than before */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.4, 0.64, 1] }}
          className="mb-4 sm:mb-5"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              className="absolute rounded-full"
              style={{ width: 130, height: 130, background: "radial-gradient(circle, rgba(6,182,212,0.22) 0%, transparent 70%)" }}
              animate={{ scale: [1, 1.14, 1], opacity: [0.7, 0.15, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <div
              className="relative overflow-hidden"
              style={{
                width: 110,
                height: 110,
                borderRadius: "50%",
                border: "1.5px solid rgba(6,182,212,0.38)",
                boxShadow: "0 0 24px rgba(6,182,212,0.28), inset 0 0 16px rgba(0,0,0,0.4)",
              }}
            >
              <img src={logoImg} alt="TerraMind" className="w-full h-full object-cover" draggable={false} loading="eager" />
            </div>
          </div>
        </motion.div>

        {/* Tag */}
        <motion.div {...fadeUp(0.28)}>
          <span className="inline-block text-[0.6rem] sm:text-[0.65rem] font-mono text-cyan-400 uppercase tracking-[0.25em] mb-3">
            Predictive Intelligence Platform
          </span>
        </motion.div>

        {/* Brand name */}
        <motion.div {...fadeUp(0.38)}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none">
            <span className="text-white">Terra</span><span className="text-cyan-400">Mind</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/38 font-light tracking-[0.22em] uppercase mt-1.5">Analytics</p>
        </motion.div>

        {/* Tagline */}
        <motion.p {...fadeUp(0.50)} className="text-white/52 text-xs sm:text-sm max-w-lg mt-4 leading-relaxed px-2">
          Turning public data into proactive waste decisions.{" "}
          <span className="text-white/32">Predictive surge intelligence for Sri Lanka's municipal councils — powered by Hybrid AI.</span>
        </motion.p>

        {/* Feature pills */}
        <motion.div {...fadeUp(0.62)} className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-5">
          {[
            { icon: Zap, label: "Gemini AI Engine" },
            { icon: AlertTriangle, label: "Real-time Surge Alerts" },
            { icon: Globe, label: "330+ Local Authorities" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-[0.63rem] font-mono px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/42 backdrop-blur-sm">
              <Icon className="h-2.5 w-2.5 text-cyan-400" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div {...fadeUp(0.74)} className="mt-7">
          <motion.button
            onClick={() => navigate("/dashboard")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative flex items-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 rounded-xl font-semibold text-sm overflow-hidden cursor-pointer"
            style={{ background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 55%, #0e7490 100%)", color: "#fff", boxShadow: "0 0 26px rgba(6,182,212,0.32)" }}
          >
            <motion.span className="absolute inset-0 bg-white/15" initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.42 }} />
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>

      {/* Zone ticker — hidden on very small screens */}
      <motion.div {...fadeIn(1.0)} className="absolute bottom-5 sm:bottom-7 left-0 right-0 px-4 sm:px-6 hidden sm:block" style={{ zIndex: 10 }}>
        <p className="text-[0.55rem] font-mono text-white/22 uppercase tracking-[0.2em] text-center mb-2">Live Risk Intelligence — Colombo Zones</p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {ZONES.map(({ zone, risk, color, border }, i) => (
            <motion.div
              key={zone}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 1.05 + i * 0.06 }}
              className={`flex items-center gap-1 text-[0.62rem] font-mono border ${border} bg-black/30 rounded px-2 py-0.5 backdrop-blur-sm`}
            >
              <span className={`font-bold ${color} text-[0.55rem]`}>⬥</span>
              <span className={`font-semibold ${color}`}>{risk}</span>
              <span className="text-white/30">{zone}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

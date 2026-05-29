import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Globe, AlertTriangle } from "lucide-react";
import logoImg from "@assets/Screenshot_2026-05-29_101554_1780030282447.png";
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
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5, delay },
});

export default function Welcome() {
  const [, navigate] = useLocation();

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center select-none bg-black">

      {/* ── Video background ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Dark overlay — keeps text legible over any video content */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.80) 100%)",
        }}
      />

      {/* Subtle teal vignette to tie the video into the brand palette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(6,182,212,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Top status bar ── */}
      <motion.div
        {...fadeIn(0.2)}
        className="absolute top-7 left-8 right-8 flex items-center justify-between"
        style={{ zIndex: 10 }}
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[0.7rem] font-mono text-white/60 uppercase tracking-[0.2em]">
            All Systems Nominal
          </span>
        </div>
        <span className="hidden sm:block text-[0.7rem] font-mono text-white/40 tracking-wide">
          EcoTrace '26 &nbsp;·&nbsp; Smart Landfill Track
        </span>
      </motion.div>

      {/* ── Main content ── */}
      <div
        className="relative flex flex-col items-center text-center px-6 max-w-3xl w-full"
        style={{ zIndex: 10 }}
      >
        {/* Logo image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.34, 1.4, 0.64, 1] }}
          className="mb-4"
        >
          <img
            src={logoImg}
            alt="TerraMind Analytics"
            className="w-48 h-auto drop-shadow-[0_0_32px_rgba(6,182,212,0.4)]"
            draggable={false}
          />
        </motion.div>

        {/* Category tag */}
        <motion.div {...fadeUp(0.32)}>
          <span className="inline-block text-[0.65rem] font-mono text-cyan-400 uppercase tracking-[0.28em] mb-5">
            Predictive Intelligence Platform
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.46)}
          className="text-white/60 text-sm sm:text-[0.95rem] max-w-xl leading-relaxed"
        >
          Turning public data into proactive waste decisions.{" "}
          <span className="text-white/40">
            Predictive surge intelligence for Sri Lanka's municipal councils — powered by Hybrid AI.
          </span>
        </motion.p>

        {/* Feature pills */}
        <motion.div {...fadeUp(0.58)} className="flex flex-wrap justify-center gap-2 mt-7">
          {[
            { icon: Zap, label: "Gemini AI Engine" },
            { icon: AlertTriangle, label: "Real-time Surge Alerts" },
            { icon: Globe, label: "330+ Local Authorities" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-[0.7rem] font-mono px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/50 backdrop-blur-sm"
            >
              <Icon className="h-3 w-3 text-cyan-400" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* Get Started CTA */}
        <motion.div {...fadeUp(0.72)} className="mt-9">
          <motion.button
            onClick={() => navigate("/dashboard")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative flex items-center gap-3 px-9 py-4 rounded-xl font-semibold text-[0.95rem] overflow-hidden cursor-pointer shadow-[0_0_30px_rgba(6,182,212,0.3)]"
            style={{
              background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 60%, #0e7490 100%)",
              color: "#fff",
            }}
          >
            {/* Shine sweep */}
            <motion.span
              className="absolute inset-0 bg-white/15"
              initial={{ x: "-100%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.45 }}
            />
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>

      {/* ── Zone risk ticker — bottom ── */}
      <motion.div
        {...fadeIn(1.0)}
        className="absolute bottom-7 left-0 right-0 px-6"
        style={{ zIndex: 10 }}
      >
        <p className="text-[0.58rem] font-mono text-white/30 uppercase tracking-[0.22em] text-center mb-2.5">
          Live Risk Intelligence — Colombo Zones
        </p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {ZONES.map(({ zone, risk, color, border }, i) => (
            <motion.div
              key={zone}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 1.05 + i * 0.07 }}
              className={`flex items-center gap-1.5 text-[0.65rem] font-mono border ${border} bg-black/30 rounded px-2.5 py-1 backdrop-blur-sm`}
            >
              <span className={`font-bold ${color}`}>⬥</span>
              <span className={`font-semibold ${color}`}>{risk}</span>
              <span className="text-white/40">{zone}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

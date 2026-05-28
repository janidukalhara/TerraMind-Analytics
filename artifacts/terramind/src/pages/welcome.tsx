import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowRight, Zap, Globe, AlertTriangle } from "lucide-react";

const PARTICLES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 5,
}));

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
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5, delay },
});

export default function Welcome() {
  const [, navigate] = useLocation();

  return (
    <div className="relative min-h-screen w-full bg-background overflow-hidden flex flex-col items-center justify-center select-none">

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Central radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[800px] h-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary) / 0.12) 0%, transparent 65%)",
          }}
        />
      </div>

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/50"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -28, 0], opacity: [0.15, 0.6, 0.15] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Top status bar */}
      <motion.div
        {...fadeIn(0.1)}
        className="absolute top-7 left-8 right-8 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[0.7rem] font-mono text-muted-foreground uppercase tracking-[0.2em]">
            All Systems Nominal
          </span>
        </div>
        <span className="hidden sm:block text-[0.7rem] font-mono text-muted-foreground tracking-wide">
          EcoTrace '26 &nbsp;·&nbsp; Smart Landfill Track
        </span>
      </motion.div>

      {/* Main content column */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl w-full">

        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-7"
        >
          <div className="relative flex items-center justify-center w-[88px] h-[88px] mx-auto">
            <div className="absolute inset-0 rounded-2xl border border-primary/25 bg-primary/5" />
            <motion.div
              className="absolute inset-0 rounded-2xl border border-primary/50"
              animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <ShieldAlert className="h-10 w-10 text-primary relative z-10" />
          </div>
        </motion.div>

        {/* Category tag */}
        <motion.div {...fadeUp(0.3)}>
          <span className="inline-block text-[0.68rem] font-mono text-primary uppercase tracking-[0.28em] mb-5">
            Predictive Intelligence Platform
          </span>
        </motion.div>

        {/* Brand name */}
        <motion.div {...fadeUp(0.42)}>
          <h1 className="text-6xl sm:text-8xl font-extrabold tracking-tight leading-none mb-1">
            <span className="text-foreground">Terra</span>
            <span className="text-primary">Mind</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground font-light tracking-[0.18em] uppercase mt-2">
            Analytics
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.56)}
          className="text-muted-foreground text-sm sm:text-base max-w-xl mt-6 leading-relaxed"
        >
          Turning public data into proactive waste decisions.{" "}
          <span className="text-foreground/60">
            Predictive surge intelligence for Sri Lanka's municipal councils — powered by Hybrid AI.
          </span>
        </motion.p>

        {/* Feature pills */}
        <motion.div {...fadeUp(0.68)} className="flex flex-wrap justify-center gap-2 mt-8">
          {[
            { icon: Zap, label: "Gemini AI Engine" },
            { icon: AlertTriangle, label: "Real-time Surge Alerts" },
            { icon: Globe, label: "330+ Local Authorities" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-[0.72rem] font-mono px-3.5 py-1.5 rounded-full border border-border/50 bg-card/30 text-muted-foreground backdrop-blur-sm"
            >
              <Icon className="h-3 w-3 text-primary" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* Get Started CTA */}
        <motion.div {...fadeUp(0.82)} className="mt-10">
          <motion.button
            onClick={() => navigate("/dashboard")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative flex items-center gap-3 px-9 py-4 rounded-xl font-semibold text-[0.95rem] bg-primary text-primary-foreground overflow-hidden cursor-pointer shadow-lg"
          >
            <motion.span
              className="absolute inset-0 bg-white/10"
              initial={{ x: "-100%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.45 }}
            />
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>

      {/* Zone alerts ticker — bottom */}
      <motion.div
        {...fadeIn(1.0)}
        className="absolute bottom-7 left-0 right-0 px-6"
      >
        <p className="text-[0.6rem] font-mono text-muted-foreground uppercase tracking-[0.22em] text-center mb-3">
          Live Risk Intelligence — Colombo Zones
        </p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {ZONES.map(({ zone, risk, color, border }, i) => (
            <motion.div
              key={zone}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 1.05 + i * 0.07 }}
              className={`flex items-center gap-1.5 text-[0.68rem] font-mono border ${border} bg-card/25 rounded px-2.5 py-1 backdrop-blur-sm`}
            >
              <span className={`font-bold ${color}`}>⬥</span>
              <span className={`font-semibold ${color}`}>{risk}</span>
              <span className="text-muted-foreground">{zone}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

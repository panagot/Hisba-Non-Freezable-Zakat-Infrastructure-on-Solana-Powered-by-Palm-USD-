"use client";

import { motion } from "framer-motion";
import { RECIPIENTS } from "@/lib/mock-data";
import { formatPUSD } from "@/lib/utils";

const COUNTRY_COORDS: Record<string, [number, number]> = {
  PS: [560, 218],
  SD: [551, 290],
  YE: [585, 270],
  SY: [560, 200],
  BD: [710, 245],
  PK: [685, 218],
  ID: [780, 320],
  GB: [475, 150],
  EG: [540, 230],
  LB: [555, 205],
  SO: [580, 305],
  AF: [670, 215],
};

export function WorldMap() {
  const max = Math.max(...RECIPIENTS.map((r) => r.totalReceived));
  return (
    <div className="surface relative overflow-hidden p-6">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
      <svg
        viewBox="0 0 960 480"
        className="relative w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="pulse-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gold-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <WorldOutline />

        {RECIPIENTS.map((r, i) => {
          const coord = COUNTRY_COORDS[r.countryCode];
          if (!coord) return null;
          const [x, y] = coord;
          const intensity = r.totalReceived / max;
          const radius = 4 + intensity * 14;
          return (
            <g key={r.id}>
              <motion.circle
                cx={x}
                cy={y}
                r={radius * 3}
                fill={i % 2 === 0 ? "url(#pulse-grad)" : "url(#gold-grad)"}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.35, 0.1, 0.35],
                }}
                transition={{
                  duration: 3 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
              <motion.circle
                cx={x}
                cy={y}
                r={radius}
                fill={i % 2 === 0 ? "var(--primary)" : "var(--gold)"}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <title>
                  {`${r.flag} ${r.country} · ${formatPUSD(r.totalReceived, { compact: true })} PUSD · ${formatPUSD(r.beneficiaries, { compact: true })} people`}
                </title>
              </motion.circle>
              <motion.text
                x={x + radius + 6}
                y={y + 4}
                fontSize="10"
                fill="var(--foreground-muted)"
                fontFamily="var(--font-mono), monospace"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                {r.flag} {r.countryCode}
              </motion.text>
            </g>
          );
        })}
      </svg>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-4">
        <Legend dot="primary" label="Active recipient" />
        <Legend dot="gold" label="Featured · larger receipt" />
        <p className="text-[10px] text-[var(--foreground-dim)]">
          Pulse intensity ∝ cumulative PUSD received.
        </p>
        <p className="text-right text-[10px] text-[var(--foreground-dim)]">
          {RECIPIENTS.length} recipients · 12 countries
        </p>
      </div>
    </div>
  );
}

function Legend({ dot, label }: { dot: "primary" | "gold"; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={
          "h-2 w-2 rounded-full " +
          (dot === "primary" ? "bg-[var(--primary)]" : "bg-[var(--gold)]")
        }
      />
      <p className="text-[11px] text-[var(--foreground-muted)]">{label}</p>
    </div>
  );
}

function WorldOutline() {
  return (
    <g
      stroke="var(--border-strong)"
      strokeWidth="0.5"
      fill="var(--background-elev-2)"
      fillOpacity="0.4"
    >
      <path d="M150 80 L 280 70 L 340 90 L 380 130 L 360 180 L 280 200 L 220 220 L 150 200 L 120 150 Z" />
      <path d="M380 140 L 460 130 L 510 160 L 540 200 L 530 240 L 480 250 L 430 240 L 400 200 Z" />
      <path d="M480 250 L 560 250 L 610 280 L 600 340 L 540 380 L 470 360 L 460 310 Z" />
      <path d="M540 200 L 600 210 L 640 250 L 620 290 L 580 280 L 560 250 Z" />
      <path d="M540 110 L 620 95 L 700 110 L 760 130 L 800 150 L 830 170 L 850 200 L 820 230 L 770 240 L 700 230 L 660 220 L 620 220 L 580 210 Z" />
      <path d="M700 230 L 760 240 L 810 260 L 830 290 L 800 320 L 750 330 L 700 320 L 670 290 Z" />
      <path d="M750 330 L 820 340 L 850 370 L 820 410 L 770 420 L 720 400 L 720 360 Z" />
      <path d="M180 280 L 230 270 L 280 290 L 290 340 L 270 400 L 230 440 L 180 430 L 150 380 L 150 320 Z" />
    </g>
  );
}

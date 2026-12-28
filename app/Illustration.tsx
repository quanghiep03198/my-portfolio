"use client";
import { motion, useReducedMotion } from "motion/react";

const series = (n: number) => Array.from({ length: n }, (_, i) => i);
function Parcel({ x, y, size = 38 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 38})`}>
      <path fill="#fff" d="M0 0l38 19-38 19-38-19Z" />
      <path fill="#dce8ff" d="M-38 19L0 38v36l-38-19Z" />
      <path fill="#a7c3ff" d="M38 19L0 38v36l38-19Z" />
      <path fill="#316aff" d="M-23 11.5l38 19v12l8-4v-12l-38-19Z" />
      <path fill="white" d="M-32 34l16 8v10l-16-8Z" />
      <path d="M-29 39l10 5m-10-2l6 3" />
    </g>
  );
}

export default function Illustration() {
  const reduced = useReducedMotion();
  return (
    <svg
      className="drawing"
      aria-hidden="true"
      viewBox="0 0 560 430"
      stroke="#245bef"
      strokeWidth="1.35"
      strokeLinejoin="round"
      fill="none"
    >
      <defs>
        <pattern id="grid" width="48" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 0L48 24M0 24L48 0" stroke="#c3d6ff" strokeWidth=".8" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".48" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="mask">
          <ellipse
            cx="282"
            cy="245"
            rx="310"
            ry="190"
            fill="url(#fade)"
            stroke="none"
          />
        </mask>
        <linearGradient id="blue" x2="1" y2="1">
          <stop stopColor="#6698ff" />
          <stop offset="1" stopColor="#134bea" />
        </linearGradient>
      </defs>
      <path
        d="M0 0H560V430H0Z"
        fill="url(#grid)"
        mask="url(#mask)"
        stroke="none"
      />
      <g strokeDasharray="5 5">
        <path d="M45 245l174 87 250-125-86-43M130 210l-62-31 110-55M323 364l130-65-54-27" />
      </g>
      {[
        [45, 245],
        [130, 210],
        [323, 364],
        [383, 164],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="#fff" />
      ))}
      <path d="M114 204l145 73 162-81-147-74Z" fill="#c3d6ff" stroke="none" />
      {/* Warehouse and corrugated roof */}
      <path fill="#e1ecff" d="M119 109l137 69v94l-137-69Z" />
      {series(22).map((i) => (
        <path
          key={i}
          stroke="#98b9ff"
          strokeWidth="1"
          d={`M${124 + i * 6} ${112 + i * 3}v87`}
        />
      ))}
      <path fill="#fff" d="M256 178l78-78 78 0v94l-156 78Z" />
      <path fill="#adc9ff" d="M110 108l84-84 144 72-84 84Z" />
      {series(15).map((i) => (
        <path
          key={i}
          d={`M${116 + i * 9.6} ${111 + i * 4.8}l84-84`}
          stroke="#588cff"
        />
      ))}
      <path fill="#fff" d="M194 24h84l144 72h-84Z" />
      <path d="M254 180l84-84h84v7h-81l-87 86Z" fill="#386eff" />
      <g transform="matrix(1 .5 0 1 135 134)">
        <rect width="101" height="21" fill="#306bff" />
        {series(6).map((i) => (
          <path
            key={i}
            stroke="white"
            d={`M${4 + i * 16} 4h13v12h-13Z`}
            fill="#99c3ff"
          />
        ))}
      </g>
      <g transform="matrix(1 -.5 0 1 281 197)">
        <path fill="url(#blue)" d="M0 0h75v62H0Z" />
        {series(5).map((i) => (
          <path stroke="#c9dfff" key={i} d={`M0 ${4 * i}h75`} />
        ))}
        <path d="M87 19h28v43H87Z" fill="#bed5ff" />
        <path d="M92 24h18v13H92Z" fill="white" />
      </g>
      {/* Conveyor and RFID gate */}
      <path d="M276 236l81-40 132 66-81 40Z" fill="#fff" />
      {series(21).map((i) => (
        <path
          key={i}
          d={`M${280 + i * 6} ${238 + i * 3}l80-40`}
          stroke="#8db3ff"
          strokeWidth="3"
        />
      ))}
      <path d="M276 236l132 66v12l-132-66Z" fill="#adcaff" />
      <path d="M408 302l81-40v12l-81 40Z" fill="#326bff" />
      <path
        d="M312 266v16l8 4v-16M396 308v14l8 4v-14M477 280v14l8-4v-14"
        fill="#b5ceff"
      />
      <Parcel x={326} y={173} size={27} />
      <path d="M408 222v-78l-87 44v71l9 5v-70l70-35v59Z" fill="#2965ff" />
      <path d="M321 188l87-44 10 5-88 45Z" fill="#a6c7ff" />
      <path d="M418 149v78l-10-5v-68Z" fill="#fff" />
      <Parcel x={421} y={218} size={32} />
      <Parcel x={124} y={203} />
      <Parcel x={205} y={244} />
      <Parcel x={126} y={245} />
      <Parcel x={126} y={209} />
      {/* Wireless telemetry */}
      <g transform="translate(460 103)" strokeWidth="4" strokeLinecap="round">
        <circle r="4" fill="#245bef" />
        {[12, 23, 34].map((r, i) => (
          <motion.path
            key={r}
            d={`M${-r * 0.8} ${-r * 0.8}q${r * 0.8} ${-r * 0.75} ${r * 1.6} 0`}
            animate={reduced ? { opacity: 1 } : { opacity: [1, 0.45, 1] }}
            transition={{ duration: 2.8, delay: i * 0.35, repeat: Infinity }}
          />
        ))}
      </g>
      <path d="M460 113v48l-45 23M83 215v-78l41-21" strokeDasharray="4 4" />
      <circle cx="83" cy="137" r="5" fill="#2965ff" />
      <g transform="translate(198 366)">
        <rect width="114" height="32" rx="6" fill="white" />
        <path
          d="M21 11q-5 5 0 10m-4-13q-8 8 0 16m11-13q5 5 0 10m4-13q8 8 0 16"
          strokeWidth="1.7"
        />
        <circle cx="24.5" cy="16" r="2" fill="#245bef" />
        <text
          x="47"
          y="21"
          fill="#245bef"
          stroke="none"
          fontFamily="monospace"
          fontSize="14"
          letterSpacing="2"
        >
          RFID
        </text>
      </g>
      <path d="M255 366v-36l72-36v-44" strokeDasharray="4 4" />
      <circle cx="327" cy="250" r="4" fill="white" />
    </svg>
  );
}

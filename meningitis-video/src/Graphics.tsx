import React from "react";
import { C } from "./theme";

/* ------------------------------------------------------------------ */
/* Shared flat-vector brain                                            */
/* ------------------------------------------------------------------ */
export const Brain: React.FC<{ fill?: string; fold?: string }> = ({
  fill = C.brain,
  fold = C.brainFold,
}) => (
  <g>
    {/* lobes built from overlapping circles for a soft flat silhouette */}
    {[
      [-62, -18, 46],
      [-30, -48, 44],
      [12, -54, 44],
      [52, -36, 44],
      [72, 4, 38],
      [44, 30, 40],
      [0, 22, 48],
      [-44, 26, 40],
      [-72, 6, 34],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={fill} />
    ))}
    {/* cerebellum + stem */}
    <ellipse cx={40} cy={66} rx={30} ry={18} fill={fold} />
    <rect x={10} y={56} width={18} height={44} rx={9} fill={fold} />
    {/* folds */}
    <g fill="none" stroke={fold} strokeWidth={6} strokeLinecap="round">
      <path d="M-70 -14 C-54 -30 -40 -6 -24 -24 C-10 -40 4 -18 18 -34" />
      <path d="M-58 22 C-42 8 -28 30 -12 14 C2 0 16 24 30 8 C44 -6 58 14 74 0" />
      <path d="M-52 -50 C-36 -64 -18 -40 0 -56 C16 -70 36 -46 56 -60" />
      <path d="M-40 46 C-28 34 -14 50 -2 40" />
    </g>
  </g>
);

/* ------------------------------------------------------------------ */
/* Consistent flat character (bust).  viewBox 0 0 200 200              */
/* ------------------------------------------------------------------ */
export type Mood = "neutral" | "pain" | "sick" | "confused";

const Face: React.FC<{ mood: Mood }> = ({ mood }) => {
  const eye = C.hair;
  if (mood === "pain") {
    return (
      <g stroke={eye} strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d="M80 80 L92 86 L80 92" />
        <path d="M120 80 L108 86 L120 92" />
        <path d="M88 110 C94 104 106 104 112 110" />
      </g>
    );
  }
  if (mood === "sick") {
    return (
      <g>
        <g stroke={eye} strokeWidth={4.5} strokeLinecap="round" fill="none">
          <path d="M80 86 C84 82 90 82 94 86" />
          <path d="M106 86 C110 82 116 82 120 86" />
        </g>
        <ellipse cx={100} cy={110} rx={9} ry={7} fill={C.hair} />
      </g>
    );
  }
  if (mood === "confused") {
    return (
      <g>
        <circle cx={87} cy={86} r={5} fill={eye} />
        <circle cx={113} cy={86} r={5} fill={eye} />
        <g stroke={eye} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M78 72 L94 76" />
          <path d="M106 70 C112 64 118 66 122 70" />
          <path d="M90 110 C96 106 100 114 110 108" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <circle cx={87} cy={86} r={5} fill={eye} />
      <circle cx={113} cy={86} r={5} fill={eye} />
      <path
        d="M90 106 C96 111 104 111 110 106"
        stroke={eye}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
};

export const Person: React.FC<{
  mood?: Mood;
  headTilt?: number;
  children?: React.ReactNode; // arms / overlays drawn above body
  neckGlow?: number;
}> = ({ mood = "neutral", headTilt = 0, children, neckGlow = 0 }) => (
  <g>
    {/* shirt */}
    <path
      d="M28 200 C28 154 58 138 100 138 C142 138 172 154 172 200 Z"
      fill={C.teal}
    />
    <path d="M86 138 L100 156 L114 138 Z" fill={C.tealDark} />
    {/* neck */}
    <rect x={88} y={108} width={24} height={36} rx={6} fill={C.skinShade} />
    {neckGlow > 0 && (
      <rect
        x={84}
        y={110}
        width={32}
        height={32}
        rx={10}
        fill={C.red}
        opacity={0.55 * neckGlow}
      />
    )}
    {/* head */}
    <g style={{ transformOrigin: "100px 126px", rotate: `${headTilt}deg` }}>
      <circle cx={66} cy={86} r={9} fill={C.skinShade} />
      <circle cx={134} cy={86} r={9} fill={C.skinShade} />
      <ellipse cx={100} cy={82} rx={40} ry={44} fill={C.skin} />
      <path
        d="M60 78 C58 44 80 34 100 34 C124 34 144 46 140 78 C132 62 118 56 100 58 C84 58 68 64 60 78 Z"
        fill={C.hair}
      />
      <Face mood={mood} />
    </g>
    {children}
  </g>
);

/** A flat arm: shoulder -> hand, with a round skin hand. */
export const Arm: React.FC<{
  from: [number, number];
  ctrl: [number, number];
  to: [number, number];
}> = ({ from, ctrl, to }) => (
  <g>
    <path
      d={`M${from[0]} ${from[1]} Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`}
      stroke={C.teal}
      strokeWidth={20}
      strokeLinecap="round"
      fill="none"
    />
    <circle cx={to[0]} cy={to[1]} r={12} fill={C.skin} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Symptom icons. Each receives a local animation frame `t`.          */
/* ------------------------------------------------------------------ */
type IconProps = { t: number };

export const ThermometerIcon: React.FC<IconProps> = ({ t }) => {
  const level = Math.min(1, Math.max(0, (t - 6) / 24)); // mercury rises
  const mercuryTop = 150 - level * 104;
  const wave = (i: number) => Math.sin(t / 6 + i) * 4;
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <g fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" opacity={level}>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${132 + i * 18} ${56 + wave(i)} C${142 + i * 18} ${70 + wave(i)} ${122 + i * 18} ${84 + wave(i)} ${132 + i * 18} ${98 + wave(i)}`}
          />
        ))}
      </g>
      <rect x={78} y={26} width={44} height={140} rx={22} fill={C.white} />
      <circle cx={100} cy={160} r={30} fill={C.white} />
      <rect x={90} y={mercuryTop} width={20} height={166 - mercuryTop} rx={10} fill={C.red} />
      <circle cx={100} cy={160} r={20} fill={C.red} />
      {[50, 72, 94, 116].map((y) => (
        <rect key={y} x={56} y={y} width={16} height={5} rx={2.5} fill={C.cyan} />
      ))}
    </svg>
  );
};

export const HeadacheIcon: React.FC<IconProps> = ({ t }) => {
  const pulse = 0.6 + 0.4 * Math.abs(Math.sin(t / 5));
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <Person mood="pain">
        <Arm from={[46, 176]} ctrl={[34, 130]} to={[60, 96]} />
        <Arm from={[154, 176]} ctrl={[166, 130]} to={[140, 96]} />
      </Person>
      <g
        stroke={C.red}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
        opacity={pulse}
        style={{ transformOrigin: "100px 70px", scale: `${0.9 + 0.12 * pulse}` }}
      >
        <path d="M100 24 L100 8" />
        <path d="M62 36 L50 22" />
        <path d="M138 36 L150 22" />
        <path d="M44 62 L26 56" />
        <path d="M156 62 L174 56" />
        <path d="M86 18 L80 4" />
        <path d="M114 18 L120 4" />
      </g>
    </svg>
  );
};

export const StiffNeckIcon: React.FC<IconProps> = ({ t }) => {
  const glow = 0.5 + 0.5 * Math.abs(Math.sin(t / 6));
  const tilt = Math.sin(t / 10) * 3;
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <Person mood="pain" headTilt={tilt} neckGlow={glow}>
        <Arm from={[154, 176]} ctrl={[168, 140]} to={[118, 124]} />
      </Person>
      <g stroke={C.red} strokeWidth={5} strokeLinecap="round" fill="none" opacity={glow}>
        <path d="M62 112 C54 120 54 132 62 140" />
        <path d="M48 104 C36 118 36 134 48 148" />
      </g>
    </svg>
  );
};

export const NauseaIcon: React.FC<IconProps> = ({ t }) => {
  const spin = t * 6;
  const drop = (t % 30) / 30;
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <Person mood="sick">
        <Arm from={[150, 178]} ctrl={[150, 140]} to={[112, 118]} />
      </Person>
      <g style={{ transformOrigin: "160px 40px", rotate: `${spin}deg` }}>
        <path
          d="M160 40 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 -2 a16 16 0 1 1 30 6"
          stroke={C.teal}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <g style={{ transformOrigin: "40px 40px", rotate: `${-spin}deg` }}>
        <path
          d="M40 40 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 -2 a16 16 0 1 1 30 6"
          stroke={C.teal}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <path
        d="M78 0 C72 10 72 16 78 18 C84 16 84 10 78 0 Z"
        fill={C.cyan}
        transform={`translate(-4 ${124 + drop * 40})`}
        opacity={1 - drop}
      />
    </svg>
  );
};

export const LightSensitivityIcon: React.FC<IconProps> = ({ t }) => {
  const squint = 0.55 + 0.25 * Math.abs(Math.sin(t / 8)); // eyelid openness
  const rayPulse = 0.7 + 0.3 * Math.sin(t / 4);
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* light source */}
      <g style={{ transformOrigin: "164px 40px", rotate: `${t * 2}deg` }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x={161}
            y={8}
            width={6}
            height={14}
            rx={3}
            fill="#FFE27A"
            transform={`rotate(${i * 45} 164 40)`}
          />
        ))}
      </g>
      <circle cx={164} cy={40} r={16} fill="#FFE27A" />
      <g stroke="#FFE27A" strokeWidth={5} strokeLinecap="round" opacity={rayPulse}>
        <path d="M142 62 L118 82" />
        <path d="M150 74 L130 98" />
        <path d="M134 54 L108 70" />
      </g>
      {/* eye */}
      <g style={{ transformOrigin: "88px 120px", scale: `1 ${squint}` }}>
        <path
          d="M20 120 C50 76 126 76 156 120 C126 164 50 164 20 120 Z"
          fill={C.white}
        />
        <circle cx={88} cy={120} r={26} fill={C.cyan} />
        <circle cx={88} cy={120} r={11} fill={C.navy} />
        <circle cx={96} cy={112} r={5} fill={C.white} />
      </g>
      <g stroke={C.red} strokeWidth={5} strokeLinecap="round" opacity={1 - squint + 0.2}>
        <path d="M40 170 L52 160" />
        <path d="M88 178 L88 164" />
        <path d="M136 170 L124 160" />
      </g>
    </svg>
  );
};

export const ConfusionIcon: React.FC<IconProps> = ({ t }) => (
  <svg viewBox="0 0 200 200" width="100%" height="100%">
    <Person mood="confused" headTilt={Math.sin(t / 12) * 5}>
      <Arm from={[150, 178]} ctrl={[172, 120]} to={[136, 60]} />
    </Person>
    {[
      { x: 30, y: 48, s: 38, d: 0 },
      { x: 158, y: 30, s: 30, d: 2 },
      { x: 16, y: 110, s: 26, d: 4 },
    ].map((q, i) => (
      <text
        key={i}
        x={q.x}
        y={q.y + Math.sin(t / 7 + q.d) * 6}
        fontSize={q.s}
        fontWeight={900}
        fill={i === 1 ? C.cyan : C.white}
        fontFamily="Montserrat, sans-serif"
      >
        ?
      </text>
    ))}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Emergency + hospital                                               */
/* ------------------------------------------------------------------ */
export const AlertTriangle: React.FC = () => (
  <svg viewBox="0 0 200 180" width="100%" height="100%">
    <path
      d="M100 10 C108 10 112 14 116 21 L192 152 C198 164 192 172 178 172 L22 172 C8 172 2 164 8 152 L84 21 C88 14 92 10 100 10 Z"
      fill={C.red}
    />
    <rect x={90} y={56} width={20} height={64} rx={10} fill={C.white} />
    <circle cx={100} cy={144} r={12} fill={C.white} />
  </svg>
);

export const Hospital: React.FC<{ blink: number }> = ({ blink }) => (
  <svg viewBox="0 0 260 220" width="100%" height="100%">
    <rect x={10} y={208} width={240} height={8} rx={4} fill={C.cyan} opacity={0.4} />
    <rect x={30} y={90} width={200} height={120} rx={8} fill={C.white} />
    <rect x={80} y={40} width={100} height={170} rx={8} fill={C.bone} />
    {/* cross sign */}
    <circle cx={130} cy={86} r={34} fill={C.red} />
    <rect x={122} y={64} width={16} height={44} rx={3} fill={C.white} />
    <rect x={108} y={78} width={44} height={16} rx={3} fill={C.white} />
    {/* windows */}
    {[50, 190].map((x) =>
      [112, 150].map((y) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={22} height={22} rx={4} fill={C.cyan} />
      )),
    )}
    <rect x={112} y={158} width={36} height={52} rx={6} fill={C.navyLight} />
    {/* siren */}
    <rect x={118} y={28} width={24} height={14} rx={6} fill={C.red} opacity={0.5 + 0.5 * blink} />
    <g stroke={C.red} strokeWidth={4} strokeLinecap="round" opacity={blink}>
      <path d="M108 24 L98 16" />
      <path d="M152 24 L162 16" />
      <path d="M130 20 L130 8" />
    </g>
  </svg>
);

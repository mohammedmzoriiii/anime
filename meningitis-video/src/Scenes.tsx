import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  Brain,
  ConfusionIcon,
  HeadacheIcon,
  Hospital,
  LightSensitivityIcon,
  NauseaIcon,
  StiffNeckIcon,
  ThermometerIcon,
} from "./Graphics";
import { bodyFont, C, headingFont, pop, sec, tween } from "./theme";

/** Fades/scales the whole scene in at start and out at end. */
const SceneShell: React.FC<{ children: React.ReactNode; fadeOut?: boolean }> = ({
  children,
  fadeOut = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const inP = tween(frame, [0, 12], [0, 1]);
  const outP = fadeOut ? tween(frame, [durationInFrames - 10, durationInFrames], [0, 1]) : 0;
  return (
    <AbsoluteFill
      style={{
        opacity: inP * (1 - outP),
        scale: `${0.96 + 0.04 * inP + 0.04 * outP}`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Kicker: React.FC<{ text: string; color?: string; at?: number }> = ({
  text,
  color = C.cyan,
  at = 4,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        width: "100%",
        textAlign: "center",
        opacity: tween(frame, [at, at + 12], [0, 1]),
        translate: `0 ${tween(frame, [at, at + 12], [24, 0])}px`,
      }}
    >
      <span
        style={{
          fontFamily: bodyFont,
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 8,
          color,
          padding: "12px 28px",
          border: `3px solid ${color}`,
          borderRadius: 999,
        }}
      >
        {text}
      </span>
    </div>
  );
};

/* ================================================================== */
/* 1. OPENING                                                          */
/* ================================================================== */
export const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const headIn = pop(frame, 2, 20);
  const brainGlow = tween(frame, [18, 36], [0, 1]);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  const ring = (frame % 45) / 45;
  return (
    <SceneShell>
      <AbsoluteFill style={{ alignItems: "center" }}>
        <svg
          viewBox="0 0 600 700"
          width={620}
          style={{ position: "absolute", top: 330, scale: `${headIn}` }}
        >
          {/* pulse rings around brain */}
          <circle
            cx={300}
            cy={250}
            r={170 + ring * 120}
            fill="none"
            stroke={C.cyan}
            strokeWidth={4}
            opacity={(1 - ring) * 0.5 * brainGlow}
          />
          {/* neck + shoulders */}
          <path
            d="M120 700 C120 600 190 560 300 560 C410 560 480 600 480 700 Z"
            fill={C.navyLight}
            stroke={C.cyan}
            strokeWidth={5}
          />
          <rect x={250} y={430} width={100} height={150} rx={30} fill={C.navyLight} stroke={C.cyan} strokeWidth={5} />
          {/* head */}
          <ellipse cx={142} cy={300} rx={26} ry={44} fill={C.navyLight} stroke={C.cyan} strokeWidth={5} />
          <ellipse cx={458} cy={300} rx={26} ry={44} fill={C.navyLight} stroke={C.cyan} strokeWidth={5} />
          <path
            d="M300 70 C410 70 460 150 460 260 C460 390 390 480 300 480 C210 480 140 390 140 260 C140 150 190 70 300 70 Z"
            fill={C.navyLight}
            stroke={C.cyan}
            strokeWidth={6}
          />
          {/* brain glow + brain */}
          <ellipse cx={300} cy={230} rx={150} ry={118} fill={C.cyan} opacity={0.18 * brainGlow * (0.7 + 0.3 * pulse)} />
          <g transform="translate(300 232) scale(1.25)" opacity={brainGlow}>
            <Brain />
          </g>
        </svg>
        {/* title */}
        <div style={{ position: "absolute", top: 1100, width: "100%", textAlign: "center" }}>
          <div
            style={{
              fontFamily: headingFont,
              fontWeight: 900,
              fontSize: 132,
              color: C.white,
              letterSpacing: 4,
              opacity: tween(frame, [14, 28], [0, 1]),
              translate: `0 ${tween(frame, [14, 28], [40, 0])}px`,
            }}
          >
            MENINGITIS
          </div>
          <div
            style={{
              marginTop: 18,
              display: "inline-block",
              fontFamily: headingFont,
              fontWeight: 800,
              fontSize: 64,
              color: C.white,
              background: C.red,
              padding: "10px 34px",
              borderRadius: 16,
              scale: `${pop(frame, 30, 16)}`,
            }}
          >
            KNOW THE SIGNS!
          </div>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* ================================================================== */
/* 2. EXPLANATION – cross-section with meninges, then inflammation      */
/* ================================================================== */
const mix = (a: string, b: string, p: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * p)).join(",")})`;
};

const Label: React.FC<{
  x: number;
  y: number;
  lineTo: [number, number];
  text: string;
  color: string;
  opacity: number;
}> = ({ x, y, lineTo, text, color, opacity }) => (
  <g opacity={opacity}>
    <path d={`M${lineTo[0]} ${lineTo[1]} L${x - 14} ${y - 12}`} stroke={color} strokeWidth={4} />
    <circle cx={lineTo[0]} cy={lineTo[1]} r={8} fill={color} />
    <text x={x} y={y} fill={color} fontSize={40} fontWeight={800} fontFamily={bodyFont}>
      {text}
    </text>
  </g>
);

export const ExplanationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const inflame = tween(frame, [sec(3.6), sec(4.6)], [0, 1]); // ~ "the protective layers…"
  const pulse = 0.5 + 0.5 * Math.sin(frame / 5);
  const meningesColor = mix(C.teal, C.red, inflame);
  const cx = 540;
  const cy = 880;
  const dots = Array.from({ length: 16 }).map((_, i) => {
    const a = (i / 16) * Math.PI * 2 + 0.2;
    return { x: cx + Math.cos(a) * 292, y: cy + Math.sin(a) * 292, d: i * 2 };
  });
  return (
    <SceneShell>
      <Kicker text="WHAT IS MENINGITIS?" />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
        <g style={{ transformOrigin: `${cx}px ${cy}px`, scale: `${pop(frame, 4, 20)}` }}>
          {/* inflammation glow */}
          <circle
            cx={cx}
            cy={cy}
            r={330 + 18 * pulse * inflame}
            fill={C.red}
            opacity={0.22 * inflame}
          />
          {/* skull */}
          <circle cx={cx} cy={cy} r={330} fill={C.bone} />
          {/* meninges: dura / arachnoid / pia */}
          <circle cx={cx} cy={cy} r={308} fill={meningesColor} />
          <circle cx={cx} cy={cy} r={292} fill={mix("#0B4F6C", "#7F1D1D", inflame)} />
          <circle cx={cx} cy={cy} r={276} fill={meningesColor} opacity={0.85} />
          {/* brain tissue */}
          <circle cx={cx} cy={cy} r={264} fill={C.navyLight} />
          <g transform={`translate(${cx} ${cy + 6}) scale(2.35)`}>
            <Brain />
          </g>
          {/* bacteria / inflamed spots */}
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={9 * pop(frame, sec(4.2) + d.d, 10)}
              fill={C.white}
              stroke={C.red}
              strokeWidth={4}
            />
          ))}
        </g>
        <Label
          x={640}
          y={470}
          lineTo={[cx + 150, cy - 300]}
          text="SKULL"
          color={C.bone}
          opacity={tween(frame, [24, 36], [0, 1]) * (1 - inflame)}
        />
        <Label
          x={120}
          y={1262}
          lineTo={[cx - 196, cy + 220]}
          text={inflame > 0.5 ? "INFLAMED MENINGES" : "MENINGES"}
          color={inflame > 0.5 ? C.red : C.cyan}
          opacity={tween(frame, [40, 52], [0, 1])}
        />
      </svg>
      {/* tag line */}
      <div
        style={{
          position: "absolute",
          top: 1320,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily: headingFont,
          fontWeight: 800,
          fontSize: 50,
          color: C.white,
          opacity: tween(frame, [sec(4.4), sec(4.9)], [0, 1]),
        }}
      >
        <span style={{ color: C.red }}>INFLAMMATION</span>
        <br />
        AROUND THE BRAIN
      </div>
    </SceneShell>
  );
};

/* ================================================================== */
/* 3. SYMPTOMS                                                          */
/* ================================================================== */
type Symptom = {
  label: string;
  at: number; // seconds, absolute timeline (synced with VO)
  Icon: React.FC<{ t: number }>;
};

export const SYMPTOMS: Symptom[] = [
  { label: "High Fever", at: 14.0, Icon: ThermometerIcon },
  { label: "Severe Headache", at: 15.5, Icon: HeadacheIcon },
  { label: "Stiff Neck", at: 17.1, Icon: StiffNeckIcon },
  { label: "Vomiting", at: 18.5, Icon: NauseaIcon },
  { label: "Light Sensitivity", at: 19.8, Icon: LightSensitivityIcon },
  { label: "Confusion", at: 21.7, Icon: ConfusionIcon },
];

export const SymptomsScene: React.FC<{ sceneStart: number }> = ({ sceneStart }) => {
  const frame = useCurrentFrame();
  return (
    <SceneShell>
      <Kicker text="KEY SYMPTOMS" />
      <div
        style={{
          position: "absolute",
          top: 330,
          width: "100%",
          textAlign: "center",
          fontFamily: headingFont,
          fontWeight: 900,
          fontSize: 76,
          color: C.white,
          opacity: tween(frame, [6, 18], [0, 1]),
        }}
      >
        WATCH FOR
      </div>
      <div
        style={{
          position: "absolute",
          top: 460,
          left: 70,
          right: 70,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 34,
        }}
      >
        {SYMPTOMS.map(({ label, at, Icon }, i) => {
          const start = sec(at) - sceneStart - 3;
          const p = pop(frame, start, 16);
          const active = tween(frame, [start, start + 8], [0, 1]) * (1 - tween(frame, [start + 40, start + 55], [0, 1]));
          return (
            <div
              key={label}
              style={{
                height: 300,
                borderRadius: 36,
                background: C.panel,
                border: `4px solid ${active > 0.05 ? C.red : C.navyLight}`,
                boxShadow: active > 0.05 ? `0 0 ${40 * active}px rgba(239,68,68,${0.5 * active})` : "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: Math.min(1, p * 1.5),
                scale: `${p}`,
                translate: `${(i % 2 === 0 ? -1 : 1) * Math.round((1 - p) * 60)}px 0`,
              }}
            >
              <div style={{ width: 210, height: 210 }}>
                <Icon t={Math.max(0, frame - start)} />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: bodyFont,
                  fontWeight: 800,
                  fontSize: 40,
                  color: C.white,
                }}
              >
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

/* ================================================================== */
/* 4. EMERGENCY                                                         */
/* ================================================================== */
export const EmergencyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = 0.5 + 0.5 * Math.sin(frame / 3.2);
  const ring = (frame % 24) / 24;
  return (
    <SceneShell>
      <AbsoluteFill style={{ background: C.red, opacity: 0.1 + 0.1 * flash }} />
      <Kicker text="EMERGENCY" color={C.red} at={0} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={{ position: "absolute", top: 380, width: 420, height: 380 }}>
          <svg viewBox="0 0 420 380" width={420} height={380} style={{ position: "absolute" }}>
            <circle
              cx={210}
              cy={210}
              r={150 + ring * 110}
              fill="none"
              stroke={C.red}
              strokeWidth={8}
              opacity={1 - ring}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 50,
              width: 300,
              height: 270,
              scale: `${pop(frame, 0, 14) * (1 + 0.04 * flash)}`,
            }}
          >
            <AlertTriangle />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 820,
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 84,
            color: C.white,
            textAlign: "center",
            lineHeight: 1.05,
            opacity: tween(frame, [6, 16], [0, 1]),
          }}
        >
          MEDICAL
          <br />
          <span style={{ color: C.red }}>EMERGENCY</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 1050,
            width: 360,
            height: 300,
            scale: `${pop(frame, 14, 16)}`,
            translate: `${tween(frame, [14, 30], [-200, 0])}px 0`,
          }}
        >
          <Hospital blink={flash} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* ================================================================== */
/* 5. FINAL                                                             */
/* ================================================================== */
export const FinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = tween(frame, [4, 40], [0, 1]);
  const ecg =
    "M0 60 L170 60 L195 60 L215 20 L240 110 L265 0 L290 90 L310 60 L520 60 L545 60 L565 30 L585 80 L600 60 L760 60";
  return (
    <SceneShell fadeOut={false}>
      <AbsoluteFill style={{ alignItems: "center" }}>
        {/* shield with heart */}
        <svg viewBox="0 0 240 280" width={300} style={{ position: "absolute", top: 300, scale: `${pop(frame, 0, 18)}` }}>
          <path
            d="M120 8 L220 46 C220 150 186 226 120 270 C54 226 20 150 20 46 Z"
            fill={C.teal}
          />
          <path
            d="M120 20 L208 54 C206 148 176 214 120 254 Z"
            fill={C.tealDark}
            opacity={0.5}
          />
          <path
            d="M120 196 C70 160 60 130 70 110 C80 88 110 88 120 112 C130 88 160 88 170 110 C180 130 170 160 120 196 Z"
            fill={C.white}
            style={{ transformOrigin: "120px 140px", scale: `${1 + 0.06 * Math.abs(Math.sin(frame / 6))}` }}
          />
        </svg>
        {/* ECG line */}
        <svg viewBox="0 0 760 120" width={860} style={{ position: "absolute", top: 690 }}>
          <path
            d={ecg}
            fill="none"
            stroke={C.cyan}
            strokeWidth={7}
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - draw}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            top: 860,
            width: 940,
            textAlign: "center",
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 100,
            lineHeight: 1.04,
            color: C.white,
            opacity: tween(frame, [8, 20], [0, 1]),
            translate: `0 ${tween(frame, [8, 20], [40, 0])}px`,
          }}
        >
          EARLY DETECTION
          <br />
          <span style={{ color: C.cyan }}>SAVES LIVES</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 1230,
            fontFamily: bodyFont,
            fontWeight: 700,
            fontSize: 46,
            color: C.white,
            background: C.red,
            padding: "18px 40px",
            borderRadius: 20,
            scale: `${pop(frame, sec(2.0), 16)}`,
          }}
        >
          Seek immediate medical attention.
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

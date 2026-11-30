import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  EmergencyScene,
  ExplanationScene,
  FinalScene,
  OpeningScene,
  SymptomsScene,
} from "./Scenes";
import { bodyFont, C, FPS, pop, sec, tween } from "./theme";

/* Scene timeline (seconds). Synced to the narration in public/voiceover.m4a */
const SCENES = {
  opening: [0, 5],
  explanation: [5, 12.1],
  symptoms: [12.1, 23],
  emergency: [23, 25.8],
  final: [25.8, 30],
} as const;

/* Subtitles: [start, end, text] in seconds, matching the voice-over timing. */
const SUBTITLES: [number, number, string][] = [
  [0.7, 3.0, "Meningitis. Know the signs."],
  [5.2, 8.5, "Meningitis is inflammation of the meninges,"],
  [8.5, 12.0, "the protective layers around the brain and spinal cord."],
  [12.2, 13.85, "Watch for these symptoms."],
  [14.0, 15.4, "High fever."],
  [15.5, 17.0, "Severe headache."],
  [17.1, 18.4, "Stiff neck."],
  [18.5, 19.7, "Vomiting."],
  [19.8, 21.6, "Sensitivity to light."],
  [21.7, 23.1, "And confusion."],
  [23.4, 25.7, "This is a medical emergency."],
  [25.85, 27.85, "Early detection saves lives."],
  [27.85, 30, "Seek immediate medical attention."],
];

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 38%, ${C.navyLight} 0%, ${C.navy} 55%, ${C.navyDeep} 100%)`,
      }}
    >
      {/* soft dotted grid for a medical-infographic feel */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.18 }}>
        <defs>
          <pattern id="dots" width={60} height={60} patternUnits="userSpaceOnUse">
            <circle cx={30} cy={30} r={2.5} fill={C.cyan} />
          </pattern>
        </defs>
        <rect
          width={1080}
          height={2000}
          fill="url(#dots)"
          y={-((frame * 0.6) % 60)}
        />
      </svg>
      {/* top brand bar */}
      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
          fontFamily: bodyFont,
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: 6,
          color: C.textSoft,
        }}
      >
        <svg width={40} height={40} viewBox="0 0 40 40">
          <rect x={14} y={2} width={12} height={36} rx={3} fill={C.red} />
          <rect x={2} y={14} width={36} height={12} rx={3} fill={C.red} />
        </svg>
        HEALTH AWARENESS
      </div>
    </AbsoluteFill>
  );
};

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const current = SUBTITLES.find(([s, e]) => t >= s && t < e);
  if (!current) return null;
  const [s, e, text] = current;
  const start = sec(s);
  const end = sec(e);
  const p = pop(frame, start, 8);
  const out = tween(frame, [end - 4, end], [0, 1]);
  return (
    <div
      style={{
        position: "absolute",
        top: 1470,
        left: 70,
        right: 70,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 800,
          fontSize: 52,
          lineHeight: 1.25,
          color: C.white,
          textAlign: "center",
          background: "rgba(6,18,43,0.82)",
          border: `3px solid ${C.cyan}`,
          borderRadius: 26,
          padding: "20px 36px",
          opacity: Math.min(1, p) * (1 - out),
          scale: `${0.9 + 0.1 * p}`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const range = ([a, b]: readonly [number, number]) => ({
  from: sec(a),
  durationInFrames: sec(b) - sec(a),
});

export const MeningitisAwareness: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.navy }}>
    <Background />
    <Sequence name="1 Opening" {...range(SCENES.opening)}>
      <OpeningScene />
    </Sequence>
    <Sequence name="2 Explanation" {...range(SCENES.explanation)}>
      <ExplanationScene />
    </Sequence>
    <Sequence name="3 Symptoms" {...range(SCENES.symptoms)}>
      <SymptomsScene sceneStart={sec(SCENES.symptoms[0])} />
    </Sequence>
    <Sequence name="4 Emergency" {...range(SCENES.emergency)}>
      <EmergencyScene />
    </Sequence>
    <Sequence name="5 Final" {...range(SCENES.final)}>
      <FinalScene />
    </Sequence>
    <Subtitles />
    <Audio src={staticFile("voiceover.m4a")} />
  </AbsoluteFill>
);

export const MyComposition = () => (
  <Composition
    id="MeningitisAwareness"
    component={MeningitisAwareness}
    durationInFrames={30 * FPS}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

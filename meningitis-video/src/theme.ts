import "@fontsource/montserrat/latin-800.css";
import "@fontsource/montserrat/latin-900.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter/latin-800.css";
import { continueRender, delayRender, Easing, interpolate } from "remotion";

export const headingFont = "Montserrat, sans-serif";
export const bodyFont = "Inter, sans-serif";

// Make sure the bundled fonts are loaded before any frame is captured.
if (typeof document !== "undefined") {
  const handle = delayRender("Loading fonts");
  Promise.all(
    ["800 40px Montserrat", "900 40px Montserrat", "700 40px Inter", "800 40px Inter"].map((f) =>
      document.fonts.load(f),
    ),
  ).then(() => continueRender(handle), () => continueRender(handle));
}

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

export const C = {
  navy: "#0A1A3A",
  navyDeep: "#06122B",
  navyLight: "#13295A",
  panel: "#112650",
  cyan: "#22D3EE",
  cyanSoft: "#7DE3F4",
  teal: "#14B8A6",
  tealDark: "#0F8F82",
  white: "#FFFFFF",
  textSoft: "#B9CBEA",
  red: "#EF4444",
  redSoft: "#FCA5A5",
  bone: "#DCE6F2",
  skin: "#F4C7A1",
  skinShade: "#E0A982",
  hair: "#1B2440",
  brain: "#8FDDF0",
  brainFold: "#3BB6D3",
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);

/** Clamped interpolate with a smooth ease-out by default. */
export const tween = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing: (t: number) => number = ease,
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Pop-in spring-like scale (0 -> 1 with slight overshoot). */
export const pop = (frame: number, start: number, dur = 14) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

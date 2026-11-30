# Meningitis Awareness – 30s Reel (Remotion)

Flat-vector, 9:16 (1080×1920), 30 fps, 30 s.

- `src/Composition.tsx` – timeline, subtitles, audio
- `src/Scenes.tsx` – the five scenes
- `src/Graphics.tsx` – flat vector character, brain and symptom icons
- `public/voiceover.m4a` – narration (Kokoro TTS, voice `am_michael`) + soft pad + alert tone

## Voice-over script
| Time | Line |
|---|---|
| 0.7s | Meningitis. Know the signs. |
| 5.2s | Meningitis is inflammation of the meninges, the protective layers around the brain and spinal cord. |
| 12.2s | Watch for these symptoms. |
| 14.0–21.7s | High fever. Severe headache. Stiff neck. Vomiting. Sensitivity to light. And confusion. |
| 23.4s | This is a medical emergency. |
| 25.9s | Early detection saves lives. Seek immediate medical attention. |

## Commands
```bash
npm i
npx remotion studio          # preview
npx remotion render MeningitisAwareness out/meningitis-awareness.mp4 --crf=18
```

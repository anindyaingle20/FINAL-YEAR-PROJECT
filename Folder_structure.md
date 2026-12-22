project/
├── GUIDE.md
├── brief.json
├── agents/          ← 10 agent files (03 removed, 04B added)
├── reference/
│   ├── slides/
│   │   ├── slide-01.pdf  ← ya individual PPT exports
│   │   └── slide-XX.pdf
│   └── motion-reference.mp4   ← optional
├── assets/
│   ├── audio/
│   │   ├── slide-01.wav   ← per-slide voiceovers
│   │   ├── slide-02.wav
│   │   └── slide-XX.wav
│   └── svg/               ← Agent 04A + 04B output
│       ├── slide-01-base.svg    ← PDF elements
│       ├── slide-01-creative.svg ← contextual illustrations
│       └── ...
├── remotion/              ← Agent 06 output
│   ├── package.json
│   ├── remotion.config.ts
│   ├── src/
│   │   ├── index.ts       ← composition registry
│   │   ├── Root.tsx       ← master Series composition
│   │   ├── scenes/
│   │   │   ├── Scene01.tsx
│   │   │   ├── Scene02.tsx
│   │   │   └── SceneXX.tsx
│   │   └── components/    ← reusable: BarChart, Card, RingDiagram, etc.
│   └── public/
│       ├── slide-01.wav
│       └── slide-XX.wav
└── output/
    ├── scene-01.mp4        ← individual scene renders (for QA)
    ├── scene-XX.mp4
    └── FINAL.mp4           ← all scenes stitched
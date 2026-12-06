# AIVideo.com, recut

A concept page by Dhruv Paleja. Not AIVideo.com's official site.

AIVideo.com's seven live Meta ads (Ad Library, 6 Dec 2026) are 7 to 12 minute videos. This repo cuts that same public footage into six finished 30-second ads (1080×1920): one claim each, a hook in frame one, their own captions kept, a progress bar and a "Book a call" end card.

- `tools/tr.py` transcribes the source ads (faster-whisper, word timestamps).
- `tools/cuts.py` lists the six cuts (source, segments, hook, end line).
- `tools/render.py` renders them with ffmpeg + ASS.
- `src/` is the page (Vite, React, Tailwind 4, framer-motion, lenis).

Live: https://aivideo-by-dhruv.chindhru.workers.dev

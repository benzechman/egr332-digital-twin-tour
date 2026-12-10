# Digital Twins on the Power Grid: a 3D Tour

My EGR 332 (Structural Engineering I) final project at Wake Forest, presented December 10, 2026.

It is a presentation built as a 3D scene in the browser (three.js). The camera flies through a transmission line, a substation and an operations center to show how a utility builds and uses a digital twin. The case study is the New York Power Authority (NYPA).

## The story, slide by slide

1. **Hook:** power for New York crosses hundreds of miles of forest and mountains.
2. **What is a digital twin:** the real asset, the digital model, the data link, and analytics.
3. **Scan:** LiDAR flights give the twin its shape.
4. **Sense:** remote sensors on the tower track wire sag live.
5. **Equipment:** analyzers read the gas in transformer oil.
6. **Connect:** the fiber already inside the top wire carries the data home and senses every span.
7. **iSOC:** NYPA's operations center in White Plains, where it all comes together.
8. **Proof:** the 2019 transformer the iSOC caught early.
9. **Line Twin:** my own simplified load model (storm, monitor, inspect).
10. **The payoff:** smarter inspections and real savings.
11. **Limits:** where the twin stops.
12. **Thank you**
13. **Sources**

## Run it

The page loads fonts, modules and an embedded page, so it needs a local web server. Opening `index.html` directly from the file system breaks the layout.

```
python3 -m http.server 8000
```

Then open http://localhost:8000/index.html

- Arrow keys move between slides. F is full screen. N shows notes.
- On slide 9, Space steps through the Line Twin and Esc comes back.
- Open http://localhost:8000/notes.html in a second window for the speaker cues. It follows the deck. Press R to reset the timers.

## Folders

- `index.html`: the deck
- `notes.html`: speaker cue sheet
- `linetwin/`: the Line Twin model (truss solve in `core.js`)
- `lib/`: three.js
- `assets/`: fonts and the NYPA logo
- `docs/NYPA Verified Facts.md`: every fact and number on screen, with its source

## Notes on the numbers

Facts about NYPA come from the sources listed on slide 13 and in `docs/`. Numbers in the Line Twin (wind, ice, sag, member forces) are from my own simplified model, not from NYPA or a design code. The normal band on the 2019 chart is illustrative. Logos belong to their owners and appear for identification only.

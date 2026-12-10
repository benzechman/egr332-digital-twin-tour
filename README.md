# Digital Twins on the Power Grid: EGR 332 Final

**EGR 332 Structural Engineering I**\
Wake Forest University | December 10, 2026

**[Open the presentation](https://benzechman.github.io/egr332-digital-twin-tour/)** (runs in the browser; arrow keys to move, F for full screen)

## Overview

Built my final presentation as a 3D tour in the browser that flies through a transmission line, a substation and an operations center. It shows how a utility builds a digital twin in four steps (LiDAR scan, tower sensors, transformer oil analyzers, and fiber in the top wire), with the New York Power Authority's iSOC in White Plains as the case study.

## Highlights

- Built 13 slides in three.js, each tying one sensor to what it adds to the twin, with all 17 sources on the last slide.
- Built Line Twin, a simplified tower load model: at 90 mph wind and 0.5 in of ice, the worst member reaches 80% of capacity, and capacity is reached at 101 mph.
- Retold NYPA's 2019 catch: the iSOC flagged rising ethylene in a transformer on March 29, and a spare went in on May 10 with no unplanned downtime.

![All 12 slides of the tour, numbered in order](images/overview.jpg)

*The whole tour, slides 1 to 12: the hook, what a twin is, the four steps that build it (scan, sense, equipment, connect), the iSOC, the 2019 catch, my Line Twin model, the payoff, and the limits.*

![Line Twin storm stage: tower members colored by share of capacity under wind and ice](images/line-twin-storm.jpg)

*Line Twin, storm stage: members colored by share of capacity. Numbers are from my own model, not NYPA's.*

**Tools:** three.js, HTML/CSS/JavaScript | **Run it:** `python3 -m http.server`, then open `index.html`

---

More of my work: [github.com/benzechman](https://github.com/benzechman)

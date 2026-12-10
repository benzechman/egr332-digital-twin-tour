# NYPA verified facts (checked against original sources, Dec 8 2026)

Use these on slides. Each line was checked on the source page.

## 1. iSOC: Integrated Smart Operations Center (equipment digital twin)
- Opened December 2017, White Plains HQ. Monitors 16 plants and about 1,400 miles of transmission. (POWER, 2018)
- Runs on GE's Predix platform with GE Asset Performance Management. POWER calls it "digital twin" or "digital avatar" technology. (POWER, 2018)
- 2021: more than 63,000 data points monitoring 283 generation and transmission assets. (NYPA press release, Feb 24 2021)
- CEO: about $7M to build, over $5M in avoided costs in the first ~5 months. Also about $170M in "suboptimal investments" avoided. CEO statements, not audited. (POWER, 2018)

## 2. The 2019 transformer catch (best story)
- GE Kelman DGA-900 dissolved gas analyzers, 3 oil samples a day. Before: once or twice a year.
- Ethylene 214 ppm on March 30 2019 (IEEE condition 3), 312 ppm by April 4.
- Swapped with a spare in a planned outage May 10 2019. Cause: overheated connections. No unplanned downtime.
- Source: T&D World, March 11 2020, written by NYPA engineers.
- Say "replaced with a spare," not "repaired."

## 3. LiDAR twin of the transmission lines
- One quarter of lines flown with LiDAR every year since 2013 (as of 2017).
- NYPA "has created a 'digital twin' of its transmission facilities": structures, power lines, ROW topography, vegetation.
- Trees tall enough to cause an outage within 50 ft of the ROW are flagged as danger trees. Linemen write work orders in a mobile app tied to Maximo.
- Source: T&D World, Aug 8 2017, by NYPA's GIS manager.
- PLS-CADD is NOT named for NYPA. Call it industry standard software only.

## 4. Live line sensors
- LineVision: tower-mounted LiDAR + EMF sensors on 230 kV lines in Franklin and Clinton counties. Dynamic ratings up to 40% more capacity. $376,000 NYSERDA grant application. (NYPA press release, Dec 21 2021; announced deployment)
- Prisma Photonics: uses existing OPGW fiber as a sensor on more than 35 miles, Gilboa to Fraser. Detects icing, galloping, faults; pinpoints to individual towers. No new sensors added. (T&D World, Jan 22 2024, NYPA-authored)
- REMOVE "weather stations at ten towers": not in any source.

## 5. Drones + AI
- Buzz Solutions, Buzz PowerAI, picked in open bidding to flag faults in drone photos. Manual review took 6 to 8 months. "85% baseline accuracy" is Buzz's own claim. (NYPA press release, Nov 22 2022)
- $37.2M, five-year drone program; board approved first $9.6M. (NYPA press release, July 2023)
- 146 certified pilots; FAA waiver for 4-to-1 operation, Skydio drones, through 2030. (NYPA press release, Mar 13 2026)
- VISION2030 goal: "first fully digital utility by 2030." (NYPA press release, 2022)

## Do not use
- ASCE Civil Engineering 2025 article as NYPA evidence (it never mentions NYPA).
- SmartSignal as NYPA's product.
- Mileage: sources say 1,400 to 1,550. Use "about 1,400 miles."

## 6. New York City load (added Dec 8 2026, read from the source documents)
- NYPA supplies NYC "subways, commuter trains, hospitals, schools, public housing, and municipal buildings, which together account for six percent of the state's electricity load." (Justin E. Driscoll, NYPA CEO, prepared testimony to the Assembly Ways and Means and Senate Finance Committees, Jan 28 2026)
- Sept 6 2023, 5 pm: NYC (NYISO Zone J) 10,372 MW of the statewide 30,206 MW, about one third. Same day, all of upstate (zones A to F) peaked at 11,069 MW. (NYISO, "Updated Summer 2023 Peak Load & Weather Experience," Sept 28 2023). This is one hour, say "on one hot afternoon."
- iSOC is "located in the Power Authority's White Plains office." (NYPA iSOC page)
- Not verified, do not use: the NYC "load pocket" in-city capacity percentage.

## 7. Tower structural twins: counterexample search (Dec 8 2026)
- Swissgrid runs tilt and vibration sensors on pylons (since 2022, about 150 pylons). State Grid uses tower tilt monitors. Neither reports a live structural model with member stresses.
- Safe wording: "Some utilities put tilt and vibration sensors on towers, but I found no one running a structural model that live data keeps updated."
- Sakr & Sadhu (2024), Smart Materials and Structures 33(3) 033001: digital twins in civil engineering "are still considered in their stages of infancy." Quote confirmed.
- Full notes: ~/Desktop/EGR332-Deck-Agent/research/counterexamples.md

## 8. Added Dec 9 2026 (read from the source pages)
- 2019 transformer, more detail (T&D World, Mar 11 2020, https://www.tdworld.com/smart-utility/article/21123703/nypa-strives-to-become-a-digital-utility):
  - Mar 29 2019: iSOC rate-of-change model flagged the gassing trend. Apr 4: methane 227 ppm, ethane 86 ppm.
  - Gas mix pointed to "local overheating, greater than 700°C"; "a failing internal electrical joint that carries the transformer's load current."
  - Counterfactual, NYPA's words: "Chances are an evolving failure such as this would not have been caught in time to prevent a complete failure", which "would have resulted in extensive unplanned (forced) outage time, lost opportunity and far greater repair costs." No dollar figure given.
  - Found afterward: "a node of overheated electrical connections" that "could be repaired easily."
- Drones (NYPA press releases):
  - July 27 2023: $37.2M five-year program, first $9.6M approved. "Drones are equipped with high-resolution cameras and sensors that can detect faults and anomalies." Reduces "climbing transmission poles" and "the need for manned helicopter flights." Future: bridges, dams, roofs, waterways.
  - Mar 13 2026: 146 certified pilots; 4-to-1 operation; waiver through 2030, Skydio only; "inspection of transmission lines, vegetation management, and dam spillway potential erosion mapping"; "thermal and visual data"; "more than $37 million ... through 2028."
  - NOT verified: LiDAR on NYPA's drones (a 2019 pilot is reported, but the release page is gone). Do not say NYPA drones carry LiDAR.
- LineVision: non-contact, mounts on the tower (IEEE Spectrum: "mounts them on the towers"), optical sensor tracks conductor position, EMF sensor reads current. Vendor sheet.
- Prisma Photonics: interrogator in a substation sends light pulses down existing OPGW fiber; backscatter locates strain/vibration by span (T&D World 2024; EE Power).
- Gas types to faults (general DGA practice, IEEE C57.104 style, not NYPA-specific): hydrogen = partial discharge, methane/ethane = low-temperature overheating, ethylene = high-temperature hot spot, acetylene = arcing, CO/CO2 = paper insulation.
- Distances (computed straight line, not from a source): Niagara Falls to White Plains about 300 miles; St. Lawrence (Massena) to White Plains about 280 miles.

## 9. Digital twin parts and software (Dec 9 research)
NYPA-specific items are marked NYPA. Items marked INDUSTRY are typical practice, not claimed for NYPA.

01 Physical asset
- NYPA: about 1,400 miles of transmission; LiDAR models cover "transmission structures," "power lines," "ROW topography" and nearby vegetation, plus "the conductors themselves." (T&D World, Aug 8 2017, John Wingfield, NYPA manager of surveying, mapping and GIS: https://www.tdworld.com/electric-utility-operations/article/20969993/crews-track-danger-trees-in-new-mobile-application)
- NYPA: LiDAR lets NYPA check whether lines "get too close to the ground" and determine the wires' maximum sag and load. (same T&D World 2017 article)
- NYPA: 2019 sensor counts in the iSOC deck list transformers, circuit breakers, reactors, battery banks and cable systems at substations, for example SENY Transmission 37 sensors, St. Lawrence 306. (Kedaar Raman, NYPA, PI World 2019: https://cdn.osisoft.com/osi/presentations/2019-uc-san-francisco/US19NA-D2PG03-NewYorkPowerAuthority-Raman-The-New-York-Power-Authoritys-Journey-to-World-Class.pdf)

02 Digital model
- NYPA: "With LiDAR, NYPA can model its transmission facilities and the conductors themselves." "By building these models, NYPA has created a 'digital twin' of its transmission facilities." GIS data from the LiDAR locates trees to cut. Maximo is "NYPA's enterprise asset management program." No modeling software brand is named. (T&D World 2017, URL above)
- NYPA: equipment twins are built in GE Asset Performance Management on Predix; twins "understand how the assets operate normally, flag readings that are out of bounds, and send warnings to NYPA engineers in the iSOC." (GE News, Dec 12 2017: https://www.ge.com/news/reports/smart-power-new-center-will-help-new-yorks-nypa-become-worlds-first-digital-utility/)
- NYPA: PI Asset Framework (AF) aligned with the asset management system, with standard templates for turbines, generators and transformers. (AVEVA/OSIsoft session page, PI World 2019: https://www.aveva.com/en/perspectives/presentations/2019/the-new-york-power-authority-s-journey-to-world-class-asset-management/)
- INDUSTRY: PLS-CADD (Bentley, formerly Power Line Systems) holds a "centralized 3D model" of "terrain, structures, and all wires"; imports LiDAR and can "automatically identify ground points, wire positions, and structure locations from point clouds"; does sag-tension and clearance checks; PLS-TOWER and PLS-POLE give "full finite element structure models." (https://www.bentley.com/en/products/pls-cadd/) Still NOT named for NYPA.
- Plain terms: a LiDAR scan gives a point cloud (millions of measured 3D points); engineering software turns it into a line model (towers, wires, ground) that can compute sag and clearance.

03 Data link
- NYPA: plant data comes from "supervisory control and data acquisition (SCADA) equipment" and sensors; iSOC "collects data from 24,000 sensors." (POWER, July 1 2018: https://www.powermag.com/nypas-isoc-the-path-to-a-digital-utility/)
- NYPA: OSIsoft PI System (now AVEVA PI) is NYPA's enterprise data infrastructure; enterprise agreement in 2017; "~25k PI Tags feeding the iSOC" (2019), with about 100k planned as new sensors connect. (PI World 2019 deck, URL above)
- NYPA: communications backbone of OPGW fiber (+683 miles planned in 2019) and microwave links carries the data. (PI World 2019 deck)
- NYPA: GE sensors report "temperature, vibrations, wear and factors like energy usage" and the system "can also pull in weather." (GE News 2017, URL above)
- NYPA: LineVision press release: https://www.nypa.gov/News/Press-Releases/2021/20211221-LIDAR (see section 4).

04 Analytics
- NYPA: GE APM "uses historical data to create analytic models that represent normal equipment operation"; early warning "can be days, weeks, or months in advance of equipment failure." (PI World 2019 deck)
- NYPA: PI Vision is the display layer, "a Decision Support tool that provides both a diagnostic & holistic view of asset, system and environmental conditions." (PI World 2019 deck)
- NYPA: data shows on an "81-square-foot visual wall"; staff compare live performance to predicted; system "can alert key NYPA personnel of anomalies at any time." (POWER 2018) Note: GE News says "81-foot video wall"; use "a large video wall."
- NYPA: GE-developed APM software "tracks the overall health of transmission assets" across "more than 1,400 miles of transmission lines"; twin of each asset compares "ideal numbers to actual operating data." (Utility Dive, July 10 2018: https://www.utilitydive.com/news/nypa-applies-predictive-monitoring-strategy-to-transmission-assets/527371/)
- iSOC page: https://nypa.gov/isoc
- Still do not call SmartSignal NYPA's product; none of these sources name it.

## 10. Fiber sensing in an ice storm (added Dec 9 2026, read from the source page)
- NYPA: T&D World, Jan 22 2024, "NYPA Uses Line Monitoring Technology to Protect Power Line Health in Winter," by Alan Ettlinger (NYPA): https://www.tdworld.com/overhead-transmission/article/21280251/nypa-uses-line-monitoring-technology-to-protect-power-line-health-in-winter
  - High cable tension in a span plus the right weather (low temperature, high precipitation) indicates icing.
  - "The icing dashboard uses color coding to show different tensions and sagging of line segments."
  - "Spans suspected of icing are identified and marked for follow up." Operators can check them against "ground patrols or cameras."
  - Real-time icing alerts let NYPA "act and correct the situation before any damage is done to the asset."
  - The analyzer "pinpoints them to individual tower locations"; it also covers "line galloping, sagging and high winds."
  - The article does not describe a crew dispatch procedure. Say "flagged for a follow-up check," not "sends a crew."
- NYPA received an APPA Energy Innovator Award for this work (NYPA press release, June 12 2024: https://www.nypa.gov/News/Press-Releases/2024/20240612-award).

## 11. 2019 transformer timeline, step by step (added Dec 9 2026, read from the source page)
Source: T&D World, Mar 11 2020, NYPA engineers: https://www.tdworld.com/smart-utility/article/21123703/nypa-strives-to-become-a-digital-utility
- Mar 29 2019: the iSOC's "linear regression rate-of-change models" flagged a rising gas rate; advisory "Ethylene Reading Exceeding IEEE Condition 2 Limit". Engineers "began to watch the suspect transformer more closely."
- Mar 30: ethylene 214 ppm (IEEE condition 3). The iSOC specialist conferred with headquarters engineers the same day; an investigation case was opened. Gassing was "load dependent"; Rogers Ratio pointed to local overheating above 700 C.
- Apr 4: ethylene "as high as 312 ppm" (IEEE condition 4). A syringe oil sample went to an off-site lab, and the lab "matched the on-line analysis."
- Apr 4 to May 10: plan to "operate and monitor the transformer safely until it could be replaced"; it "was monitored successfully by NYPA staff until it was replaced." The article does not say load was reduced.
- May 10: replaced with a spare "during a planned outage." No unplanned downtime.
- The article gives no earlier (baseline) gas readings for this unit. Any baseline drawn on a chart must be labeled illustrative, with no numbers.

## How LiDAR measures (added Dec 9 2026, read from the source page)
- GENERAL (not NYPA): lidar "uses light in the form of a pulsed laser to measure ranges (variable distances) to the Earth." The beam "is reflected by the surface it encounters" and "a sensor records this reflected light to measure a range." (NOAA National Ocean Service, "What is LIDAR?": https://oceanservice.noaa.gov/facts/lidar.html)
- Plain terms for the talk: each laser pulse goes out, bounces off whatever it hits, and the echo gives the distance to that point.

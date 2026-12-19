# Internal Links Report (Reverse Traffic-to-Money Routing)

Run: 2026-12-17 | Framework: `Illyism/seo-skills` (`internal-linking`) | Baseline: `seo/internal-link-graph.before.json` -> After: `seo/internal-link-graph.json`

## Summary Metrics
- **Orphan Money Pages (< 3 contextual body links, excluding sitewide header/footer):** `24` entries (`21` concrete routes + `3` route templates) -> **`0` concrete orphans**
- **Sources Updated:** 13 guide pages (`src/pages/guides/*.jsx`), `GuidesHub.jsx`, `About.jsx`, `Stories.jsx`
- **Structural Breadcrumb Bug Fixed:** All 13 guide breadcrumbs corrected from `<Link to="/stories">Guides</Link>` to `<Link to="/guides">Guides</Link>`
- **Broken Link Fixed:** Corrected misrouted Udaipur links in `UsPackages.jsx` and `JapanPackages.jsx` from `/experience/2` (Jaisalmer) to `/destination/udaipur` and `/experience/3`

## Money Page Contextual Inbound Comparison

| Money Page | Before | After | Key Referring Sources |
| --- | --- | --- | --- |
| `/plan-journey` | 21 | 22 | All 13 guides, `GuidesHub`, `Faq`, `About`, `Stories`, `ExperienceDetail`, `StyleDetail`, `Gallery`, `Experiences` |
| `/destination/jaipur` | 0 | 10 | `LuxuryTourCost`, `TenDayItinerary`, `BestTimeToVisit`, `PalaceHotels`, `UsPackages`, `UkPackages`, `AustraliaPackages`, `JapanPackages`, `HoneymoonTour`, `PrivateDriverGuide` |
| `/destination/udaipur` | 0 | 10 | `LuxuryTourCost`, `TenDayItinerary`, `BestTimeToVisit`, `PalaceHotels`, `UsPackages`, `UkPackages`, `AustraliaPackages`, `JapanPackages`, `HoneymoonTour`, `PrivateDriverGuide` |
| `/destination/jodhpur` | 0 | 7 | `TenDayItinerary`, `PalaceHotels`, `UsPackages`, `UkPackages`, `AustraliaPackages`, `JapanPackages`, `PrivateDriverGuide` |
| `/destination/jaisalmer` | 0 | 7 | `TenDayItinerary`, `BestTimeToVisit`, `PalaceHotels`, `DesertCamps`, `UsPackages`, `AustraliaPackages`, `JapanPackages` |
| `/destination/ranthambore` | 0 | 6 | `BestTimeToVisit`, `TigerSafari`, `UsPackages`, `UkPackages`, `AustraliaPackages`, `JapanPackages` |
| `/destination/pushkar` | 0 | 4 | `TenDayItinerary`, `BestTimeToVisit`, `Stories`, `GuidesHub` |
| `/destinations` | 5 | 6 | `LuxuryTourCost`, `UsPackages`, `About`, `Gallery`, `DestinationDetail` |
| `/experiences` | 1 | 3 | `About`, `Stories`, `ExperienceDetail` |
| `/contact` | 2 | 3 | `GuidesHub`, `About`, `Faq` |
| `/experience/1` | 2 | 3 | `LuxuryTourCost`, `BestTimeToVisit`, `LuxuryTrains` |
| `/experience/2` | 0 | 3 | `DesertCamps`, `TenDayItinerary`, `HoneymoonTour` |
| `/experience/3` | 0 | 4 | `LuxuryTourCost`, `BestTimeToVisit`, `LuxuryTrains`, `HoneymoonTour` |
| `/experience/4` | 0 | 4 | `TenDayItinerary`, `DesertCamps`, `Stories`, `GuidesHub` |
| `/experience/5` | 0 | 3 | `BestTimeToVisit`, `TigerSafari`, `Stories` |
| `/experience/6` | 0 | 5 | `LuxuryTourCost`, `LuxuryTrains`, `PalaceHotels`, `Stories`, `GuidesHub` |
| `/experience/7` | 0 | 4 | `LuxuryTourCost`, `TigerSafari`, `Stories`, `GuidesHub` |
| `/styles/luxury` | 0 | 4 | `PalaceHotels`, `LuxuryTrains`, `About`, `GuidesHub` |
| `/styles/desert` | 0 | 3 | `DesertCamps`, `About`, `GuidesHub` |
| `/styles/heritage` | 0 | 4 | `PalaceHotels`, `LuxuryTrains`, `Stories`, `GuidesHub` |
| `/styles/village` | 0 | 4 | `BestTimeToVisit`, `DesertCamps`, `Stories`, `GuidesHub` |
| `/styles/local` | 0 | 4 | `TenDayItinerary`, `BestTimeToVisit`, `Stories`, `GuidesHub` |
| `/styles/wildlife` | 0 | 4 | `TigerSafari`, `About`, `Stories`, `GuidesHub` |

# SEO & GEO Page Index: Dune Explorer

| File path | Route | Primary query | Linked money targets | Table / Q&A |
| --- | --- | --- | --- | --- |
| `src/pages/Home.jsx` | `/` | luxury rajasthan tours | `/destinations`, `/experiences`, `/plan-journey`, `/guides` | SSR summary + hero + timeline + testimonials |
| `src/pages/Destinations.jsx` | `/destinations` | luxury destinations in rajasthan | `/destination/*`, `/plan-journey` | Jharokha cards + SSR route table + Q&A |
| `src/pages/Experiences.jsx` | `/experiences` | luxury rajasthan experiences | `/experience/*`, `/plan-journey` | Experience cards + SSR comparison table + Q&A |
| `src/pages/DestinationDetail.jsx` | `/destination/:id` | `{city} luxury tour itinerary` | `/plan-journey`, `/destinations`, sibling guides | Hero + palace hotels + itinerary + FAQ |
| `src/pages/ExperienceDetail.jsx` | `/experience/:id` | `{experience} rajasthan` | `/plan-journey`, `/experiences`, matching city/guide | Experience showcase + inclusions |
| `src/pages/StyleDetail.jsx` | `/styles/:styleId` | `{style} rajasthan travel` | `/plan-journey`, `/experiences`, `/destinations` | Travel style details + CTAs |
| `src/pages/PlanJourney.jsx` | `/plan-journey` | custom rajasthan itinerary planner | `/contact`, `/faq`, `/destinations` | Multi-step enquiry form + SSR process summary |
| `src/pages/guides/TenDayItinerary.jsx` | `/10-day-luxury-rajasthan-itinerary` | 10 day luxury rajasthan itinerary | `/destination/jaipur`, `/destination/jodhpur`, `/destination/jaisalmer`, `/destination/udaipur`, `/plan-journey` | Schedule table + route FAQ |
| `src/pages/guides/LuxuryTourCost.jsx` | `/luxury-rajasthan-tour-cost` | luxury rajasthan tour cost | `/plan-journey`, `/destinations`, `/rajasthan-palace-hotel-itinerary` | Cost breakdown table + pricing FAQ |
| `src/pages/guides/BestTimeToVisit.jsx` | `/best-time-to-visit-rajasthan` | best time to visit rajasthan | `/destination/ranthambore`, `/destination/udaipur`, `/plan-journey` | Month-by-month weather & festival table + FAQ |
| `src/pages/guides/PalaceHotels.jsx` | `/rajasthan-palace-hotel-itinerary` | best palace hotels in rajasthan | `/destination/udaipur`, `/destination/jaipur`, `/destination/jodhpur`, `/plan-journey` | Palace comparison table + FAQ |
| `src/pages/guides/DesertCamps.jsx` | `/luxury-jaisalmer-desert-camps` | luxury jaisalmer desert camps | `/destination/jaisalmer`, `/experience/2`, `/plan-journey` | Desert camp comparison table + FAQ |
| `src/pages/guides/TigerSafari.jsx` | `/luxury-ranthambore-tiger-safari` | ranthambore luxury tiger safari | `/destination/ranthambore`, `/experience/5`, `/plan-journey` | Safari lodge & zone tables + FAQ |
| `src/pages/guides/HoneymoonTour.jsx` | `/rajasthan-luxury-honeymoon` | rajasthan luxury honeymoon | `/destination/udaipur`, `/destination/jaipur`, `/plan-journey` | Romantic route table + FAQ |
| `src/pages/guides/LuxuryTrains.jsx` | `/palace-on-wheels-vs-royal-rajasthan` | palace on wheels vs royal rajasthan | `/destinations`, `/experience/6`, `/plan-journey` | Train comparison table + FAQ |
| `src/pages/guides/PrivateDriverGuide.jsx` | `/private-rajasthan-tour-driver-guide` | private driver in rajasthan | `/plan-journey`, `/destinations`, `/luxury-rajasthan-tour-cost` | Fleet comparison table + FAQ |
| `src/pages/guides/UsPackages.jsx` | `/luxury-rajasthan-tour-packages-usa` | luxury rajasthan tours from usa | `/destination/jaipur`, `/destination/udaipur`, `/destination/ranthambore`, `/plan-journey` | US tier pricing table + flight guide + FAQ |
| `src/pages/guides/UkPackages.jsx` | `/luxury-rajasthan-tour-packages-uk` | luxury rajasthan tours from uk | `/destination/jaipur`, `/destination/udaipur`, `/destination/jaisalmer`, `/plan-journey` | UK tier pricing table + flight guide + FAQ |
| `src/pages/guides/AustraliaPackages.jsx` | `/luxury-rajasthan-tour-packages-australia` | luxury rajasthan tours from australia | `/destination/jaipur`, `/destination/udaipur`, `/destination/ranthambore`, `/plan-journey` | Australia tier pricing table + flight guide + FAQ |
| `src/pages/guides/JapanPackages.jsx` | `/luxury-rajasthan-tour-packages-japan` | luxury rajasthan tours from japan | `/destination/jaipur`, `/destination/udaipur`, `/destination/jodhpur`, `/plan-journey` | Japan tier pricing table + flight guide + FAQ |

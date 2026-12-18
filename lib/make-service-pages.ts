// Service-by-make pages ("<make>-<service>-crown-point-in"). These target
// "<make> <service> Crown Point" searches and are intentionally different from
// the make hub: they are organized around the symptom and the system, not the
// make's whole problem list. Same editorial rules as lib/make-pages.ts:
// "what we test for," conditional wording, no monetary figures, no labor rate.

import { MAKE_BASE_URL } from "@/lib/make-pages";

export const MAKE_SERVICE_BASE_URL = MAKE_BASE_URL;

export type MakeServiceFaq = { question: string; answer: string };
export type MakeServiceLink = { href: string; label: string };

export type MakeServicePageData = {
  slug: string;
  make: string;
  /** Slug of the make hub this page belongs to. */
  hubSlug: string;
  service: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  tldr: string;
  intro: string;
  /** Symptom-by-symptom guide: what the customer notices and what we test. */
  symptoms: { symptom: string; detail: string }[];
  /** System/configuration specifics for this make and service. */
  configurations: { name: string; detail: string }[];
  diagnostic: string;
  services: string[];
  driving: string;
  timing: string;
  cost: string;
  warranty: string;
  faqs: MakeServiceFaq[];
  relatedServices: MakeServiceLink[];
  relatedSymptoms: MakeServiceLink[];
  /** Model page slugs to link to (must exist in lib/model-pages.ts). */
  modelSlugs: string[];
  /** Slug of the sibling service page for the same make, if any. */
  siblingSlug?: string;
};

const pages: MakeServicePageData[] = [
  {
    slug: "chevrolet-transmission-repair-crown-point-in",
    make: "Chevrolet",
    hubSlug: "chevrolet-repair-crown-point-in",
    service: "Transmission Repair",
    title: "Chevy Transmission Repair Crown Point | R Complete Auto Care",
    description: "Chevrolet transmission diagnosis and repair in Crown Point, IN — shudder, harsh shifts, slipping, and limp mode on trucks, SUVs, and cars. (219) 262-2711.",
    eyebrow: "Chevrolet transmission service in Crown Point",
    heading: "Chevrolet Transmission Repair in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs Chevrolet automatic transmissions in Crown Point, IN, including shudder, harsh or delayed shifts, slipping, and limp mode. We road test and scan the transmission before recommending a fluid service, repair, or replacement, and we handle extended-warranty claims.",
    intro: "A Chevrolet transmission problem can start in the fluid, a valve body or solenoid, the torque converter, or the engine and electrical system that feeds it. Because those causes call for very different repairs, we identify the exact transmission and test before recommending a fluid service, repair, or replacement.",
    symptoms: [
      { symptom: "Shudder or vibration at light throttle", detail: "A shudder at steady cruising speed can come from fluid condition, torque-converter clutch behavior, or valve-body wear. We road test, review live transmission data, and check fluid condition before recommending a service or repair." },
      { symptom: "Harsh or delayed shifts", detail: "A hard bump into gear or a pause after shifting can trace to fluid, solenoids, the valve body, or stored adaptive values. We scan for codes and compare commanded and actual gear data before recommending parts." },
      { symptom: "Slipping or flaring between gears", detail: "Engine speed rising without matching acceleration can indicate internal clutch wear, low fluid, or a pressure-control fault. We check fluid level and condition and review the slip and pressure data the transmission reports to find which it is." },
      { symptom: "Limp mode or a transmission warning", detail: "A stuck gear or a warning message usually comes with stored codes. We read those codes and test the circuit or component they point to instead of clearing them and hoping." },
      { symptom: "Fluid leak, burnt smell, or low fluid", detail: "Leaks can come from pan gaskets, cooler lines, or seals, and burnt fluid suggests overheating or clutch wear. We locate the leak and inspect the fluid before recommending anything." },
    ],
    configurations: [
      { name: "Six-speed automatics (such as 6L80 and 6T40/6T45)", detail: "Some Silverado, Tahoe, and Suburban configurations use the longitudinal 6L80, while many front-drive models such as the Equinox, Malibu, and Cruze have used the 6T40/6T45 family. The exact unit depends on the model, year, and engine, so we identify it first." },
      { name: "Eight-speed automatics (such as 8L45 and 8L90)", detail: "Certain Silverado, Tahoe, Suburban, Colorado, and Camaro configurations use an eight-speed, and newer Chevrolets use other automatics as well. Some eight-speed units can shudder at light throttle, and fluid condition and service history matter, so we check them using the correct procedure for that transmission." },
      { name: "Transmission behavior is not always the transmission", detail: "Misfires, torque-management faults, and low battery voltage can mimic a transmission problem. We rule those out so the repair matches the real cause." },
    ],
    diagnostic: "We confirm the model, year, engine, and transmission, review service history, and road test when it is safe. Depending on the symptom, testing can include a scan for transmission and engine codes, live data review, fluid level and condition inspection using the correct procedure, a leak inspection, and a road test under the conditions that trigger the symptom.",
    services: [
      "Transmission shudder and shift-quality diagnosis",
      "Fluid and filter service where appropriate",
      "Solenoid and valve-body diagnosis and repair",
      "Torque-converter diagnosis",
      "Leak and cooler-line repair",
      "Transmission repair or replacement when testing confirms it",
    ],
    driving: "Stop and call for a transmission that will not shift, slips or loses engagement while driving, overheats, or has a flashing check-engine light alongside the symptom. A mild shudder or occasional harsh shift should still be inspected soon, because continued driving can add wear.",
    timing: "A leak or fluid-condition check can often be diagnosed quickly. Intermittent shudder or shift concerns can take added road testing, and repair time then depends on the repair needed, access, and parts availability.",
    cost: "Cost depends on the transmission, the diagnostic time, whether the repair is a fluid service, a component, or a larger repair, and whether another failure contributed. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty: "Some Chevrolet transmission repairs may qualify for extended service contract coverage. We document the diagnosis and coordinate with the administrator listed in your contract, and your contract governs coverage.",
    faqs: [
      { question: "Do you repair Chevrolet transmissions in Crown Point?", answer: "Yes. R Complete Auto Care diagnoses and repairs Chevrolet automatic transmissions on trucks, SUVs, and cars at our Crown Point, IN shop." },
      { question: "Why does my Chevrolet shudder at highway speed?", answer: "A shudder can come from fluid condition, torque-converter clutch behavior, or valve-body wear, and sometimes from an engine misfire. We road test and scan before recommending a fluid service or repair." },
      { question: "Is a fluid change enough to fix a Chevy transmission shudder?", answer: "Sometimes, and sometimes not. On some units, a shudder caused by fluid condition can respond to the specified fluid service. If testing confirms mechanical wear or damage, such as in the valve body or torque converter, a fluid service alone will not fix it. We test first so the repair matches the cause." },
      { question: "Can I keep driving with a slipping transmission?", answer: "We recommend against it. Slipping adds heat and wear, and a transmission that will not hold gear can leave you stranded. Call us before driving it further." },
      { question: "Do you handle Chevrolet transmission warranty claims?", answer: "Yes. We document the diagnosis, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization." },
      { question: "Can you diagnose my Chevrolet transmission the same day?", answer: "Same-day diagnostics are available. Call (219) 262-2711 with the model, year, mileage, and what the transmission is doing so we can prepare." },
    ],
    relatedServices: [
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/services/check-engine-light", label: "Check engine light diagnostics" },
      { href: "/services/extended-warranty-repair", label: "Extended warranty repairs" },
    ],
    relatedSymptoms: [
      { href: "/transmission-slipping-crown-point-in", label: "Transmission slipping help" },
    ],
    modelSlugs: ["chevrolet-silverado-repair-crown-point-in", "chevrolet-equinox-repair-crown-point-in"],
    siblingSlug: "chevrolet-engine-repair-crown-point-in",
  },
  {
    slug: "chevrolet-engine-repair-crown-point-in",
    make: "Chevrolet",
    hubSlug: "chevrolet-repair-crown-point-in",
    service: "Engine Repair",
    title: "Chevy Engine Repair Crown Point, IN | R Complete Auto Care",
    description: "Chevrolet engine diagnosis and repair in Crown Point, IN — V8 lifter tick, misfires, timing-chain rattle, oil use, and coolant leaks. (219) 262-2711.",
    eyebrow: "Chevrolet engine service in Crown Point",
    heading: "Chevrolet Engine Repair in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs Chevrolet engines in Crown Point, IN, including V8 lifter tick and misfires, timing-chain rattle, oil consumption, and coolant leaks. We confirm the failed cylinder or system with data and inspection before recommending parts, and we handle extended-warranty claims.",
    intro: "A Chevrolet engine concern can look the same from the driver's seat and be very different underneath. A tick can be a lifter or an exhaust leak, a misfire can be ignition or mechanical, and a low-oil light can be a leak or consumption. We identify the exact engine first and test the system before recommending an internal repair.",
    symptoms: [
      { symptom: "Tick at idle or a misfire on one cylinder", detail: "On Chevrolet V8s with cylinder deactivation, a tick or a cylinder-specific misfire can point to a lifter or camshaft concern, and an exhaust leak can sound similar. We confirm the affected cylinder with scan data and mechanical testing before recommending lifter or camshaft work." },
      { symptom: "Rattle at cold start or timing codes", detail: "On some 3.6L V6 engines, a start-up rattle with cam-to-crank correlation codes can trace to timing-chain wear, but low oil or a control-solenoid fault can set similar codes. We check oil level and the control side first." },
      { symptom: "Oil level dropping between changes", detail: "Oil use can come from rings, valve seals, a failing PCV system, or an external leak. We measure consumption and inspect for leaks before assuming an internal repair is needed. A low-oil message is different from an oil-pressure warning, which means stop driving and call us." },
      { symptom: "Coolant loss, sweet smell, or overheating", detail: "Coolant loss can come from hoses, fittings, a water pump, or, on some engine designs, an intake gasket, and some turbocharged 1.4L engines can develop coolant-fitting leaks. We pressure-test the cooling system and inspect for the leak source, because continued driving with low coolant can lead to overheating." },
      { symptom: "Flashing check-engine light or loss of power", detail: "A flashing check-engine light while the engine is running typically indicates an active misfire that can damage the catalytic converter. Stop driving safely and call; we read the misfire data to find the cylinder and the cause." },
    ],
    configurations: [
      { name: "5.3L and 6.2L V8 engines with cylinder deactivation", detail: "Silverado, Tahoe, Suburban, and similar models can use Active Fuel Management or Dynamic Fuel Management. Lifters in these systems can fail, so we confirm the cylinder before recommending lifter and camshaft work." },
      { name: "3.6L V6 engines", detail: "Some Traverse, Equinox, Camaro, and Malibu engines can develop timing-chain stretch, water-pump leaks, or intake-gasket leaks, depending on the engine design. We verify with scan data and inspection before major work." },
      { name: "2.4L and 1.4L four-cylinder engines", detail: "Some 2.4L engines can use oil. Some 1.4L turbocharged engines can develop coolant-fitting leaks, and separately, PCV faults that affect crankcase pressure, oil use, and drivability. We measure consumption and test each system before replacing parts." },
    ],
    diagnostic: "We confirm the model, year, and engine, review the history, and road test when it is safe. Depending on the symptom, testing can include scan and misfire data, cam and crank correlation, an oil-consumption measurement, a cooling-system pressure test, a smoke or leak inspection, and mechanical verification of a suspected lifter or timing concern.",
    services: [
      "V8 lifter and camshaft diagnosis and repair",
      "Timing-chain diagnosis and repair",
      "Misfire and ignition diagnosis",
      "Oil-consumption and PCV diagnosis",
      "Cooling-system and water-pump repair",
      "Engine repair or replacement when testing confirms it",
    ],
    driving: "Stop and call for a flashing check-engine light, overheating, an oil-pressure warning, or a severe misfire. A steady light or a mild tick should still be inspected promptly, because a small problem can become a larger one.",
    timing: "A visible leak or wear item can often be diagnosed quickly. Lifter, timing, and intermittent concerns can take added testing, and repair time then depends on the repair needed, access, and parts availability.",
    cost: "Cost depends on the engine, the diagnostic time, the repair needed, parts access, and whether one failure caused another. We test first so a lifter tick is not treated like a simple tune-up when it is not.",
    warranty: "Some Chevrolet engine repairs may qualify for extended service contract coverage. We document the diagnosis and coordinate with the administrator listed in your contract, and your contract governs coverage.",
    faqs: [
      { question: "Do you repair Chevrolet engines in Crown Point?", answer: "Yes. R Complete Auto Care diagnoses and repairs Chevrolet engines on trucks, SUVs, and cars at our Crown Point, IN shop." },
      { question: "What causes a tick in my Chevy V8?", answer: "A tick can come from a lifter or camshaft concern, particularly on engines with cylinder deactivation, or from an exhaust leak. We confirm which with scan data and inspection before recommending repair." },
      { question: "Is a timing chain rattle serious?", answer: "It can be. A rattle at start-up with timing codes can indicate chain wear, but low oil or a control fault can look similar. Have it inspected promptly rather than driving on it." },
      { question: "Why is my Chevrolet losing oil?", answer: "Oil use can come from rings, valve seals, the PCV system, or an external leak. We measure consumption and inspect before assuming an internal repair is required." },
      { question: "Do you handle Chevrolet engine warranty claims?", answer: "Yes. We document the diagnosis, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization." },
      { question: "Can you diagnose my Chevrolet engine the same day?", answer: "Same-day diagnostics are available. Call (219) 262-2711 with the model, year, mileage, and symptoms so we can prepare." },
    ],
    relatedServices: [
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/check-engine-light", label: "Check engine light diagnostics" },
      { href: "/services/extended-warranty-repair", label: "Extended warranty repairs" },
    ],
    relatedSymptoms: [
      { href: "/check-engine-light-flashing-crown-point", label: "Flashing check engine light" },
      { href: "/car-overheating-crown-point-in", label: "Car overheating help" },
    ],
    modelSlugs: ["chevrolet-silverado-repair-crown-point-in", "chevrolet-equinox-repair-crown-point-in"],
    siblingSlug: "chevrolet-transmission-repair-crown-point-in",
  },
];

export const MAKE_SERVICE_PAGES = pages;

export function getMakeServicePage(slug: string): MakeServicePageData {
  const page = MAKE_SERVICE_PAGES.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Unknown make service page: ${slug}`);
  return page;
}

export function makeServicePagesForHub(hubSlug: string): MakeServicePageData[] {
  return MAKE_SERVICE_PAGES.filter((entry) => entry.hubSlug === hubSlug);
}

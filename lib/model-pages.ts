// Single source of truth for vehicle model ("<make>-<model>-repair-crown-point-in")
// pages. Content is written per model — genuine, generation- and configuration-
// specific patterns we commonly test for, framed as "what we diagnose," never
// guaranteed defects. No customer-facing monetary specifics appear here
// (see project conventions). Honda models live in lib/honda-pages.ts.

export const MODEL_BASE_URL = "https://www.rcompleteautocare.com";

export type ModelFaq = { question: string; answer: string };
export type ModelProblem = { name: string; detail: string };
export type ModelLink = { href: string; label: string };

export type ModelPageData = {
  slug: string;
  make: string;
  makeSlug: string;
  model: string;
  shortName: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  tldr: string;
  intro: string;
  problems: ModelProblem[];
  warningSigns: string[];
  diagnostic: string;
  services: string[];
  maintenance: string;
  driving: string;
  timing: string;
  cost: string;
  warranty: string;
  faqs: ModelFaq[];
  relatedServices: ModelLink[];
  relatedModels: ModelLink[];
};

const models: ModelPageData[] = [
  {
    slug: "chevrolet-silverado-repair-crown-point-in",
    make: "Chevrolet",
    makeSlug: "chevrolet-repair-crown-point-in",
    model: "Silverado",
    shortName: "Chevrolet Silverado",
    title: "Silverado Repair Crown Point, IN | R Complete Auto Care",
    description:
      "Chevrolet Silverado diagnostics in Crown Point, IN — AFM/DFM lifters, 8-speed shudder, 5.3L/6.2L oil consumption, cooling and Duramax concerns. (219) 262-2711.",
    eyebrow: "Chevrolet Silverado service in Crown Point",
    heading: "Chevrolet Silverado Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Chevrolet Silverado at 1305 E Summit St, Crown Point, IN 46307, including 4.8L, 5.3L and 6.2L V8s and Duramax diesels. We test before recommending parts, straightforward inspections are often same-day, and we handle extended warranty claims. Call (219) 262-2711.",
    intro:
      "Silverado generations span very different engines, transmissions, and 4WD systems, so the right test plan for a lifter tick is not the same as for a shift shudder or a coolant smell. We confirm the exact powertrain — 4.8L, 5.3L, or 6.2L gas, or Duramax diesel — before testing what your truck is actually doing.",
    problems: [
      {
        name: "AFM/DFM lifter failure on 5.3L and 6.2L V8s",
        detail:
          "Active Fuel Management and Dynamic Fuel Management lifters can collapse on many Silverado V8s, producing a tick, misfire, or a dead cylinder. We confirm the affected cylinder with scan data and mechanical testing before recommending lifter and camshaft work, rather than assuming every tick is the same failure.",
      },
      {
        name: "8-speed (8L90) shudder or harsh shifting",
        detail:
          "The 8-speed automatic in K2XX and early T1XX trucks can shudder or shift harshly, often tied to fluid condition and valve-body wear. We road test, inspect the fluid using the correct procedure, and scan before recommending a fluid service or repair.",
      },
      {
        name: "5.3L oil consumption and PCV concerns",
        detail:
          "Some AFM-equipped 5.3L engines consume oil through the rings or a failing PCV system. We measure consumption over distance and inspect crankcase ventilation before concluding the engine needs internal work.",
      },
      {
        name: "Cooling-system and intake-gasket leaks",
        detail:
          "Water pumps, radiators, and gaskets age on higher-mileage Vortec and EcoTec3 engines. Because overheating can damage a cylinder head, we pressure-test the cooling system and pinpoint the leak instead of topping off coolant and waiting.",
      },
      {
        name: "Duramax fuel-system and emissions concerns",
        detail:
          "On Duramax diesel trucks, injector, fuel-pump, DEF, and DPF-related faults each require specific testing. We read the diesel modules and confirm the actual fault before recommending any major component.",
      },
    ],
    warningSigns: [
      "Lifter tick, misfire, or a cylinder dropping out",
      "Shudder or harsh shifts from the automatic transmission",
      "Oil level dropping between changes with no visible leak",
      "Coolant loss, a sweet smell, or rising temperature",
      "Reduced power, a flashing check-engine light, or diesel warning messages",
    ],
    diagnostic:
      "We identify the exact engine, transmission, and 4WD system, review your description and service history, and road test when it is safe. Testing may include scan and misfire data, a cooling-system pressure test, fuel-trim analysis, transmission road testing with fluid inspection, mechanical verification of a suspected lifter, or diesel module scans.",
    services: [
      "V8 lifter and camshaft diagnosis",
      "Automatic-transmission diagnosis and service",
      "Cooling-system and gasket repair",
      "Oil-consumption and PCV diagnosis",
      "Duramax diesel diagnosis",
      "Brake, suspension, and 4WD service",
    ],
    maintenance:
      "Silverado service needs vary by engine, gas or diesel, transmission, 4WD equipment, and how the truck is used for towing or hauling. We follow the owner's manual and vehicle-specific information — including the correct fluids — rather than a one-size interval.",
    driving:
      "A steady warning light with normal operation may allow a careful trip for diagnosis, but overheating, an oil-pressure light, a flashing check-engine light, or a diesel emissions warning means stop and call us.",
    timing:
      "Straightforward inspections are often same-day. Intermittent lifter, transmission, or diesel-emissions concerns can require added testing, and repair timing then depends on parts availability and access.",
    cost:
      "The engine and whether the truck is gas or diesel, the diagnostic time, parts access, and whether one failure has affected another system determine what a Silverado repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Many Silverado engine, transmission, and cooling repairs are commonly covered by extended service contracts. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Chevrolet Silverado in Crown Point?",
        answer:
          "Yes. R Complete Auto Care repairs the Silverado, including 4.8L, 5.3L, and 6.2L V8s and Duramax diesels, at 1305 E Summit St, Crown Point, IN 46307. We are open Mon–Fri 8am–6pm and Sat 8am–2pm. Call (219) 262-2711 or book online.",
      },
      {
        question: "Which Silverado engines have AFM or DFM lifters?",
        answer:
          "Mainly the 5.3L and 6.2L V8s. Many 2007 and newer trucks use Active Fuel Management (AFM), and many 2019 and newer trucks use Dynamic Fuel Management (DFM). It varies by engine and year, so we confirm yours before testing for a lifter fault.",
      },
      {
        question: "How long does Silverado diagnosis take?",
        answer:
          "Straightforward inspections are often same-day. An intermittent lifter, transmission, or diesel-emissions concern can need more testing, and repair time then depends on parts and access. We give you a timeline before you approve work.",
      },
      {
        question: "My Silverado has a lifter tick — does it need a camshaft?",
        answer:
          "Not always. A tick can come from AFM/DFM lifters, but also from exhaust-manifold bolts, an accessory, or oil condition. We confirm the failed cylinder with data and mechanical testing before recommending lifter and camshaft work.",
      },
      {
        question: "Why does my Silverado shudder when it shifts?",
        answer:
          "The 8-speed automatic in these trucks can shudder from fluid condition or valve-body wear. We road test, inspect the fluid with the correct procedure, and scan before recommending a fluid service or repair.",
      },
      {
        question: "Do you work on Duramax diesel trucks?",
        answer:
          "Yes. We scan the diesel modules and test the fuel, DEF, and emissions systems to confirm the actual fault before recommending any major component.",
      },
      {
        question: "Can you handle my Silverado extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/services/check-engine-light", label: "Check engine light diagnostics" },
      { href: "/services/diagnostics", label: "Auto diagnostics" },
    ],
    relatedModels: [
      { href: "/ford-f-150-repair-crown-point-in", label: "Ford F-150 repair" },
    ],
  },
  {
    slug: "ford-f-150-repair-crown-point-in",
    make: "Ford",
    makeSlug: "ford-repair-crown-point-in",
    model: "F-150",
    shortName: "Ford F-150",
    title: "Ford F-150 Repair Crown Point, IN | R Complete Auto Care",
    description:
      "Ford F-150 diagnostics in Crown Point, IN — EcoBoost cam phasers, boost misfires, 10-speed shifting, coolant leaks, and IWE 4x4 concerns. (219) 262-2711.",
    eyebrow: "Ford F-150 service in Crown Point",
    heading: "Ford F-150 Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Ford F-150 at 1305 E Summit St, Crown Point, IN 46307, including 2.7L and 3.5L EcoBoost, 5.0L Coyote and PowerBoost hybrid trucks. We test before recommending parts, straightforward inspections are often same-day, and we handle extended warranty claims. Call (219) 262-2711.",
    intro:
      "F-150 generations use very different engines and transmissions, so a cold-start rattle, a boost-related misfire, and a harsh shift each point to a different investigation. We confirm whether your truck is a 2.7L or 3.5L EcoBoost, a 5.0L Coyote, or a PowerBoost hybrid before testing what it is actually doing.",
    problems: [
      {
        name: "EcoBoost cam-phaser rattle and timing wear",
        detail:
          "3.5L and 2.7L EcoBoost engines can develop a brief cold-start rattle from worn variable-cam-timing phasers. We verify the noise and review cam-correlation data before recommending phaser or timing work, rather than assuming every rattle is the same.",
      },
      {
        name: "Boost-related misfire and condensation concerns",
        detail:
          "Intercooler condensation on humid days can cause a stumble or misfire under acceleration on EcoBoost trucks. We review freeze-frame and misfire data under load before condemning coils or injectors.",
      },
      {
        name: "10-speed (10R80) harsh shifting or shudder",
        detail:
          "The 10-speed automatic can shift harshly — often a 1-2 or downshift clunk — or shudder, tied to fluid condition, valve-body wear, or software. We road test, inspect the fluid, and scan before recommending a service or repair.",
      },
      {
        name: "EcoBoost coolant leaks and coolant loss",
        detail:
          "Coolant can escape from the water pump, hoses and fittings, the radiator, or the turbocharger coolant lines, and a small leak can burn off before it leaves a puddle. We pressure-test the system and find the source before recommending parts.",
      },
      {
        name: "IWE 4x4 grinding and electrical actuator faults",
        detail:
          "A grinding from the front hubs on 4WD trucks often traces to the Integrated Wheel End (IWE) vacuum system, and door-latch or SYNC concerns are common on higher-mileage trucks. We test the actual circuit or actuator rather than guessing.",
      },
    ],
    warningSigns: [
      "A brief rattle at cold start or a timing-related code",
      "Stumble, misfire, or reduced power under boost, often in humid weather",
      "Harsh or clunking shifts, or transmission shudder",
      "Coolant loss, overheating, or a sweet smell with no visible leak",
      "Grinding from the front hubs in 4WD, or door and SYNC electrical faults",
    ],
    diagnostic:
      "We identify the exact engine and transmission, review your description and service history, and road test when it is safe. Testing may include scan and misfire data under load, cam-correlation review, a cooling-system pressure test, transmission road testing with fluid inspection, and IWE or electrical circuit testing as appropriate.",
    services: [
      "EcoBoost and Coyote engine diagnosis",
      "Cam-phaser and timing diagnosis",
      "10-speed transmission diagnosis and service",
      "Cooling-system and water-pump repair",
      "4WD/IWE and electrical diagnosis",
      "Brake, suspension, and maintenance service",
    ],
    maintenance:
      "F-150 service needs vary by engine, transmission, 4WD equipment, and how the truck is used for towing or hauling. We follow the owner's manual and vehicle-specific information — including the correct oil and coolant — rather than a one-size interval.",
    driving:
      "A steady warning light with normal operation may allow a careful trip for diagnosis, but overheating, an oil-pressure light, a flashing check-engine light, or a loss of power under boost means stop and call us.",
    timing:
      "Straightforward inspections are often same-day. Intermittent phaser, boost, transmission, or cooling concerns can require added testing, and repair timing then depends on parts availability and access.",
    cost:
      "The engine, the diagnostic time, parts access, and whether one failure has affected another system determine what an F-150 repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Many F-150 engine, transmission, and cooling repairs are commonly covered by extended service contracts. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Ford F-150 in Crown Point?",
        answer:
          "Yes. R Complete Auto Care repairs the F-150, including 2.7L and 3.5L EcoBoost, 5.0L Coyote, and PowerBoost hybrid trucks, at 1305 E Summit St, Crown Point, IN 46307. We are open Mon–Fri 8am–6pm and Sat 8am–2pm. Call (219) 262-2711 or book online.",
      },
      {
        question: "Why does my F-150 10-speed shift hard or clunk?",
        answer:
          "Fluid condition, valve-body wear, and software can all cause harsh or clunking shifts on the 10R80 10-speed. We road test, inspect the fluid, and scan the transmission before recommending a service or repair.",
      },
      {
        question: "How long does F-150 diagnosis take?",
        answer:
          "Straightforward inspections are often same-day. An intermittent phaser, boost, transmission, or cooling concern can need more testing, and repair time then depends on parts and access. We give you a timeline before you approve work.",
      },
      {
        question: "My F-150 rattles at cold start — is it the cam phasers?",
        answer:
          "It can be. EcoBoost engines can develop a brief cold-start rattle from worn cam-timing phasers, but a similar noise can come from other sources. We verify the noise and review cam-correlation data before recommending phaser or timing work.",
      },
      {
        question: "My EcoBoost stumbles on humid days — what is that?",
        answer:
          "Intercooler condensation can cause a misfire under boost on EcoBoost trucks. We review misfire and freeze-frame data under load before condemning coils or injectors.",
      },
      {
        question: "Why is my F-150 grinding in 4WD?",
        answer:
          "A grinding from the front hubs often traces to the Integrated Wheel End (IWE) vacuum system. We test the IWE circuit and vacuum supply rather than replacing hubs on assumption.",
      },
      {
        question: "Can you handle my F-150 extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/services/check-engine-light", label: "Check engine light diagnostics" },
      { href: "/services/diagnostics", label: "Auto diagnostics" },
    ],
    relatedModels: [
      { href: "/chevrolet-silverado-repair-crown-point-in", label: "Chevrolet Silverado repair" },
    ],
  },
  {
    slug: "ford-escape-repair-crown-point-in",
    make: "Ford",
    makeSlug: "ford-repair-crown-point-in",
    model: "Escape",
    shortName: "Ford Escape",
    title: "Ford Escape Repair Crown Point, IN | R Complete Auto Care",
    description:
      "Ford Escape diagnostics in Crown Point, IN: EcoBoost coolant loss, overheating, 6-speed and 8-speed shifting, AWD PTU leaks and misfires. (219) 262-2711.",
    eyebrow: "Ford Escape service in Crown Point",
    heading: "Ford Escape Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Ford Escape at our Crown Point, IN shop, including the 1.5L, 1.6L and 2.0L EcoBoost engines, the 2.5L, and hybrid models. We confirm the exact engine and transmission and test before recommending parts, handle extended-warranty claims, and serve Crown Point, St. John, Schererville, Merrillville and Cedar Lake.",
    intro:
      "Escape engines and transmissions changed several times across model years, so coolant that disappears, a rough cold start or a harsh shift each call for a different test plan. We identify the engine and build before deciding what to test.",
    problems: [
      {
        name: "Coolant loss and coolant intrusion on EcoBoost engines",
        detail:
          "Some 1.5L and 1.6L EcoBoost engines can lose coolant with no visible leak, sometimes with a rough cold start or misfire. We pressure-test the cooling system and check for coolant in the cylinders before deciding between an external leak repair and internal engine work. Our repair guide covers this in detail.",
      },
      {
        name: "Overheating and cooling-system faults",
        detail:
          "Thermostat housings, water pumps, hoses and radiators age on higher-mileage Escapes. Because overheating can damage a turbocharged engine, we find the actual leak or flow problem rather than adding coolant and waiting.",
      },
      {
        name: "Automatic-transmission shifting concerns",
        detail:
          "Harsh, delayed or slipping shifts can come from fluid condition, software, solenoids or internal wear. We road test, scan the transmission module and inspect the fluid with the correct procedure before recommending a repair.",
      },
      {
        name: "AWD power transfer unit (PTU) leaks",
        detail:
          "On all-wheel-drive Escapes the PTU can leak or overheat its fluid, which may show as a burning smell or a drip near the passenger side. We confirm the source of the leak before recommending seals or a unit.",
      },
      {
        name: "Misfires and turbo-related drivability",
        detail:
          "Ignition coils, spark plugs, boost leaks and fuel delivery can all cause hesitation or a check-engine light. We use misfire and fuel-trim data and a boost-system check to find the actual cause.",
      },
    ],
    warningSigns: [
      "Coolant level dropping with no visible leak",
      "Temperature gauge rising or a low-coolant message",
      "Rough running on a cold start or a flashing check-engine light",
      "Harsh, delayed or slipping shifts",
      "Burning smell or fluid drip after a drive on an AWD model",
    ],
    diagnostic:
      "We identify the exact engine, transmission and drivetrain, review your description and service history, and road test when it is safe. Testing may include a cooling-system pressure test, a cylinder leak-down or borescope inspection, misfire and fuel-trim data, boost-leak testing, and transmission scans with fluid inspection.",
    services: [
      "Coolant-loss and overheating diagnosis",
      "EcoBoost engine diagnosis and repair",
      "Automatic-transmission diagnosis and service",
      "AWD power transfer unit service",
      "Check-engine light and misfire diagnosis",
      "Brake, suspension and steering service",
    ],
    maintenance:
      "Escape service needs vary by engine, transmission and whether the vehicle is AWD. We follow the owner's manual and vehicle-specific information, including the coolant and fluids Ford specifies, rather than a one-size interval.",
    driving:
      "If the temperature gauge rises, a low-coolant warning appears or the check-engine light flashes, stop driving and call us. Continuing to drive an overheating turbocharged engine can turn a smaller repair into a much larger one.",
    timing:
      "Straightforward inspections are often same-day. Confirming internal coolant intrusion can require added testing, and repair timing then depends on parts availability and the repair chosen.",
    cost:
      "The engine, whether the problem is an external leak or internal, the diagnostic time and parts access determine what an Escape repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Ford bulletins, recalls or extended coverage may apply to some Escape engines by VIN and build date. Extended service contract coverage depends on the individual agreement. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Ford Escape in Crown Point?",
        answer:
          "Yes. R Complete Auto Care diagnoses and repairs Escapes with EcoBoost, 2.5L and hybrid powertrains at our Crown Point, IN shop, and we serve St. John, Schererville, Merrillville and Cedar Lake.",
      },
      {
        question: "My Escape keeps losing coolant but I see no leak. What is wrong?",
        answer:
          "It can be an external leak that evaporates on hot parts, or coolant entering a cylinder on some EcoBoost engines. We pressure-test the system and check the cylinders to tell the two apart before recommending a repair.",
      },
      {
        question: "Is my Escape covered by a Ford bulletin or recall?",
        answer:
          "Coverage depends on the VIN and build date. Have the VIN checked by a Ford dealer and at NHTSA.gov; we can diagnose the vehicle and document the findings either way.",
      },
      {
        question: "Can you handle my Escape extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/repair-guides/ford-escape-coolant-intrusion", label: "Ford Escape coolant intrusion guide" },
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/car-overheating-crown-point-in", label: "Overheating diagnosis" },
    ],
    relatedModels: [
      { href: "/ford-f-150-repair-crown-point-in", label: "Ford F-150 repair" },
      { href: "/jeep-grand-cherokee-repair-crown-point-in", label: "Jeep Grand Cherokee repair" },
    ],
  },
  {
    slug: "jeep-grand-cherokee-repair-crown-point-in",
    make: "Jeep",
    makeSlug: "jeep-repair-crown-point-in",
    model: "Grand Cherokee",
    shortName: "Jeep Grand Cherokee",
    title: "Jeep Grand Cherokee Repair Crown Point, IN",
    description:
      "Jeep Grand Cherokee repair in Crown Point, IN: Pentastar tick, oil cooler leaks, HEMI lifters, transmission and electrical diagnostics. Call (219) 262-2711.",
    eyebrow: "Jeep Grand Cherokee service in Crown Point",
    heading: "Jeep Grand Cherokee Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Jeep Grand Cherokee at our Crown Point, IN shop, including the 3.6L Pentastar and 5.7L HEMI. We confirm the exact engine, transmission and 4x4 system and test before recommending parts, handle extended-warranty claims, and serve Crown Point, St. John, Schererville, Merrillville and Cedar Lake.",
    intro:
      "A tick, an oil leak at the top of the engine, a harsh shift or an electrical fault on a Grand Cherokee can each have more than one cause. We identify the powertrain and test what the vehicle is actually doing before recommending parts.",
    problems: [
      {
        name: "3.6L Pentastar valvetrain tick",
        detail:
          "A tick on the 3.6L Pentastar can come from rocker arms, lifters, an exhaust leak or an accessory. We isolate the noise and check for related misfire data before recommending valvetrain work. Our repair guide covers this in detail.",
      },
      {
        name: "Oil filter housing and oil cooler leaks",
        detail:
          "On the 3.6L the oil filter housing and cooler sit in the valley of the engine and can leak oil or coolant as they age. We confirm the leak source before recommending the housing, since other gaskets nearby can leak too.",
      },
      {
        name: "5.7L HEMI lifter and camshaft concerns",
        detail:
          "Some 5.7L HEMI engines develop a tick or misfire tied to lifters and camshaft wear. We confirm the affected cylinder with data and mechanical checks before recommending internal engine work.",
      },
      {
        name: "8-speed automatic shifting concerns",
        detail:
          "Harsh or delayed shifts can come from software, fluid condition or internal faults. We road test and scan the transmission module before recommending a repair.",
      },
      {
        name: "Electrical and power-distribution faults",
        detail:
          "No-start, stalling or accessory faults can trace to the power-distribution module, wiring, the battery or the charging system. We test the circuits and module behavior before condemning major electronic components.",
      },
    ],
    warningSigns: [
      "Ticking that gets louder with engine speed",
      "Oil or coolant smell, or oil on top of the engine",
      "Misfire or flashing check-engine light",
      "Harsh, delayed or flaring shifts",
      "Intermittent no-start, stalling or warning lights",
    ],
    diagnostic:
      "We identify the exact engine, transmission and 4x4 system, review your description and service history, and road test when it is safe. Testing may include misfire data, noise isolation, oil and coolant leak tracing, a cooling-system pressure test, transmission scans, and voltage-drop testing on suspect circuits.",
    services: [
      "Engine noise and valvetrain diagnosis",
      "Oil and coolant leak repair",
      "Automatic-transmission diagnosis and service",
      "Electrical and no-start diagnosis",
      "Check-engine light and misfire diagnosis",
      "Brake, suspension and 4x4 service",
    ],
    maintenance:
      "Grand Cherokee service needs vary by engine, transmission and 4x4 system. We follow the owner's manual and vehicle-specific information, including the fluids Jeep specifies, rather than a one-size interval.",
    driving:
      "If you hear an unfamiliar tick, contact us to discuss safe transport. A flashing check-engine light, an oil-pressure warning, overheating or a loss of power means stop safely and arrange assistance.",
    timing:
      "Straightforward inspections are often same-day. Intermittent electrical faults and internal engine concerns can require added testing, and repair timing then depends on parts availability and access.",
    cost:
      "The engine, the confirmed cause, the diagnostic time and parts access determine what a Grand Cherokee repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Extended service contract coverage for Grand Cherokee repairs depends on the individual agreement. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Jeep Grand Cherokee in Crown Point?",
        answer:
          "Yes. R Complete Auto Care diagnoses and repairs Grand Cherokees with the 3.6L Pentastar and 5.7L HEMI at our Crown Point, IN shop, and we serve St. John, Schererville, Merrillville and Cedar Lake.",
      },
      {
        question: "My Grand Cherokee ticks. Does it need rocker arms?",
        answer:
          "Not always. A tick can come from rocker arms or lifters, but also from an exhaust leak or an accessory. We isolate the noise and check the data before recommending valvetrain work.",
      },
      {
        question: "Why is there oil on top of my 3.6L engine?",
        answer:
          "A common source is the oil filter housing and cooler in the engine valley, but nearby gaskets can leak too. We trace the leak to its source before recommending a repair.",
      },
      {
        question: "Can you handle my Grand Cherokee extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/repair-guides/jeep-36-pentastar-tick", label: "Jeep 3.6 Pentastar tick guide" },
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/services/electrical-diagnostics", label: "Electrical diagnostics" },
    ],
    relatedModels: [
      { href: "/ford-escape-repair-crown-point-in", label: "Ford Escape repair" },
      { href: "/chevrolet-silverado-repair-crown-point-in", label: "Chevrolet Silverado repair" },
    ],
  },
  {
    slug: "chevrolet-equinox-repair-crown-point-in",
    make: "Chevrolet",
    makeSlug: "chevrolet-repair-crown-point-in",
    model: "Equinox",
    shortName: "Chevrolet Equinox",
    title: "Equinox Repair Crown Point, IN | R Complete Auto Care",
    description:
      "Chevrolet Equinox diagnostics in Crown Point, IN — 2.4L oil use and timing chains, shifting, cooling, and turbo concerns. (219) 262-2711.",
    eyebrow: "Chevrolet Equinox service in Crown Point",
    heading: "Chevrolet Equinox Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Chevrolet Equinox at 1305 E Summit St, Crown Point, IN 46307, including the 2.4L four-cylinder, V6, and turbocharged 1.5L and 2.0L engines. We test before recommending parts, straightforward inspections are often same-day, and we handle extended warranty claims. Call (219) 262-2711.",
    intro:
      "Equinox generations use different engines and transmissions, so a start-up rattle, a shift problem, and a coolant smell each need a different test plan. We confirm the exact engine and model year before testing, then work from what your Equinox is actually doing.",
    problems: [
      {
        name: "2.4L oil consumption and timing-chain wear",
        detail:
          "The 2.4L four-cylinder used in many 2010 to 2017 Equinox models can use oil between changes, and low oil speeds up timing-chain and tensioner wear. We measure consumption over distance and check the oil level history before concluding the chain or engine needs work.",
      },
      {
        name: "Cam and crank timing codes (P0016, P0017, P0011, P0014)",
        detail:
          "P0016 and P0017 mean the camshaft and crankshaft positions no longer correlate, and P0011 and P0014 flag camshaft timing that is over-advanced or out of range. A worn chain is only one cause; low oil or a sticking oil control solenoid can set the same codes. We test the control side and the chain before recommending a repair.",
      },
      {
        name: "Automatic-transmission shifting concerns",
        detail:
          "Hesitation, flaring, or harsh shifts can come from fluid condition, a sensor, or internal wear. We road test, scan transmission data, and inspect the fluid with the correct procedure before recommending service or repair.",
      },
      {
        name: "Cooling-system leaks and overheating",
        detail:
          "Water pumps, hoses, radiators, and thermostat housings can leak as an Equinox ages. Because overheating can damage the engine, we pressure-test the cooling system and find the leak instead of topping off coolant.",
      },
      {
        name: "Turbo boost, PCV, and misfire concerns on 1.5L and 2.0L engines",
        detail:
          "On turbocharged Equinox engines, a boost leak, a PCV fault, or a failing ignition part can cause reduced power or a misfire. We use scan data and smoke or pressure testing to confirm the cause first.",
      },
    ],
    warningSigns: [
      "A rattle for a few seconds on a cold start",
      "Oil level dropping between changes with no visible leak",
      "Check-engine light with timing or misfire codes",
      "Hesitation, flaring, or harsh automatic shifts",
      "Coolant loss, a sweet smell, or a rising temperature gauge",
    ],
    diagnostic:
      "We identify the exact engine and transmission, review your description and oil-change history, and road test when it is safe. Testing may include scan and cam-timing data, an oil-level and consumption check, a cooling-system pressure test, boost or smoke testing on turbo engines, and transmission fluid inspection.",
    services: [
      "Timing-chain and cam-timing diagnosis",
      "Oil-consumption and PCV diagnosis",
      "Automatic-transmission diagnosis and service",
      "Cooling-system and water-pump repair",
      "Turbo, misfire, and check-engine diagnosis",
      "Brake, suspension, and A/C service",
    ],
    maintenance:
      "Equinox service needs vary by engine, model year, and how the vehicle is driven. We follow the owner's manual and vehicle-specific information, and on engines that use oil we check the level between changes rather than waiting for the next interval.",
    driving:
      "A steady check-engine light with otherwise normal driving may allow a careful trip for diagnosis, but an oil-pressure or low-oil warning, overheating, a brake warning, a flashing check-engine light, or a loud rattle means stop and call us.",
    timing:
      "Straightforward inspections are often same-day. Intermittent timing, shifting, or boost concerns can require added testing, and repair timing then depends on parts availability and access.",
    cost:
      "The engine, the diagnostic time, parts access, and whether low oil or overheating has affected another part determine what an Equinox repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Many Equinox engine, transmission, and cooling repairs are commonly covered by extended service contracts. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Chevrolet Equinox in Crown Point?",
        answer:
          "Yes. R Complete Auto Care repairs the Equinox, including 2.4L, V6, and turbocharged engines, at 1305 E Summit St, Crown Point, IN 46307. We are open Mon–Fri 8am–6pm and Sat 8am–2pm. Call (219) 262-2711 or book online.",
      },
      {
        question: "Why does my Equinox rattle when it starts?",
        answer:
          "A short rattle on a cold start can come from a worn timing chain or tensioner, especially on engines that run low on oil. It can also come from other parts, so we check oil level and test cam-timing data before recommending chain work.",
      },
      {
        question: "My Equinox is using oil. Is the engine bad?",
        answer:
          "Not necessarily. Some 2.4L engines use oil between changes through the rings or the PCV system. We measure the consumption and inspect crankcase ventilation first, because low oil is also what wears the timing chain.",
      },
      {
        question: "How long does Equinox diagnosis take?",
        answer:
          "Straightforward inspections are often same-day. An intermittent timing, shifting, or boost concern can need more testing, and repair time then depends on parts and access. We give you a timeline before you approve work.",
      },
      {
        question: "Can you handle my Equinox extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/check-engine-light", label: "Check engine light diagnostics" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
    ],
    relatedModels: [
      { href: "/chevrolet-silverado-repair-crown-point-in", label: "Chevrolet Silverado repair" },
      { href: "/ford-escape-repair-crown-point-in", label: "Ford Escape repair" },
    ],
  },
  {
    slug: "ford-explorer-repair-crown-point-in",
    make: "Ford",
    makeSlug: "ford-repair-crown-point-in",
    model: "Explorer",
    shortName: "Ford Explorer",
    title: "Ford Explorer Repair Crown Point, IN | R Complete Auto Care",
    description:
      "Ford Explorer diagnostics in Crown Point, IN — 3.5L water pump and coolant intrusion, AWD PTU leaks, shifting, and electrical faults. (219) 262-2711.",
    eyebrow: "Ford Explorer service in Crown Point",
    heading: "Ford Explorer Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Ford Explorer at 1305 E Summit St, Crown Point, IN 46307, including 3.5L V6, EcoBoost, and AWD models. We test before recommending parts, straightforward inspections are often same-day, and we handle extended warranty claims. Call (219) 262-2711.",
    intro:
      "Explorer generations differ in engine, transmission, and all-wheel-drive hardware, so a coolant loss, a drivetrain noise, and a shifting complaint each point to a different test. We confirm the exact engine and drivetrain before testing what your Explorer is actually doing.",
    problems: [
      {
        name: "Internal water pump and coolant intrusion on 3.5L V6 engines",
        detail:
          "On many 3.5L Explorers the water pump sits inside the engine and is driven by the timing chain, so a leak can send coolant into the oil. We pressure-test the cooling system, check the oil for coolant, and confirm the source before recommending any repair.",
      },
      {
        name: "AWD power transfer unit (PTU) leaks and noise on 2011–2019 models",
        detail:
          "Many AWD Explorers from the 2011 to 2019 generation use a power transfer unit that can leak fluid or make noise as it ages. We inspect for the leak, check fluid condition, and road test to confirm the PTU is the source before recommending service. Other generations use different AWD hardware, so we confirm yours first.",
      },
      {
        name: "Automatic-transmission shifting concerns",
        detail:
          "Many 2011 to 2019 Explorers use a six-speed automatic, 2020 and newer models use a ten-speed, and earlier generations used other automatics. Harsh, delayed, or erratic shifts can come from fluid condition, a sensor, or internal wear, so we confirm the transmission first, then road test and scan before recommending service.",
      },
      {
        name: "Overheating and heater problems",
        detail:
          "A rising temperature gauge or a heater that blows cool air can come from low coolant, a failing thermostat, or air in the system. We test the cooling system and find the cause before replacing parts.",
      },
      {
        name: "Electrical and infotainment faults",
        detail:
          "Warning messages, a blank or frozen touchscreen, or a battery that drains can trace to a module, wiring, or software condition. We scan the modules and test the circuit before recommending a replacement.",
      },
    ],
    warningSigns: [
      "Coolant level dropping, or milky or foamy oil",
      "Fluid leaking near the rear of the transmission on an AWD Explorer",
      "Harsh, delayed, or erratic automatic shifts",
      "A temperature gauge that climbs or a heater that stays cool",
      "Warning messages, a frozen screen, or a battery that keeps going flat",
    ],
    diagnostic:
      "We identify the exact engine, transmission, and AWD system, review your description and service history, and road test when it is safe. Testing may include a cooling-system pressure test, an oil check for coolant, scan and module data, a PTU leak inspection, and transmission road testing with fluid inspection.",
    services: [
      "Cooling-system and water-pump diagnosis",
      "AWD and PTU diagnosis and service",
      "Automatic-transmission diagnosis and service",
      "Check-engine and electrical diagnosis",
      "Heater and A/C repair",
      "Brake, suspension, and maintenance service",
    ],
    maintenance:
      "Explorer service needs vary by engine, transmission, and AWD equipment. We follow the owner's manual and vehicle-specific information, including the correct fluids, rather than a one-size interval.",
    driving:
      "A steady check-engine light with otherwise normal driving may allow a careful trip for diagnosis, but overheating, milky oil, an oil-pressure or brake warning, a flashing check-engine light, or a loud drivetrain noise means stop and call us.",
    timing:
      "Straightforward inspections are often same-day. Intermittent cooling, drivetrain, or electrical concerns can require added testing, and repair timing then depends on parts availability and access.",
    cost:
      "The engine and drivetrain, the diagnostic time, parts access, and whether coolant or low oil has affected another system determine what an Explorer repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Many Explorer engine, transmission, and cooling repairs are commonly covered by extended service contracts. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Ford Explorer in Crown Point?",
        answer:
          "Yes. R Complete Auto Care repairs the Explorer, including 3.5L V6, EcoBoost, and AWD models, at 1305 E Summit St, Crown Point, IN 46307. We are open Mon–Fri 8am–6pm and Sat 8am–2pm. Call (219) 262-2711 or book online.",
      },
      {
        question: "Can coolant get into the oil on a 3.5L Explorer?",
        answer:
          "It can. Many 3.5L engines use an internal water pump, and a leak there can mix coolant with the oil. We pressure-test the cooling system and check the oil before recommending a repair.",
      },
      {
        question: "Why is my AWD Explorer leaking fluid near the transmission?",
        answer:
          "On many 2011 to 2019 AWD Explorers the power transfer unit can leak as it ages, but other seals can leak in the same area. We trace the leak to its source and check fluid condition before recommending service.",
      },
      {
        question: "How long does Explorer diagnosis take?",
        answer:
          "Straightforward inspections are often same-day. An intermittent cooling, drivetrain, or electrical concern can need more testing, and repair time then depends on parts and access. We give you a timeline before you approve work.",
      },
      {
        question: "Can you handle my Explorer extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/services/electrical-diagnostics", label: "Electrical diagnostics" },
      { href: "/services/diagnostics", label: "Auto diagnostics" },
    ],
    relatedModels: [
      { href: "/ford-f-150-repair-crown-point-in", label: "Ford F-150 repair" },
      { href: "/ford-escape-repair-crown-point-in", label: "Ford Escape repair" },
    ],
  },
  {
    slug: "toyota-rav4-repair-crown-point-in",
    make: "Toyota",
    makeSlug: "toyota-repair-crown-point-in",
    model: "RAV4",
    shortName: "Toyota RAV4",
    title: "Toyota RAV4 Repair Crown Point, IN | R Complete Auto Care",
    description:
      "Toyota RAV4 diagnostics in Crown Point, IN — oil consumption, water pump leaks, hybrid system faults, misfires, and shifting. (219) 262-2711.",
    eyebrow: "Toyota RAV4 service in Crown Point",
    heading: "Toyota RAV4 Repair and Diagnostics in Crown Point, IN",
    tldr: "R Complete Auto Care diagnoses and repairs the Toyota RAV4 at 1305 E Summit St, Crown Point, IN 46307, including gas and hybrid models. We test before recommending parts, straightforward inspections are often same-day, and we handle extended warranty claims. Call (219) 262-2711.",
    intro:
      "RAV4 generations use different engines, and hybrid models add a high-voltage system, so an oil-level question, a coolant smell, and a hybrid warning each need a different test plan. We confirm the exact engine and whether it is a hybrid before testing what your RAV4 is actually doing.",
    problems: [
      {
        name: "Oil consumption on some four-cylinder engines",
        detail:
          "Some RAV4 four-cylinder engines can use oil between changes through the rings or the PCV system. We measure consumption over distance and inspect crankcase ventilation before concluding the engine needs internal work.",
      },
      {
        name: "Water pump and cooling-system leaks",
        detail:
          "Water pumps, hoses, and radiators can leak as a RAV4 ages, and a pink crust or coolant smell is a common sign. We pressure-test the cooling system and pinpoint the leak instead of topping off coolant.",
      },
      {
        name: "Hybrid system warnings and hybrid battery concerns",
        detail:
          "On hybrid RAV4s, a warning message, reduced power, or a failing cooling fan for the hybrid battery can each point to a different part. We scan the hybrid modules and test the system before recommending any battery work.",
      },
      {
        name: "Rough idle and misfires from intake deposits",
        detail:
          "Some newer RAV4 engines use both port and direct fuel injection, and intake deposits can still contribute to a rough idle or a misfire. We start from the symptom and confirm the cause with scan data and inspection before recommending a cleaning service.",
      },
      {
        name: "Automatic-transmission shifting concerns",
        detail:
          "Hesitation, harsh shifts, or a shudder can come from fluid condition, software, or internal wear. We road test, scan, and inspect the fluid with the correct procedure before recommending service.",
      },
    ],
    warningSigns: [
      "Oil level dropping between changes with no visible leak",
      "Coolant loss, a sweet smell, or a pink crust near the engine",
      "A hybrid system warning or reduced power on a hybrid RAV4",
      "A rough idle or a check-engine light with misfire codes",
      "Hesitation, harsh shifts, or a shudder from the transmission",
    ],
    diagnostic:
      "We identify the exact engine and whether the RAV4 is gas or hybrid, review your description and service history, and road test when it is safe. Testing may include scan and hybrid-module data, an oil-consumption check, a cooling-system pressure test, misfire and fuel-trim analysis, and transmission fluid inspection.",
    services: [
      "Oil-consumption and PCV diagnosis",
      "Cooling-system and water-pump repair",
      "Hybrid-system diagnosis",
      "Misfire, rough-idle, and check-engine diagnosis",
      "Automatic-transmission diagnosis and service",
      "Brake, suspension, and A/C service",
    ],
    maintenance:
      "RAV4 service needs vary by engine, gas or hybrid, and model year. We follow the owner's manual and vehicle-specific information, including the correct fluids, rather than a one-size interval.",
    driving:
      "A steady check-engine light with otherwise normal driving may allow a careful trip for diagnosis, but overheating, an oil-pressure or low-oil warning, a brake warning, a flashing check-engine light, or any hybrid system warning means stop and call us.",
    timing:
      "Straightforward inspections are often same-day. Intermittent oil, cooling, or hybrid-system concerns can require added testing, and repair timing then depends on parts availability and access.",
    cost:
      "The engine and whether the RAV4 is gas or hybrid, the diagnostic time, parts access, and whether one failure has affected another system determine what a RAV4 repair involves. Diagnosis comes first so the estimate matches the demonstrated fault.",
    warranty:
      "Many RAV4 engine, transmission, and cooling repairs are commonly covered by extended service contracts. We document the diagnosis and work with administrators while your contract governs coverage.",
    faqs: [
      {
        question: "Do you repair the Toyota RAV4 in Crown Point?",
        answer:
          "Yes. R Complete Auto Care repairs the RAV4, including gas and hybrid models, at 1305 E Summit St, Crown Point, IN 46307. We are open Mon–Fri 8am–6pm and Sat 8am–2pm. Call (219) 262-2711 or book online.",
      },
      {
        question: "My RAV4 is using oil. Does it need an engine?",
        answer:
          "Not necessarily. Some four-cylinder engines use oil through the rings or the PCV system. We measure the consumption and inspect crankcase ventilation first, then explain whether internal work is warranted.",
      },
      {
        question: "Do you work on hybrid RAV4s?",
        answer:
          "Yes. We scan the hybrid modules and test the system to confirm the actual fault before recommending any major component, including the hybrid battery.",
      },
      {
        question: "How long does RAV4 diagnosis take?",
        answer:
          "Straightforward inspections are often same-day. An intermittent oil, cooling, or hybrid-system concern can need more testing, and repair time then depends on parts and access. We give you a timeline before you approve work.",
      },
      {
        question: "Can you handle my RAV4 extended warranty claim?",
        answer:
          "Yes. We document findings, contact your warranty administrator, and respond to their requests. The contract's terms decide coverage and authorization.",
      },
    ],
    relatedServices: [
      { href: "/services/engine-repair", label: "Engine repair" },
      { href: "/services/check-engine-light", label: "Check engine light diagnostics" },
      { href: "/services/transmission-repair", label: "Transmission repair" },
      { href: "/services/diagnostics", label: "Auto diagnostics" },
    ],
    relatedModels: [
      { href: "/honda-cr-v-repair-crown-point-in", label: "Honda CR-V repair" },
      { href: "/ford-escape-repair-crown-point-in", label: "Ford Escape repair" },
    ],
  },
];

export const MODEL_PAGES = models;

export function getModelPage(slug: string): ModelPageData {
  const page = models.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Unknown model page: ${slug}`);
  return page;
}

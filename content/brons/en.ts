import type { BronsSite } from "./types";
import { BOOKING_BRAND, CALENDLY, EMAIL, LINKEDIN, PHOTOS, SIGN_IN, TEL, TEL_DISPLAY } from "../shared";
import { BAY } from "./media";
import { bronsLegal } from "./legal";
import legal from "./legal-en";
import { FORMS } from "./forms";
import { CONTACT_LIVE } from "./contact";

const forms = FORMS.en;
/** The contact page is linked only once the form can deliver (content/brons/contact.ts). */
const contactLinks = CONTACT_LIVE ? [{ label: forms.contact.nav, href: "/contact" }] : [];

const bookDemo = { label: "Book a demo", href: "/demo" };
const howItWorks = { label: "See how it works", href: "/product" };

const cta = {
  title: "See one of your repairs become a claim",
  text: "Bring a repair you did this week. In 30 minutes we show how Brons turns it into a story that is ready for warranty.",
  primary: bookDemo,
  secondary: howItWorks,
  note: "Talk to the founder. No obligations.",
};

const knowledgeFeatures = [
  { icon: "search", title: "Ask by symptom or fault code", text: "The same rough cold start, six months later. The technician asks and hears how it was diagnosed and fixed the last time." },
  { icon: "checklist", title: "One way of documenting", text: "Symptom, diagnosis, fix and outcome, recorded the same way for every repair and by every technician." },
  { icon: "users", title: "New technicians learn from real repairs", text: "Not from a manual, but from how your own workshop solved the same fault on the same model." },
];

const en: BronsSite = {
  lang: "en",
  meta: {
    name: "Brons",
    titleSuffix: " | Brons",
    description: "Brons is the voice agent for the service bay. It captures what technicians say while they repair a car and writes the warranty repair story: complaint, cause and correction.",
    tel: TEL, telDisplay: TEL_DISPLAY, email: EMAIL, calendly: CALENDLY, linkedin: LINKEDIN, signIn: SIGN_IN,
  },
  ui: {
    nav: {
      product: "Product", specialties: "", customers: "", company: "Company", signIn: "Sign in", signInHref: "/sign-in", cta: bookDemo,
      productOverview: { title: "", text: "", button: "" },
      productGroups: [], specialtyItems: [], companyItems: [],
      links: [
        { label: "How it works", href: "/product" },
        { label: "Warranty example", href: "/#example" },
        { label: "About", href: "/about" },
        ...contactLinks,
      ],
      language: "Language", menu: "Menu", close: "Close",
    },
    footer: {
      tagline: "The voice agent for the service bay. The technician talks, the warranty claim is written.",
      groups: [
        { title: "Product", items: [{ label: "How it works", href: "/product" }, { label: "Warranty example", href: "/#example" }, { label: "Book a demo", href: "/demo" }] },
        { title: "Company", items: [{ label: "About", href: "/about" }, { label: "Safety & Compliance", href: "/safety-compliance" }, ...contactLinks, { label: "Sign in", href: "/sign-in" }] },
      ],
      legal: [{ label: "Privacy Policy", href: "/privacy" }, { label: "Terms & Conditions", href: "/terms" }, { label: "Cookie Policy", href: "/cookies" }],
      copyright: "© 2026 Brons",
      social: false,
    },
    consent: { text: "We use one analytics tool (PostHog, hosted in the EU) to see which pages help visitors. It runs only if you agree. No advertising cookies.", accept: "Accept analytics", decline: "Decline", policy: "Cookie policy" },
    common: {
      bookDemo: "Book a demo", callDemo: "", demoNote: "Talk to the founder. No obligations.", learnMore: "Learn more", readStory: "", readMore: "Read more", discoverMore: "Discover more", fullStory: "", getStarted: "Get started", contactSales: "Contact sales", mostPopular: "", perMonth: "", playVideo: "Play video", pauseVideo: "Pause video", customerStories: "", allSpecialties: "", openRoles: "", search: "Search", skip: "Skip to main content",
    },
  },

  home: {
    meta: {
      title: "Voice agent for warranty claims in the service bay | Brons",
      description: "Brons captures what technicians say while they repair a car and writes the warranty repair story: complaint, cause and correction, checked against what the manufacturer asks for.",
    },
    hero: {
      title: "The technician talks.\nThe warranty claim is written.",
      subtitle: "Brons listens while your technicians repair the car and turns their words into the repair story the manufacturer asks for: complaint, cause and correction. Complete before the car leaves the lift.",
      primary: bookDemo, secondary: howItWorks, note: "Talk to the founder. No obligations.",
      slides: [
        { ...BAY.wheel, bubbles: [
          { side: "start", kind: "user", name: "Sven", text: "Humming front left above 60 km/h. The wheel bearing has play, I'm replacing the hub." },
          { side: "end", kind: "agent", text: "Noted. How did you confirm the bearing is the cause?" },
          { side: "start", kind: "user", name: "Sven", text: "Play at twelve and six o'clock, and it grinds when I spin the wheel by hand." },
          { side: "end", kind: "agent", text: "Added to the cause. Complaint, cause and correction are complete. Sent to warranty for review." },
        ] },
        { ...BAY.tire, bubbles: [
          { side: "start", kind: "user", name: "Daan", text: "Tire pressure warning stays on. The rear right sensor gives no signal on the tool, the other three do." },
          { side: "end", kind: "agent", text: "Noted as the cause. What did you do?" },
          { side: "start", kind: "user", name: "Daan", text: "Replaced the rear right sensor and relearned all four. The warning is off." },
          { side: "end", kind: "agent", text: "Correction added. The story is complete and sent to warranty for review." },
        ] },
      ],
    },
    problem: {
      title: "Warranty work is done in the bay.\nIt gets lost at the keyboard.",
      lede: "The repair is right. The story on the claim is three words long. That gap is where warranty money goes.",
      items: [
        { icon: "clock", title: "Typing comes last", text: "A technician is paid to repair, not to type. The story gets written at the end of the day, from memory, between two other cars." },
        { icon: "search", title: "Warranty chases the details", text: "Which test proved the cause? What was the mileage? Which fault code? The warranty administrator walks to the bay to ask, days after the repair." },
        { icon: "undo", title: "The manufacturer sends it back", text: "A claim without a proven cause is returned, paid late or charged back after an audit. The work was done. The dealership carries the cost." },
      ],
    },
    example: {
      title: "From spoken words to a claim-ready story",
      lede: "One repair, told while the work is being done. This is an example with a made-up vehicle.",
      spoken: {
        title: "What the technician says",
        who: "Sven, technician",
        brons: "Brons",
        lines: [
          { who: "tech", at: "0:00", text: "Repair order four eight two one three. The customer says the engine runs rough on a cold start and the engine light is on." },
          { who: "tech", at: "0:09", text: "Read the fault memory. P0302, misfire cylinder two, stored fourteen times." },
          { who: "tech", at: "0:17", text: "Swapped the coil from cylinder two to cylinder three. The misfire moved to three, so the coil is the cause. The spark plug on two is fine, gap is in spec." },
          { who: "brons", at: "0:31", text: "What is the mileage?" },
          { who: "tech", at: "0:33", text: "Eighty-four thousand two hundred and twelve." },
          { who: "tech", at: "0:38", text: "Replaced the ignition coil on cylinder two. Cleared the fault memory, cold start and an eight kilometre test drive. No misfire, no codes." },
        ],
      },
      claim: {
        title: "What Brons writes",
        order: "Repair order 48213",
        vehicle: "Compact SUV, 1.5 petrol, 2023",
        rows: [
          { label: "Complaint", text: "Customer reports the engine runs rough on a cold start. Engine warning light is on." },
          { label: "Cause", text: "Fault code P0302 (misfire cylinder 2) stored 14 times. Ignition coil moved from cylinder 2 to cylinder 3: the misfire followed the coil to cylinder 3. Ignition coil cylinder 2 is defective. Spark plug cylinder 2 checked, gap within specification." },
          { label: "Correction", text: "Ignition coil cylinder 2 replaced. Fault memory cleared. Cold start and 8 km test drive: no misfire, no fault codes." },
        ],
        chips: [
          { label: "Fault code", value: "P0302" },
          { label: "Mileage", value: "84,212 km" },
          { label: "Part", value: "Ignition coil, 1x" },
          { label: "Test drive", value: "8 km" },
        ],
        checksTitle: "Checked before the car leaves the lift",
        checks: ["Complaint in the customer's words", "Cause proven by a test", "Fault code recorded", "Mileage recorded", "Repair verified"],
        status: "Ready for the warranty administrator",
      },
    },
    steps: {
      title: "How it works",
      lede: "Four steps. The technician only does the first one.",
      items: [
        { title: "The technician talks", text: "A headset or a phone in the bay. The technician says what the customer reported, what was tested, what was found and what was done. Hands stay on the car." },
        { title: "Brons writes the repair story", text: "The spoken words become complaint, cause and correction, with fault codes, measurements, parts and mileage in the right place." },
        { title: "Brons asks what is missing", text: "The story is compared with what the manufacturer's warranty policy asks for. If the cause is not proven or the mileage is missing, Brons asks while the car is still on the lift." },
        { title: "Warranty reviews and submits", text: "The warranty administrator gets a complete story, corrects what needs correcting and submits the claim. Brons drafts. Your people decide." },
      ],
      cta: { label: "See it step by step", href: "/product" },
    },
    team: {
      title: "One repair story.\nThree people who get their time back.",
      lede: "The story is told once, in the bay. Nobody has to reconstruct it later.",
      roles: [
        { icon: "user", title: "The technician", text: "Talks instead of types.", points: ["No keyboard in the bay", "A short spoken note per repair, in their own words", "Questions come while the car is still there, not three days later"] },
        { icon: "inbox", title: "The warranty administrator", text: "Reviews instead of chases.", points: ["Every story arrives as complaint, cause and correction", "Missing details are asked for before the car leaves", "Time goes to submitting claims, not to walking to the bay"] },
        { icon: "chart", title: "The service manager", text: "Sees every repair documented the same way.", points: ["Stories that hold up when the manufacturer audits", "One standard across technicians, shifts and locations", "A record of what was done on every repair order"] },
      ],
    },
    knowledge: {
      title: "Every repair becomes something the next technician can find",
      lede: "What your best technicians know lives in their heads. It leaves when they do. Brons keeps it in your workshop.",
      features: knowledgeFeatures,
    },
    rollout: {
      title: "Start with one brand at one location",
      lede: "No new hardware in the bay and nothing to replace. Brons works next to the systems you have.",
      steps: [
        { title: "We set up your warranty requirements", text: "For the brand you start with: what a repair story must contain before the manufacturer accepts it." },
        { title: "Technicians talk, you compare", text: "Brons runs next to the way you work today. You put its stories beside the ones you submit now." },
        { title: "Warranty works from Brons", text: "When the stories hold up, the warranty administrator reviews and submits from Brons. Then the next brand or location follows." },
      ],
    },
    privacy: {
      title: "Built for the workshop floor and for the works council",
      lede: "A microphone in the bay raises fair questions. These are the answers.",
      items: [
        { icon: "pause", title: "Recorded only when the technician starts it", text: "Brons does not listen all day. A note starts and stops when the technician says so." },
        { icon: "users", title: "Not a tool to monitor people", text: "The record is about the repair, not about the person. No productivity scores and no ranking of technicians." },
        { icon: "lock", title: "Hosted in the EU", text: "Audio and repair records of European dealerships are stored and processed in the EU, under a data processing agreement." },
        { icon: "shield", title: "Your data stays yours", text: "Audio is deleted after the period you set. Your repair records are never sold and are not used to train general models." },
      ],
      link: { label: "Safety and compliance", href: "/safety-compliance" },
    },
    cta,
  },

  product: {
    meta: {
      title: "How it works | Brons",
      description: "From the technician's spoken note to a warranty repair story: capture in the bay, complaint, cause and correction, a check on what is missing and review by your warranty administrator.",
    },
    hero: {
      title: "How Brons works",
      subtitle: "From the technician's words to a complete warranty story",
      image: { src: PHOTOS.lift, alt: "Brake disc on a car on a lift in the workshop" },
      overlay: [
        { side: "start", kind: "user", name: "Sven", text: "Brake judder at motorway speed. Front discs have 0.09 mm runout, the limit is 0.05." },
        { side: "end", kind: "agent", text: "Noted as the cause, with the measurement. What did you replace?" },
      ],
    },
    sections: [
      { key: "capture", title: "Capture in the bay", lede: "The story is told while the work is done, not reconstructed afterwards.", visual: "voice", features: [
        { icon: "chat", title: "A headset or a phone", text: "Nothing to install in the bay. The technician starts a note, talks and gets on with the repair." },
        { icon: "user", title: "In their own words", text: "No form and no fixed order. Complaint, tests, findings and repair can come as the work goes." },
        { icon: "checklist", title: "Workshop vocabulary", text: "Part names, fault codes, measurements and abbreviations are written the way a technician means them." },
      ] },
      { key: "story", title: "The repair story: complaint, cause, correction", lede: "The three parts every manufacturer asks for, each with the facts that belong to it.", visual: "claim", features: [
        { icon: "doc", title: "Complaint", text: "What the customer reported, in the customer's words, and when it happens." },
        { icon: "search", title: "Cause", text: "What was tested, what was measured and why that proves the failed part." },
        { icon: "check", title: "Correction", text: "What was replaced or repaired, and how the technician verified the fault is gone." },
      ] },
      { key: "check", title: "Checked before the car leaves the lift", lede: "A claim fails on what is missing. Brons looks for it while the technician can still answer.", visual: "check", features: [
        { icon: "shield", title: "Against the manufacturer's requirements", text: "Per brand we set up what a story must contain: the proven cause, fault codes, measurements and mileage." },
        { icon: "chat", title: "A question, not a rejection", text: "If something is missing, Brons asks the technician right away, by voice. One answer and the story is complete." },
        { icon: "eye", title: "Nothing invented", text: "Brons writes only what the technician said or measured. What it does not know, it asks or leaves open for review." },
      ] },
      { key: "review", title: "Your warranty administrator decides", lede: "Brons drafts. A person reviews, corrects and submits.", visual: "review", features: [
        { icon: "inbox", title: "One queue of finished stories", text: "Each repair order with its story, the checks it passed and anything still open." },
        { icon: "undo", title: "Corrections stay visible", text: "Every change to a story is logged with who made it and when, next to the original spoken note." },
        { icon: "plug", title: "Into your systems", text: "Copy or export the story to the manufacturer portal or your dealer management system. Writing it there directly is on our roadmap." },
      ] },
      { key: "knowledge", title: "A repair history you can ask", lede: "Every story is kept as symptom, diagnosis, fix and outcome. The next technician with the same fault starts from there.", visual: "search", features: knowledgeFeatures },
    ],
    faq: {
      title: "Questions about Brons",
      items: [
        { q: "Does Brons submit the claim to the manufacturer?", a: "No. Brons writes and checks the repair story. Your warranty administrator reviews it and submits the claim in the manufacturer portal or your dealer management system." },
        { q: "Which manufacturers does it work for?", a: "Complaint, cause and correction are the same for every brand. The detailed requirements differ per manufacturer, so we set them up per brand, starting with the one you choose." },
        { q: "Does it work with our dealer management system?", a: "You can copy or export every story today. Writing the story straight into your dealer management system is on our roadmap and is set up per system." },
        { q: "Is a workshop not too noisy?", a: "Technicians use a headset or hold the phone close. Brons is built for workshop vocabulary: part names, fault codes, measurements and abbreviations. The technician can read the story back and correct it by voice." },
        { q: "Does the technician have to follow a script?", a: "No. They say what they found in their own words and in any order. Brons puts it in the right place and asks for what is missing." },
        { q: "Which languages does Brons understand?", a: "English, Dutch and German." },
        { q: "Does Brons listen all day?", a: "No. Brons records only when the technician starts a note, and stops when the note ends. It gives no productivity scores and no ranking of technicians." },
        { q: "What happens to the audio?", a: "It is used to write the repair story and kept for the period you choose, then deleted. Data of European customers is hosted in the EU." },
      ],
    },
    cta,
  },

  visuals: {
    voice: { label: "Recording", who: "Sven, bay 3", time: "0:17", text: "Swapped the coil from cylinder two to three. The misfire moved with it, so the coil is the cause." },
    check: {
      title: "Warranty check",
      items: [
        { text: "Complaint in the customer's words", ok: true },
        { text: "Fault code recorded", ok: true },
        { text: "Cause proven by a test", ok: true },
        { text: "Mileage recorded", ok: false },
      ],
      ask: "What is the mileage?",
    },
    review: {
      title: "Warranty review",
      orderLabel: "Order",
      rows: [
        { order: "48213", job: "Ignition coil cylinder 2", status: "Complete", ok: true },
        { order: "48207", job: "Wheel bearing front left", status: "Complete", ok: true },
        { order: "48198", job: "Tire pressure sensor rear right", status: "1 question open", ok: false },
      ],
      action: "Approve",
    },
    search: {
      query: "P0302, rough when cold",
      count: "3 earlier repairs in your workshop",
      results: [
        { title: "Ignition coil cylinder 2 replaced", meta: "Coil swap test · order 48213" },
        { title: "Injector cylinder 2 replaced", meta: "Balance test · order 46870" },
        { title: "Spark plugs replaced", meta: "Worn electrodes · order 45512" },
      ],
    },
  },

  about: {
    meta: { title: "About | Brons", description: "Brons puts the repair story where the repair happens: in the technician's own words, in the service bay." },
    title: "Who we are\nand why we're here.",
    lede: "The voice agent for the service bay, built in Amsterdam.",
    image: { src: PHOTOS.workshop, alt: "Modern workshop bay with a car on a lift" },
    statement: {
      title: "Brons makes the repair story as good as the repair.",
      text: "Technicians do the work right and then lose time and money on describing it. Warranty administrators chase details, manufacturers return claims, and what a technician learned on one car is gone by the next. We built Brons to capture the story at the moment it is known: in the bay, by voice.",
    },
    values: [
      { icon: "eye", title: "Nothing invented", text: "Brons writes what the technician said and measured, and nothing else. What is missing gets asked, not filled in. A warranty claim has to be true before it is complete." },
      { icon: "user", title: "The technician first", text: "If it costs the technician time, it will not be used. Brons has to be faster than typing and easier than a form, in a noisy bay, with gloves on." },
      { icon: "chart", title: "Proof over promises", text: "We start with one brand at one location and put our stories beside the ones you submit today. You decide on what you see." },
    ],
    founders: {
      title: "Our founder",
      lede: "Brons was founded by Peter-Paul de Leeuw, who spent seven years building a European speech recognition company.",
      people: [
        { name: "Peter-Paul de Leeuw", role: "Founder and CEO", image: PHOTOS.peterpaul, text: "Peter-Paul co-founded Amberscript, the Amsterdam speech-to-text company, in 2017 and led it as CEO for seven years, growing it into a European business and acquiring two competitors along the way. Turning spoken words into text that professionals rely on has been his job since. At Brons he leads the product and works with dealerships directly." },
      ],
    },
    offices: { title: "Our office", text: "Based in {cities}. We build for dealerships and workshops in Europe and the United States.", cities: ["Amsterdam"] },
    cta: { ...cta, title: "Want to know more?", text: "Tell us which brands you service and how warranty stories are written today." },
  },

  demo: {
    meta: { title: "Book a demo | Brons", description: "Pick a time with the founder and see a spoken repair note become a warranty story. No obligations." },
    title: "Pick a time with the founder.",
    points: [
      { icon: "chat", text: "The technician talks, Brons writes the repair story: complaint, cause and correction." },
      { icon: "shield", text: "Checked against what your manufacturer asks for, before the car leaves the lift." },
      { icon: "user", text: "Your warranty administrator reviews and submits. Brons drafts, your people decide." },
    ],
    trustedTitle: "",
    booking: { title: "Choose a slot", text: "30 minutes with Peter-Paul. Bring one repair and see how Brons turns it into a story that is ready for warranty.", fallback: { label: BOOKING_BRAND ? "Open the calendar in a new tab" : "Send a demo request", href: CALENDLY, external: true }, note: "No obligations." },
  },

  legal: bronsLegal("en", legal),
  signin: forms.signin,
  contact: forms.contact,
};

export default en;

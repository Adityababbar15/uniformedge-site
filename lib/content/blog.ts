// Editorial rule for this file: every UniformEdge-specific claim must trace back to
// uniform_catalogue.pdf or lib/content/company.ts. General industry guidance is written
// as professional judgement, not presented as research. No invented statistics.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; text: string }
  | { type: "cta"; text: string; label: string; href: string };

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  audience: string;
  published: string; // ISO date
  readingMinutes: number;
  heroImage?: string;
  heroAlt?: string;
  body: Block[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-schools-choose-a-uniform-manufacturer",
    title: "How Schools Should Choose a Uniform Manufacturer",
    metaTitle: "How Schools Should Choose a Uniform Manufacturer | UniformEdge",
    metaDescription:
      "How school procurement teams can choose a uniform supplier: what to ask, what to verify, and which failures only show up after delivery.",
    excerpt:
      "Most uniform supplier decisions are made on price per piece and regretted on the reorder. Here's what to evaluate instead.",
    primaryKeyword: "how to choose a school uniform manufacturer",
    secondaryKeywords: [
      "school uniform supplier selection",
      "school uniform vendor evaluation",
      "uniform manufacturer questions",
      "school uniform procurement",
    ],
    searchIntent:
      "Commercial investigation — a decision-maker comparing suppliers before committing.",
    audience: "School management, procurement teams, uniform committees",
    published: "2026-08-08",
    readingMinutes: 7,
    heroImage: "/images/campus/students-corridor-between-periods.webp",
    heroAlt: "Senior students in matching grey and white uniforms walking along a school corridor",
    body: [
      {
        type: "p",
        text: "Choosing a uniform supplier looks like a procurement decision and behaves like a branding one. The garment carries your crest, your colours, and your school's name every day a student wears it — and once a supplier is in place, switching is disruptive enough that most schools stay put for years. That makes the initial evaluation worth more attention than it usually gets.",
      },
      {
        type: "p",
        text: "The failure modes that matter rarely appear in a quotation. They appear in the second year, when a reorder comes back a slightly different shade of navy, or when a size chart built for a different student population produces a hundred badly-fitting shirts.",
      },
      { type: "h2", text: "Start with the failures, not the features" },
      {
        type: "p",
        text: "In our experience working with Delhi schools, two complaints come up more than any others: colour mismatch between production runs, and inconsistent fit across the size range. Both are solvable — but only before production starts, not after delivery. So the useful evaluation question isn't \"what can you make?\" It's \"how do you prevent these two specific problems?\"",
      },
      { type: "h3", text: "Colour consistency" },
      {
        type: "p",
        text: "A school's navy is not a generic navy. If a supplier matches to \"closest available shade\" rather than to your official palette, you will get drift — between garment types in the same order, and between this year's order and next year's. Ask how colour is matched, and against what reference.",
      },
      {
        type: "p",
        text: "A supplier who takes this seriously will ask you for a physical swatch or a Pantone reference from your brand guide, and will verify the match before cutting begins rather than after.",
      },
      { type: "h3", text: "Fit across a real student population" },
      {
        type: "p",
        text: "Standard size charts are built on averages. Your school is not an average. A supplier working from a generic chart alone will fit most students acceptably and a meaningful minority badly — and the minority generates all the complaints.",
      },
      {
        type: "p",
        text: "Ask whether the size chart gets calibrated to your students, and whether an on-site measurement drive is available for a first bulk order.",
      },
      { type: "h2", text: "Ten questions worth asking" },
      {
        type: "p",
        text: "These separate suppliers who have thought about school programs from those who are simply taking bulk garment orders.",
      },
      {
        type: "ol",
        items: [
          "Do you manufacture in-house, outsource, or both — and which applies to our order?",
          "How do you match our crest? Is it digitised into an embroidery file, or approximated?",
          "What colour reference do you work from — our physical swatch, a Pantone code, or your nearest stock shade?",
          "Do we approve a physical sample before bulk cutting begins?",
          "How is the size chart calibrated to our student population?",
          "What quality checks happen before delivery, specifically?",
          "What is the lead time, and how does it change during peak season?",
          "What happens on a defect or a wrong size after delivery?",
          "How do reorders work in year two — do we re-source, or is there a standing program?",
          "Who is our point of contact when something goes wrong mid-term?",
        ],
      },
      {
        type: "callout",
        text: "A supplier who cannot answer question 4 or question 8 clearly is telling you something. Sample approval and defect handling are where cost gets cut quietly.",
      },
      { type: "h2", text: "In-house versus outsourced production" },
      {
        type: "p",
        text: "This is often framed as a straightforward good-versus-bad distinction. It isn't. In-house manufacturing gives a supplier direct control over cutting, stitching, and quality checks. Outsourced capacity gives flexibility when peak-season volume exceeds what any single facility can absorb.",
      },
      {
        type: "p",
        text: "The problem isn't outsourcing. The problem is undisclosed outsourcing with no quality control attached to it. What you want to know is which parts of your order are made where, and whether the same checks apply either way.",
      },
      { type: "h2", text: "Reading a quotation properly" },
      {
        type: "p",
        text: "Per-piece price is the least informative number in a uniform quotation, because it says nothing about what happens across a three-year relationship. Compare on total programme cost instead.",
      },
      {
        type: "table",
        head: ["What to compare", "Why it matters"],
        rows: [
          [
            "Fabric specification per garment",
            "A shirt and a trouser have different demands. A supplier quoting one fabric across the range hasn't thought it through.",
          ],
          [
            "Sampling and approval process",
            "Determines whether errors are caught before or after bulk production.",
          ],
          [
            "Reorder terms",
            "Determines whether year two is a fresh vendor search or a phone call.",
          ],
          [
            "Defect and exchange handling",
            "Determines who absorbs the cost of a bad batch — you or the supplier.",
          ],
          [
            "Peak-season capacity",
            "Determines whether uniforms arrive before term starts or during it.",
          ],
        ],
      },
      { type: "h2", text: "Fabric: match the cloth to the garment" },
      {
        type: "p",
        text: "A supplier who understands school wear will specify fabric per garment rather than applying one blend across the range. As a rough guide:",
      },
      {
        type: "ul",
        items: [
          "Pure cotton — breathable and comfortable against skin, well suited to warm-climate daily wear and summer shirts.",
          "Poly-cotton blend — wrinkle-resistant and faster drying, holds shape and colour through frequent washing.",
          "Terry cotton — heavier weight, better structure for trousers and skirts, and less see-through in lighter colours.",
        ],
      },
      {
        type: "p",
        text: "If a quotation lists a single fabric for shirts, trousers, and skirts alike, that's worth questioning.",
      },
      { type: "h2", text: "A note on certifications" },
      {
        type: "p",
        text: "Certifications are worth asking about, but treat their absence as a question rather than a disqualification — many capable manufacturers serving Indian schools operate without third-party textile certification. What matters more for most schools is whether specific, checkable quality processes exist: colourfastness testing, shrink-control testing before bulk cutting, and reinforced stitching at stress points such as collars, cuffs, knees, and seat.",
      },
      {
        type: "p",
        text: "If your procurement process formally requires certification, raise it early rather than late — it will narrow the supplier list considerably.",
      },
      { type: "h2", text: "Before you sign" },
      {
        type: "ul",
        items: [
          "You have seen and approved a physical sample, not a photograph.",
          "The colour has been verified against your official reference.",
          "The size chart reflects your students, not a generic table.",
          "Lead times are written down, including peak season.",
          "You know exactly who to call when something goes wrong.",
        ],
      },
      {
        type: "cta",
        text: "If you're evaluating suppliers this term, we're happy to walk your procurement team through how we handle each of the points above — colour matching, sampling, sizing, and quality checks — before you commit to anything.",
        label: "Discuss your school's requirements",
        href: "/contact",
      },
    ],
  },
  {
    slug: "what-makes-a-high-quality-school-uniform",
    title: "What Makes a High-Quality School Uniform?",
    metaTitle: "What Makes a High-Quality School Uniform? | UniformEdge",
    metaDescription:
      "Fabric weight, stitching at stress points, colourfastness and shrink control — what decides whether a school uniform survives the year.",
    excerpt:
      "A uniform gets washed weekly and worn hard. Here's where quality is actually won or lost — and how to inspect for it.",
    primaryKeyword: "high quality school uniform",
    secondaryKeywords: [
      "school uniform fabric quality",
      "durable school uniforms",
      "school uniform stitching",
      "school uniform fabric types",
    ],
    searchIntent:
      "Informational with commercial follow-through — understanding quality markers before specifying or buying.",
    audience: "School management, uniform committees, procurement teams",
    published: "2026-08-08",
    readingMinutes: 6,
    heroImage: "/images/product/navy-pullover-cardigan-knitwear.webp",
    heroAlt: "Navy V-neck pullover and button-front cardigan showing knitwear construction",
    body: [
      {
        type: "p",
        text: "A school uniform lives a harder life than most garments. It is worn four to six days a week, washed weekly or more often, sat on concrete, caught on desks, and expected to still look presentable at the end of an academic year. Most of what separates a uniform that survives that from one that doesn't is decided before the garment is cut.",
      },
      { type: "h2", text: "Fabric: the decision everything else rests on" },
      {
        type: "p",
        text: "There is no single best uniform fabric — there is a correct fabric for each garment, and the trade-off is usually between comfort and structure.",
      },
      {
        type: "table",
        head: ["Fabric", "Strengths", "Best used for"],
        rows: [
          [
            "Pure cotton",
            "Breathable, soft against skin, comfortable in heat",
            "Summer shirts, warm-climate daily wear",
          ],
          [
            "Poly-cotton blend",
            "Wrinkle-resistant, dries faster, holds shape and colour through frequent washing",
            "Everyday shirts, shorts, garments washed very often",
          ],
          [
            "Terry cotton",
            "Heavier weight, better structure, less see-through in light colours",
            "Trousers, skirts, pinafores",
          ],
        ],
      },
      {
        type: "callout",
        text: "The see-through problem is the one schools most often discover too late. Light-coloured trousers and skirts in a thin fabric become a complaint from parents within weeks. Weight matters more than thread count here.",
      },
      { type: "h2", text: "Stitching: inspect the stress points" },
      {
        type: "p",
        text: "Garments fail where force concentrates. When you have a sample in hand, ignore the visible front panels and go straight to:",
      },
      {
        type: "ul",
        items: [
          "Collar — should hold its shape rather than curling after washing. Check the interlining.",
          "Cuffs — high-wear, high-friction, and the first place fraying shows.",
          "Knees — the single most common failure point on junior trousers and shorts.",
          "Seat — takes the most stress in daily wear and the least attention in cheap manufacturing.",
          "Button attachment — should be reinforced, not tacked on with minimum thread.",
          "Armholes and side seams — pull gently; the seam should not gape or show light through the stitch line.",
        ],
      },
      {
        type: "p",
        text: "Reinforced stitching at these points costs the manufacturer very little and saves the school a great deal. It is also one of the easiest things to quietly skip, which is exactly why it's worth checking on a physical sample.",
      },
      { type: "h2", text: "Colourfastness: the second-year problem" },
      {
        type: "p",
        text: "Colour failure rarely shows up in the first month. It shows up when a class photograph makes it obvious that some students' shirts have faded further than others, or when this year's reorder doesn't match last year's garments hanging next to it.",
      },
      {
        type: "p",
        text: "Two separate things are at play. The first is colourfastness — whether the dye holds through repeated washing. The second is batch-to-batch consistency — whether your navy is the same navy every production run. A supplier working to a fixed reference (your physical swatch or a Pantone code) rather than to \"nearest available shade\" is solving the second problem at source.",
      },
      { type: "h2", text: "Shrinkage: test before bulk, not after" },
      {
        type: "p",
        text: "Almost all natural-fibre fabric shrinks somewhat on first washes. That isn't a defect in itself — it becomes one when it hasn't been accounted for in the cutting pattern. A shirt cut to fit exactly at delivery is a shirt that no longer fits after three washes.",
      },
      {
        type: "p",
        text: "Shrink-control testing before bulk cutting begins is the professional standard here. Ask whether it happens, and whether sizing accounts for the result.",
      },
      { type: "h2", text: "Crest and embroidery" },
      {
        type: "p",
        text: "The crest is the part of the uniform that is unmistakably yours, and it is also where approximation is most visible. A properly digitised crest — converted into an embroidery-ready file from your actual artwork — reproduces consistently across garment types and across production runs. An approximated crest drifts.",
      },
      {
        type: "p",
        text: "On a sample, check that the embroidery lies flat without puckering the fabric around it, that fine detail in the crest is legible rather than filled in, and that the reverse side is neatly finished so it doesn't irritate skin through a thin shirt.",
      },
      { type: "h2", text: "A practical sample inspection checklist" },
      {
        type: "ol",
        items: [
          "Hold light-coloured trousers and skirts up to a window — check opacity.",
          "Pull gently at side seams and armholes — look for gaping or visible light.",
          "Inspect collar interlining and cuff finishing.",
          "Check knee and seat construction on junior garments.",
          "Confirm buttons are reinforced.",
          "Examine crest embroidery flatness, detail legibility, and reverse finishing.",
          "Ask for the colour reference used, in writing.",
          "Ask whether shrink-control testing precedes bulk cutting.",
        ],
      },
      {
        type: "p",
        text: "Every one of these is checkable in about ten minutes with a physical sample in hand — which is the strongest argument for insisting on sample approval before any bulk order is cut.",
      },
      {
        type: "cta",
        text: "We send physical samples for sign-off before bulk cutting begins, precisely so your team can run the checks above. Colourfastness and shrink-control testing happen before production, and colour is verified against your official swatch.",
        label: "Request a sample for your school",
        href: "/contact",
      },
    ],
  },
  {
    slug: "school-uniform-procurement-process",
    title: "How to Plan a School Uniform Procurement Process",
    metaTitle: "How to Plan a School Uniform Procurement Process | UniformEdge",
    metaDescription:
      "A term-by-term plan for school uniform buying: when to start, how to order sampling and measurement, and how to avoid the peak-season rush.",
    excerpt:
      "Most uniform delivery problems are calendar problems. Working backwards from term start is what prevents them.",
    primaryKeyword: "school uniform procurement process",
    secondaryKeywords: [
      "school uniform planning",
      "bulk school uniform order",
      "school uniform timeline",
      "uniform procurement checklist",
    ],
    searchIntent:
      "Informational, process-oriented — an administrator planning or fixing a procurement cycle.",
    audience: "School administrators, operations teams, procurement departments",
    published: "2026-08-08",
    readingMinutes: 6,
    heroImage: "/images/hero/school-assembly-uniform-cohesion-morning.webp",
    heroAlt: "School assembly with students lined up in consistent uniforms",
    body: [
      {
        type: "p",
        text: "Uniform problems are usually blamed on the supplier. In practice a large share of them are timing problems: the order was placed too late for sampling to happen properly, so sampling was skipped, so errors surfaced at delivery instead of before production.",
      },
      {
        type: "p",
        text: "The fix is unglamorous. Work backwards from the first day of term and give each stage the time it actually needs.",
      },
      { type: "h2", text: "Work backwards, not forwards" },
      {
        type: "p",
        text: "A first-time custom uniform program has more stages than most schools expect, and several of them cannot be compressed. Sampling requires physical garments to travel and be reviewed. A measurement drive requires access to students, which means it has to happen while school is in session.",
      },
      {
        type: "p",
        text: "The sequence below is the order these stages have to happen in. The time each takes will vary by supplier and order size — agree the actual dates in writing rather than assuming them.",
      },
      {
        type: "ol",
        items: [
          "Consultation — the supplier learns your identity, size spread, and current pain points.",
          "Design and colour match — crest digitisation and fabric matching against your official palette.",
          "Sampling — physical samples produced and sent for your approval.",
          "Sample review and sign-off — your committee inspects and approves, or requests changes.",
          "Measurement drive — on-site or self-service sizing across the student body.",
          "Bulk production — manufacturing against the approved sample.",
          "Delivery — ahead of term start, not during it.",
        ],
      },
      {
        type: "callout",
        text: "Stage 4 is the one schools most often underestimate. If your uniform committee meets monthly, sample sign-off can add weeks that nobody budgeted for. Schedule the review meeting when you commission the sample, not when it arrives.",
      },
      { type: "h2", text: "Peak season is real, and it is predictable" },
      {
        type: "p",
        text: "Every school in your city needs uniforms at roughly the same point in the calendar. Manufacturing capacity does not expand to meet that, which means the schools that placed orders early get produced first and the schools that placed late get produced late.",
      },
      {
        type: "p",
        text: "This is worth planning around rather than negotiating around. Ask a prospective supplier directly how lead times change during peak season, and whether standing-programme schools get production priority. The answer tells you both how honest they are and how they will treat you in year two.",
      },
      { type: "h2", text: "Decide who decides" },
      {
        type: "p",
        text: "Uniform decisions attract input from a wide group — management, parents, teachers, sometimes students. That input is valuable, but it needs to be gathered before sampling rather than during it. Changes requested after a sample is approved are expensive and slow; changes requested after bulk production has begun are usually not possible at all.",
      },
      {
        type: "p",
        text: "Agree in advance who has final sign-off authority and what specifically they are signing off on: colour, fit, fabric, crest placement.",
      },
      { type: "h2", text: "Sizing: plan for the spread, not the average" },
      {
        type: "p",
        text: "A standard size chart running from roughly XS through XXL, plus an adult range for senior students, covers most of a school population. The students it doesn't cover generate a disproportionate share of complaints.",
      },
      {
        type: "p",
        text: "For a first bulk order, an on-site measurement drive is worth the disruption — it produces a size distribution based on your actual students rather than an assumed one, and that distribution then informs every subsequent reorder.",
      },
      {
        type: "table",
        head: ["Decision", "Best made at", "Cost of deciding late"],
        rows: [
          ["Colour and crest", "Before sampling", "Full re-sample and delay"],
          ["Fabric per garment", "Before sampling", "Full re-sample and delay"],
          ["Fit and cut", "At sample review", "Re-cut; possible bulk delay"],
          ["Size distribution", "At measurement drive", "Wrong-size stock, exchanges"],
          ["Quantity per size", "After measurement drive", "Over- or under-ordering"],
        ],
      },
      { type: "h2", text: "Multi-branch and group procurement" },
      {
        type: "p",
        text: "School groups have an additional problem: keeping the uniform consistent across branches while billing and delivery stay manageable. Consistency here is a production question — garments made in a single batch per colourway will match each other more reliably than the same garment produced at different times across different branches' orders.",
      },
      {
        type: "p",
        text: "If your group procures through government tender processes, confirm supplier eligibility early. It constrains the supplier list, and finding that out late costs a cycle.",
      },
      { type: "h2", text: "Year two onwards" },
      {
        type: "p",
        text: "The first cycle is the expensive one. Once a crest is digitised, a colour reference is fixed, and a size distribution is known, reorders should be substantially simpler — provided you stay with a supplier who retains all three.",
      },
      {
        type: "p",
        text: "This is the strongest practical argument for treating supplier selection as a multi-year decision rather than an annual one: the setup work only pays back if you don't repeat it every year.",
      },
      {
        type: "cta",
        text: "Tell us your term start date, student strength, and branch count, and we'll map a realistic timeline back from delivery — including where sampling and the measurement drive need to sit.",
        label: "Plan your procurement timeline",
        href: "/contact",
      },
    ],
  },
  // ── Added Dec 2026 (draft, not yet published) ──────────────────────────────
  // One post per segment beyond the school procurement cluster above. Every
  // UniformEdge-specific claim restates lib/content/sectors.ts, faqs.ts,
  // custom-tshirts.ts, parents.ts or company.ts. No prices, MOQs, GSM figures or
  // certifications are stated, because none are confirmed for these segments.
  {
    slug: "choosing-fabric-for-hospital-scrubs",
    title: "How to Choose Fabric for Hospital Scrubs and Lab Coats",
    metaTitle: "How to Choose Fabric for Hospital Scrubs and Lab Coats | UniformEdge",
    metaDescription:
      "A buyer's guide to scrub and lab coat fabric for hospitals and clinics: hot washing, colour-coding by role, shift-length comfort and specialist finishes.",
    excerpt:
      "Healthcare uniforms are laundered harder than almost anything else staff wear. The fabric decision is most of the job.",
    primaryKeyword: "hospital scrubs fabric",
    secondaryKeywords: [
      "best fabric for scrubs",
      "lab coat fabric",
      "hospital uniform supplier Delhi",
      "colour coded hospital uniforms",
    ],
    searchIntent:
      "Informational with commercial follow-through — a facility buyer specifying scrubs before going to quote.",
    audience: "Hospital and clinic administrators, nursing heads, purchase teams",
    published: "2026-12-11",
    readingMinutes: 5,
    heroImage: "/images/sectors/healthcare-team-scrubs-coats-corridor.webp",
    heroAlt:
      "Healthcare team in navy scrubs and a white lab coat talking in a bright hospital corridor",
    body: [
      {
        type: "p",
        text: "A scrub set in a busy department is washed hot, washed often, and worn through shifts that can run twelve hours. Fabric choices that are a matter of preference for an office shirt decide here whether a garment holds its colour and shape for a year or starts looking tired within months.",
      },
      {
        type: "p",
        text: "This guide covers the questions worth settling before you ask any supplier for a quote.",
      },
      { type: "h2", text: "Start with the laundry, not the look" },
      {
        type: "p",
        text: "The failure mode in healthcare wear is rarely style. It is colour loss and seam wear from repeated high-temperature washing. So the first question for any fabric is how it behaves after many hot washes, not how it looks on day one.",
      },
      {
        type: "p",
        text: "For scrubs and tunics we generally recommend poly-cotton blends, because they hold shape and colour through repeated hot washing better than pure cotton. Pure cotton is comfortable, but it does not hold up as well under an aggressive laundry cycle.",
      },
      {
        type: "callout",
        text: "Ask any supplier whether colourfastness and shrink-control testing happen before bulk cutting. In healthcare this matters more than in any other sector we serve, because the laundry cycle is the harshest.",
      },
      { type: "h2", text: "Colour-coding only works if the colour holds" },
      {
        type: "p",
        text: "Many hospitals and diagnostic centres distinguish departments or grades by colour, so that patients and staff can tell who does what at a glance. That system breaks quietly when a reorder arrives a shade off: two colours that were meant to mean different things start to look alike on a ward.",
      },
      {
        type: "p",
        text: "The fix is to fix each colourway in a written specification and match every reorder to the original reference, rather than to the nearest shade a supplier has in stock. If you already use a colour-coding scheme, bring it to the first conversation so it is built into the specification from the start.",
      },
      { type: "h2", text: "Weight and cut for a full shift" },
      {
        type: "p",
        text: "A garment that looks right on a hanger can be uncomfortable by hour ten. Fabric weight and cut should be chosen for movement across a full shift: bending, lifting, reaching and walking long corridors.",
      },
      {
        type: "ul",
        items: [
          "Scrub sets — top and trouser, chosen for movement and frequent washing.",
          "Lab coats — full or half length, depending on the role.",
          "Nurse tunics and dresses — cut for a full shift's movement, with contrast trims by grade if you use them.",
          "Warm-up jackets — a layer for cold wards and night shifts, so staff are not wearing personal jumpers over uniform.",
          "Support and housekeeping wear — distinct colourways for non-clinical staff.",
        ],
      },
      { type: "h2", text: "Specialist finishes: specify, do not assume" },
      {
        type: "p",
        text: "Fluid-resistant and antimicrobial finishes are sometimes listed as standard by suppliers. Treat them as a requirement you specify, not a feature you assume. If your infection-control team has a stated requirement, write it into the brief and ask the supplier how they will meet it.",
      },
      {
        type: "p",
        text: "For transparency: UniformEdge does not hold third-party textile certifications. Where a finish is needed, we specify it to your requirement rather than make a blanket claim.",
      },
      { type: "h2", text: "Names and roles on the garment" },
      {
        type: "p",
        text: "Embroidering a name, designation and department onto a lab coat or tunic means identification does not depend on a clip-on badge that gets lost or turned around. If you want this, decide the format once (what text, which side, what thread colour) so every garment matches.",
      },
      { type: "h2", text: "A short checklist for your brief" },
      {
        type: "ol",
        items: [
          "List departments and grades, and any colour-coding you already use.",
          "Give headcount per role, and plan for staff to be measured rather than sized from an assumed chart.",
          "State the laundry conditions garments will go through.",
          "Name any required finish, such as fluid resistance, and where the requirement comes from.",
          "Decide on name and role embroidery, and its format.",
          "Agree how replacement stock for new staff and worn garments will be reordered against the approved specification.",
        ],
      },
      {
        type: "cta",
        text: "Tell us your departments, headcount and any colour-coding you already use, and we'll build a programme around it.",
        label: "See healthcare uniforms",
        href: "/sectors/healthcare-uniforms",
      },
    ],
  },
  {
    slug: "corporate-uniform-brief",
    title: "What to Put in a Corporate Uniform Brief",
    metaTitle: "What to Put in a Corporate Uniform Brief | UniformEdge",
    metaDescription:
      "A practical template for briefing a corporate uniform supplier: brand reference, roles, headcount, sizing, branches and how new joiners are kept in uniform.",
    excerpt:
      "A vague brief gets a catalogue quote. A clear one gets a uniform that still matches your brand in month eighteen.",
    primaryKeyword: "corporate uniform brief",
    secondaryKeywords: [
      "corporate uniform supplier Delhi",
      "office uniform requirements",
      "staff uniform specification",
      "branded corporate uniforms",
    ],
    searchIntent:
      "Commercial investigation — an HR, admin or brand team preparing to request quotes.",
    audience: "HR, admin and facilities teams, brand managers",
    published: "2026-12-11",
    readingMinutes: 5,
    heroImage: "/images/sectors/corporate-team-navy-blazers-office.webp",
    heroAlt:
      "Five corporate colleagues in navy blazers and light shirts standing together in an office reception",
    body: [
      {
        type: "p",
        text: "Most corporate uniform problems are briefing problems. A supplier given \"navy blazers and white shirts for 80 staff\" will quote a catalogue item, and the result will look like a catalogue item. The uniform then drifts as new joiners arrive and reorders come back a slightly different shade.",
      },
      {
        type: "p",
        text: "A good brief takes an hour to write and saves months of correction. These are the sections it should cover.",
      },
      { type: "h2", text: "1. Your brand reference" },
      {
        type: "p",
        text: "Give the supplier your brand colours as a Pantone code or a physical swatch, and your logo as a single approved artwork file. A uniform is signage that walks around. If it is matched to a nearest-available shade rather than your actual palette, it will sit beside your office interiors and printed material looking slightly wrong.",
      },
      { type: "h2", text: "2. Roles, not just headcount" },
      {
        type: "p",
        text: "Front-office, back-office and field teams often need different garments that still read as one company. List each role and what it does in a day, so the supplier can propose a mix that is visibly distinct and visibly related.",
      },
      {
        type: "table",
        head: ["Role type", "Typical garments to consider"],
        rows: [
          ["Front office and customer-facing", "Formal shirts and blouses, blazers or waistcoats, trousers or skirts, ties or scarves"],
          ["Back office", "Formal or smart-casual shirts, polo shirts"],
          ["Field and site teams", "Polo shirts, softshells and windcheaters"],
          ["Events and campaigns", "Custom-branded T-shirts and hoodies"],
        ],
      },
      { type: "h2", text: "3. Sizing an adult workforce" },
      {
        type: "p",
        text: "Adult sizes vary far more than any assumed distribution suggests. A staff measurement exercise before the first order produces a size breakdown based on your actual people, and it reduces the number of exchanges after delivery.",
      },
      { type: "h2", text: "4. Branches and locations" },
      {
        type: "p",
        text: "If staff work across several branches, say so up front. Producing each colourway in a single batch wherever possible is the most reliable way to make one location's uniform match another's, rather than arriving a half-shade apart.",
      },
      { type: "h2", text: "5. New joiners and top-ups" },
      {
        type: "p",
        text: "Ask how a new hire gets into uniform. The answer you want is a small top-up order produced against the approved specification, without re-quoting or re-sampling. Without that arrangement, onboarding ends up waiting on uniform lead times.",
      },
      { type: "h2", text: "6. Everything else that carries the brand" },
      {
        type: "p",
        text: "ID cards, lanyards and business cards are worn and handed out alongside the uniform. If they are ordered from a different supplier to a different reference, colours and logos drift apart. Listing them in the same brief lets one brand reference govern both.",
      },
      {
        type: "callout",
        text: "A one-page brief that covers brand reference, roles, headcount, locations and top-up arrangements will get you a more accurate quote than a long list of garments.",
      },
      { type: "h2", text: "A brief template" },
      {
        type: "ol",
        items: [
          "Brand colours (Pantone or swatch) and logo artwork file.",
          "Roles, with headcount and a line on what each does in a day.",
          "Locations and branches to be supplied.",
          "Whether a staff measurement exercise is possible.",
          "Logo method preference, if any: embroidered or printed.",
          "How new joiners and replacements should be handled.",
          "Any stationery, ID cards or lanyards to match.",
          "The date you need staff in uniform.",
        ],
      },
      {
        type: "cta",
        text: "Send us your brand colours, headcount and the roles you need covered, and we'll come back with a garment mix and quote.",
        label: "See corporate uniforms",
        href: "/sectors/corporate-uniforms",
      },
    ],
  },
  {
    slug: "kitchen-and-front-of-house-uniforms",
    title: "Kitchen vs Front-of-House: Specifying Restaurant and Hotel Uniforms",
    metaTitle: "Kitchen vs Front-of-House Uniforms: A Buyer's Guide | UniformEdge",
    metaDescription:
      "Why chef wear and service uniforms need different specifications, and how restaurants, hotels and cafés can keep both looking like one establishment.",
    excerpt:
      "The kitchen needs garments that survive heat and stains. The floor needs garments that still look composed at closing. One fabric rarely does both.",
    primaryKeyword: "restaurant uniforms",
    secondaryKeywords: [
      "chef coat fabric",
      "hotel staff uniforms",
      "front of house uniforms",
      "hospitality uniform supplier Delhi",
    ],
    searchIntent:
      "Informational with commercial follow-through — an operator or F&B manager planning a uniform range.",
    audience: "Restaurant owners, hotel and F&B managers, catering operators",
    published: "2026-12-11",
    readingMinutes: 5,
    heroImage: "/images/sectors/hospitality-kitchen-pass.webp",
    heroAlt:
      "Chefs in white coats handing a plated dish to a server in waistcoat and apron at the kitchen pass",
    body: [
      {
        type: "p",
        text: "A hospitality uniform programme is really two programmes. The kitchen works in heat, oil and steam, and its garments are laundered aggressively every day. The floor team is the first thing a guest reads about a property, and its garments have to look composed at the end of a long service.",
      },
      {
        type: "p",
        text: "Trying to solve both with one fabric usually produces a compromise that suits neither. It works better to specify them separately and tie them together visually.",
      },
      { type: "h2", text: "The kitchen: durability and stain tolerance" },
      {
        type: "ul",
        items: [
          "Fabric — heavier poly-cotton, where durability and stain tolerance lead.",
          "Colour — darker colourways and tighter weaves stay presentable considerably longer under hot, frequent washing.",
          "Cut — chef trousers cut loose for kitchen heat; chef coats single or double breasted, long or short sleeve.",
          "Comfort — fabric weight matters more than it appears on a rail, because the garment is worn in heat for a full shift.",
        ],
      },
      { type: "h2", text: "The floor: drape and finish" },
      {
        type: "ul",
        items: [
          "Fabric — lighter blends, where appearance and drape lead.",
          "Garments — service shirts and blouses that hold their press through a shift, plus waistcoats or service jackets for formal dining and the hotel front desk.",
          "Colour — taken from your interiors and brand references, so the team looks like part of the room they are standing in.",
        ],
      },
      { type: "h2", text: "Tying the two together" },
      {
        type: "p",
        text: "Kitchen and floor can be specified differently and still read as one establishment. Aprons in brand colours with embroidery, matching neckwear, and a shared accent colour across both ranges are simple ways to do it.",
      },
      {
        type: "table",
        head: ["Decision", "Kitchen", "Front of house"],
        rows: [
          ["What leads", "Durability, stain tolerance, comfort in heat", "Appearance, drape, holding a press"],
          ["Fabric direction", "Heavier poly-cotton", "Lighter blends"],
          ["Colour direction", "Darker colourways hide wear longer", "Matched to interiors and brand"],
          ["Typical garments", "Chef coats, chef trousers, aprons, headwear", "Shirts and blouses, waistcoats, service jackets, aprons"],
        ],
      },
      { type: "h2", text: "Food-handling areas" },
      {
        type: "p",
        text: "If garments are used in food-handling areas, your operating requirements may set rules on headwear, fastenings or colour. Tell the supplier what they are so the garments are specified to them, rather than assuming a general range meets them.",
      },
      { type: "h2", text: "Plan for turnover" },
      {
        type: "p",
        text: "Hospitality has high staff turnover, and a damaged chef jacket can leave a section short. A standing arrangement for small and single-garment reorders against the approved specification keeps new staff in uniform without a fresh sourcing exercise each time.",
      },
      {
        type: "callout",
        text: "When you brief a supplier, give kitchen and floor headcount separately, and include a photo or swatch of your interiors. It is the quickest way to a range that fits the property.",
      },
      {
        type: "cta",
        text: "Tell us your covers, kitchen and floor headcount, and the look you want, and we'll propose a range for both sides.",
        label: "See F&B and hospitality uniforms",
        href: "/sectors/hospitality-uniforms",
      },
    ],
  },
  {
    slug: "where-industrial-workwear-fails",
    title: "Where Industrial Workwear Fails, and How to Specify Around It",
    metaTitle: "Where Industrial Workwear Fails: A Buyer's Guide | UniformEdge",
    metaDescription:
      "Knees, seat, elbows and pocket mouths: a buyer's guide to specifying coveralls, work shirts and high-visibility wear that last on factory and warehouse floors.",
    excerpt:
      "A work garment that looks right on day one and fails at the knee in month three costs more than the one specified properly.",
    primaryKeyword: "industrial workwear buying guide",
    secondaryKeywords: [
      "coverall fabric",
      "factory uniform supplier Delhi",
      "warehouse workwear",
      "high visibility workwear",
    ],
    searchIntent:
      "Informational with commercial follow-through — a plant, warehouse or facilities buyer specifying workwear.",
    audience: "Plant managers, warehouse and logistics operations, facilities and purchase teams",
    published: "2026-12-11",
    readingMinutes: 5,
    heroImage: "/images/sectors/industrial-workers-coveralls-factory.webp",
    heroAlt:
      "Industrial workers in navy coveralls with reflective bands and white hard hats at a factory control panel",
    body: [
      {
        type: "p",
        text: "Industrial workwear is judged on two things: how long it lasts and how well it serves the job. Most workwear does not fail all at once. It fails at a few predictable points, and a specification that addresses those points is what separates a garment that lasts a year from one that lasts a quarter.",
      },
      { type: "h2", text: "The stress points" },
      {
        type: "p",
        text: "When you inspect a sample, skip the panels and go straight to where the load concentrates:",
      },
      {
        type: "ul",
        items: [
          "Knees — kneeling and crouching wear through here first.",
          "Seat — constant stress from sitting, squatting and climbing.",
          "Elbows — abrasion from leaning on benches and machinery.",
          "Pocket mouths — tools and hands pull at the corners.",
          "Seams — check that they do not gape when pulled.",
        ],
      },
      {
        type: "p",
        text: "Double stitching and bar-tacks at these points cost little to add and are easy to skip, which is why they are worth checking on a physical sample.",
      },
      { type: "h2", text: "Fabric weight to the task" },
      {
        type: "p",
        text: "A warehouse picker and a workshop fitter need different cloth. Applying one fabric weight across a whole site over-serves one group and under-serves the other. Heavier cotton and poly-cotton drills suit roles where durability and abrasion resistance lead.",
      },
      {
        type: "table",
        head: ["Garment", "Where it fits"],
        rows: [
          ["Coveralls and boiler suits", "Full-body protection for dirty or mechanical work"],
          ["Work shirts and trousers", "Heavier everyday wear with utility pockets"],
          ["Dungarees and bib overalls", "Workshop and maintenance teams"],
          ["High-visibility vests and jackets", "Yards, loading areas, roadside and site work"],
          ["Jackets and cold-store wear", "Outdoor and refrigerated environments"],
        ],
      },
      { type: "h2", text: "High visibility and protective finishes" },
      {
        type: "p",
        text: "High-visibility and protective requirements are set by your site, your client or the regulation you work under. State the configuration and the standard in your brief, and ask the supplier how they will meet it.",
      },
      {
        type: "p",
        text: "For transparency: UniformEdge does not hold third-party certifications. We build high-visibility configurations to the requirement your site or client specifies, and source flame-resistant or chemical-resistant finishes against a stated requirement rather than offering them as a blanket claim.",
      },
      { type: "h2", text: "Logos that survive the wash" },
      {
        type: "p",
        text: "Workwear goes through heavy laundering. A logo applied by a method that suits office wear can lift or crack within a season. Ask how the branding is applied and whether it is suited to industrial laundering.",
      },
      { type: "h2", text: "Sizing and replacement" },
      {
        type: "p",
        text: "Contractor and shift teams change, so size distributions should come from a real measurement exercise, with stock cover for turnover. Agree a standing reorder against the approved specification so worn or damaged kit can be replaced quickly.",
      },
      {
        type: "callout",
        text: "One specification across every site and shift means permanent staff and contractors read as one organisation, and replacements match what is already in use.",
      },
      {
        type: "cta",
        text: "Tell us the roles, headcount, and any safety specification you work to, and we'll quote against it.",
        label: "See industrial workwear",
        href: "/sectors/industrial-uniforms",
      },
    ],
  },
  {
    slug: "choosing-a-custom-t-shirt-printing-method",
    title: "Screen Print, DTF, Embroidery or Vinyl: Choosing a Method for Custom T-shirts",
    metaTitle: "Choosing a Custom T-shirt Printing Method | UniformEdge",
    metaDescription:
      "Screen printing, DTF digital print, embroidery or heat transfer vinyl: which method suits your logo, artwork, names and numbers on custom T-shirts.",
    excerpt:
      "The right method depends on your artwork and whether every T-shirt is the same. Here is how to choose.",
    primaryKeyword: "custom t-shirt printing method",
    secondaryKeywords: [
      "screen printing vs DTF",
      "embroidered t-shirts",
      "t-shirts with names and numbers",
      "custom t-shirts Delhi",
    ],
    searchIntent:
      "Informational — a company, club or event organiser deciding how their T-shirts should be made.",
    audience: "Companies, event organisers, clubs, college fests and groups",
    published: "2026-12-11",
    readingMinutes: 4,
    heroImage: "/images/beyond-school/team-navy-tees-outdoors.webp",
    heroAlt:
      "Six young colleagues in navy t-shirts and cream hoodies laughing together outdoors",
    body: [
      {
        type: "p",
        text: "Custom T-shirts for a team, an event or a group can be made in several ways, and the right one depends on two things: what your artwork looks like, and whether every T-shirt carries the same design or each one is different.",
      },
      { type: "h2", text: "The four methods" },
      {
        type: "table",
        head: ["Method", "Best for"],
        rows: [
          ["Screen printing", "One design repeated across many T-shirts"],
          ["DTF / digital print", "Full-colour and detailed artwork"],
          ["Embroidery", "A stitched logo, for a more formal finish"],
          ["Heat transfer / vinyl", "Individual names and numbers"],
        ],
      },
      { type: "h3", text: "Screen printing" },
      {
        type: "p",
        text: "Screen printing suits a single design repeated across a batch, such as a company logo on staff T-shirts or one event design for every participant. It works best with artwork in a limited number of solid colours.",
      },
      { type: "h3", text: "DTF / digital print" },
      {
        type: "p",
        text: "If your artwork is full-colour, has gradients, or carries fine detail, DTF or digital print reproduces it more faithfully than a method built around solid colours.",
      },
      { type: "h3", text: "Embroidery" },
      {
        type: "p",
        text: "A stitched logo gives a more formal finish. It suits company T-shirts and polos worn at work or client-facing events, where the T-shirt is closer to a uniform than a souvenir.",
      },
      { type: "h3", text: "Heat transfer / vinyl" },
      {
        type: "p",
        text: "When each T-shirt needs a different name or number, as for sports teams, marathon participants or staff names, heat transfer or vinyl handles the individual personalisation.",
      },
      { type: "h2", text: "Combining methods" },
      {
        type: "p",
        text: "Methods can be combined on one order. A common example is a team T-shirt with a shared design on the front and a different name and number on each back.",
      },
      { type: "h2", text: "What to send when you ask for a quote" },
      {
        type: "ol",
        items: [
          "Your logo, design or text, as the best-quality file you have.",
          "The T-shirt colour, matched to your brand, team or theme.",
          "Sizes and quantity for each size.",
          "Any names or numbers, as a list.",
          "The date you need them.",
        ],
      },
      {
        type: "callout",
        text: "Not sure which method suits your design? Send the artwork and quantity and we'll recommend the method when we quote.",
      },
      { type: "h2", text: "Timing and delivery" },
      {
        type: "p",
        text: "Customised orders take 1 day to 1 week, and delivery is ₹75–200 depending on location. The exact timeline for your order is confirmed at quote, against the artwork and quantity.",
      },
      {
        type: "cta",
        text: "Send us your logo or design, the T-shirt colour, sizes and quantity, and we'll come back with the method, price and timeline.",
        label: "See custom T-shirts",
        href: "/custom-t-shirts",
      },
    ],
  },
  {
    slug: "matching-business-stationery-to-your-uniforms",
    title: "Why Your Business Stationery Should Match Your Uniforms",
    metaTitle: "Matching Business Stationery to Your Uniforms | UniformEdge",
    metaDescription:
      "Business cards, letterheads, ID cards and lanyards printed to the same brand reference as your uniforms: what to specify and what to check.",
    excerpt:
      "Uniforms put your brand on your people. Cards, letterheads and ID cards put it on the desk. They only read as one company when they share a reference.",
    primaryKeyword: "business stationery printing Delhi",
    secondaryKeywords: [
      "branded office stationery",
      "corporate ID cards and lanyards",
      "letterhead and business card printing",
      "brand consistency stationery",
    ],
    searchIntent:
      "Commercial investigation — an admin or brand team consolidating stationery suppliers.",
    audience: "Office admin teams, brand managers, small business owners",
    published: "2026-12-11",
    readingMinutes: 4,
    heroImage: "/images/beyond-school/business-card-hands-stationery.webp",
    heroAlt:
      "Hands holding a blank business card above notepaper and a navy notebook on a desk",
    body: [
      {
        type: "p",
        text: "Most organisations buy uniforms from one supplier, business cards from another, and ID cards and lanyards from a third. Each works from its own idea of the brand colour. The result is a navy on the uniform, a slightly different navy on the lanyard, and a third on the business card.",
      },
      {
        type: "p",
        text: "None of these differences is large on its own. Together they make a company look less organised than it is.",
      },
      { type: "h2", text: "One brand reference, set once" },
      {
        type: "p",
        text: "The fix is to set your colours, logo and finish once, and reuse that reference across everything that carries the brand. When stationery is ordered alongside uniforms, the same reference governs both.",
      },
      { type: "h2", text: "What to specify" },
      {
        type: "table",
        head: ["Item", "What to confirm"],
        rows: [
          ["Business cards", "Stock and finish: cards on 350 gsm, matte or gloss"],
          ["Letterheads and envelopes", "Paper: A4 letterheads on 100 gsm bond, with DL or A4 envelopes matched to them"],
          ["ID cards", "PVC cards, printed one side or both"],
          ["Lanyards, holders and reels", "Lanyard colour, printed or woven, and matching holders, reels and clips"],
          ["Notebooks, diaries and registers", "Logo embossing, and register formats for desk, stores and visitors"],
          ["Bill books and stamps", "Your bill or invoice format, and rubber or self-inking stamps to your artwork"],
        ],
      },
      {
        type: "callout",
        text: "Card weight, paper stock and finish should be confirmed at quote, before anything is printed. It is the step that prevents a box of cards that feels wrong in the hand.",
      },
      { type: "h2", text: "ID cards that belong to the uniform" },
      {
        type: "p",
        text: "An ID card and lanyard are worn on the uniform every day. If they are made to the same reference, they look as if they belong to it. If they are bought separately, they are usually the first thing that clashes.",
      },
      { type: "h2", text: "Ordering as you need it" },
      {
        type: "p",
        text: "Stationery is rarely anyone's main job. A single supplier holding your reference means a reorder of cards for a new manager, or a fresh box of letterheads, is a short message rather than a new search and a new proof each time.",
      },
      { type: "h2", text: "A quick checklist" },
      {
        type: "ol",
        items: [
          "Gather your brand colours and the approved logo file.",
          "List every printed item you use, including the small ones such as stamps and registers.",
          "Confirm stock and finish for each item at quote.",
          "Order ID cards and lanyards to the same reference as the uniform.",
          "Keep one supplier and one reference for reorders.",
        ],
      },
      {
        type: "cta",
        text: "Tell us what you use — cards, letterheads, ID cards, notebooks — and your brand reference, and we'll quote it alongside your uniform order.",
        label: "See business stationery",
        href: "/sectors/business-stationery",
      },
    ],
  },
  {
    slug: "planning-school-uniform-reorders",
    title: "Planning School Uniform Reorders Through the Year",
    metaTitle: "Planning School Uniform Reorders Through the Year | UniformEdge",
    metaDescription:
      "Mid-year joiners, growth spurts and lost blazers: how schools can plan uniform reorders so year two is a phone call, not a new tender.",
    excerpt:
      "The first uniform order gets all the attention. The reorders that follow decide whether the programme stays easy to run.",
    primaryKeyword: "school uniform reorder",
    secondaryKeywords: [
      "school uniform mid-year orders",
      "school uniform stock planning",
      "school uniform supplier Delhi",
      "uniform reorder programme",
    ],
    searchIntent:
      "Informational, process-oriented — a school administrator running an existing uniform programme.",
    audience: "School administrators, operations teams, uniform committees",
    published: "2026-12-11",
    readingMinutes: 5,
    heroImage: "/images/campus/winter-uniform-layering-morning-courtyard.webp",
    heroAlt: "Five students in navy blazers over knitwear with grey trousers and skirts on a winter morning",
    body: [
      {
        type: "p",
        text: "A school's first uniform order involves consultation, crest digitisation, colour matching, sampling and a measurement drive. Everything after that should be simpler: new admissions, growth spurts, lost blazers, and the move from summer to winter wear.",
      },
      {
        type: "p",
        text: "Whether it actually is simpler depends on a few decisions made early.",
      },
      { type: "h2", text: "Keep one written specification" },
      {
        type: "p",
        text: "The most useful thing a first order produces is a written specification for the full wardrobe — summer, winter, sports and accessories — approved against a physical sample. Every later order should be produced against that same document. Without it, each reorder is a fresh interpretation, and that is how shades and fits drift.",
      },
      {
        type: "callout",
        text: "Ask your supplier to confirm they hold your crest file, colour reference and size grade on record. Those three things are what make a reorder fast.",
      },
      { type: "h2", text: "The reorder calendar" },
      {
        type: "table",
        head: ["Moment", "What happens", "What to plan"],
        rows: [
          ["New session", "New admissions and students moving up a size", "Use the previous year's size distribution to estimate demand"],
          ["Mid-year", "Joiners, growth spurts, lost or damaged items", "A standing reorder against the existing specification"],
          ["Before winter", "Blazers, sweaters and cardigans are needed", "Check winter wear sizes before the cold arrives, not after"],
          ["Sports events", "House T-shirts and track wear", "Confirm house colours match the original reference"],
        ],
      },
      { type: "h2", text: "Peak season" },
      {
        type: "p",
        text: "Every school needs uniforms at roughly the same time, and manufacturing capacity does not expand to meet it. For a bulk programme our lead time is typically 4–6 weeks from approved sample to delivery, and peak season runs longer. Schools on a standing programme get priority production slots ahead of it, so it pays to plan the bulk order early.",
      },
      { type: "h2", text: "Take parents' orders off the school office" },
      {
        type: "p",
        text: "Once a school appoints us, parents order directly from us, so the school does not have to hold stock, handle uniform money or field sizing calls. Parents can reorder mid-year on WhatsApp or in our Dwarka store; the options are listed on our For Parents page.",
      },
      {
        type: "p",
        text: "Wrong-size garments can be exchanged within 14 days, provided they are unworn and unwashed with tags intact, and anything with a manufacturing defect is replaced at our cost.",
      },
      { type: "h2", text: "Before each reorder" },
      {
        type: "ol",
        items: [
          "Check the reorder is against the approved specification, not a new interpretation.",
          "Compare a new garment with one already in circulation for colour.",
          "Review last year's size distribution before estimating quantities.",
          "Book winter wear and sports kit ahead of when they are needed.",
          "Confirm delivery dates in writing.",
        ],
      },
      {
        type: "cta",
        text: "If you run a uniform programme and want reorders to be simpler, tell us your student strength and current uniform and we'll show you how a standing programme would work for your school.",
        label: "Discuss a standing programme",
        href: "/contact",
      },
    ],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

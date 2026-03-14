// Reel summary table (Instagram Buildercult)
export const reelSummary = [
  { aspect: "Main Example/Story", details: "A founder sold an app for $180,000 in just 26 days, before it completed a full month of revenue." },
  { aspect: "Core \"Trick\"/Strategy", details: "He did not start with coding/building the product first. Instead, he started with distribution." },
  { aspect: "Essential Steps", details: "1. Build demand first (create interest and buzz). 2. Prove people would pay (validate willingness to pay, e.g., via pre-sales, waitlists, or early commitments). 3. Then build the product (develop the actual app after validation)." },
  { aspect: "Contrast with Common Approach", details: "Most founders: Build the product first → then hope/pray for customers (\"build first and pray later\"). Smart founders: Create demand first → reduce risk and increase success chances." },
  { aspect: "Call to Action", details: "Comment \"buildercult\" to join the Buildercult AI Academy and learn how to build, launch, and sell apps." },
  { aspect: "Hashtags/Themes", details: "#buildinpublic #startups #appfounder #indiehacker #saas" },
] as const;

// Demand validation techniques table
export interface ValidationTechnique {
  technique: string;
  description: string;
  howToExecute: string;
  validationSignals: string;
  effortCost: string;
  bestFor: string;
  examples: string;
}

export const demandValidationTechniques: ValidationTechnique[] = [
  {
    technique: "Customer Interviews / Discovery Calls (\"The Mom Test\" style)",
    description: "Talk directly to potential users about their problems (not your solution).",
    howToExecute: "1. Find 10–30 people in your target niche (Reddit, LinkedIn, communities, network). 2. Ask open questions: \"Tell me about the last time you dealt with X?\" 3. Avoid leading questions.",
    validationSignals: "People describe the pain vividly + express frustration with current solutions + say they'd switch/pay. Aim for 10–20 solid convos.",
    effortCost: "Low / Free",
    bestFor: "All ideas",
    examples: "Classic method; avoids bias by focusing on past behavior, not hypothetical interest.",
  },
  {
    technique: "Landing Page + Waitlist / Email Signup (\"Smoke Test\")",
    description: "Create a simple page describing the problem + future solution + collect emails.",
    howToExecute: "1. Use Carrd, ConvertKit landing page, or similar (~$20–50). 2. Write benefit-focused copy. 3. Drive traffic via Reddit, X/Twitter, communities, or $50–200 in ads.",
    validationSignals: "5–10%+ signup rate from targeted traffic. 20–100+ signups (niche-dependent) is strong.",
    effortCost: "Low–Medium / $20–300",
    bestFor: "Most indie/SaaS ideas",
    examples: "Dropbox famously used this; many indie hackers get hundreds of signups before building.",
  },
  {
    technique: "Pre-Sales / \"Fake Door\" or Mock Checkout",
    description: "Offer to sell the product before it exists (pre-order, early-bird discount).",
    howToExecute: "1. Add a \"Buy Now\" or \"Reserve Your Spot\" button (Gumroad, Stripe test mode, Lemon Squeezy). 2. Use tools like JoinWaitlist.dev for mock payments. 3. Refund if you don't build.",
    validationSignals: "Actual payments or completed checkouts (even $1–$49). Even 3–10 pre-sales is huge validation.",
    effortCost: "Medium / $0–100",
    bestFor: "Apps, tools, courses",
    examples: "The $180k app sale in 26 days likely used strong pre-sale signals; many sell lifetime deals early.",
  },
  {
    technique: "Content / Audience Building + Engagement",
    description: "Post about the problem/solution on social/media and measure interest.",
    howToExecute: "1. Share pain-point threads on X, Reddit, LinkedIn. 2. Create free value (threads, videos). 3. Track likes, comments, DMs asking for more.",
    validationSignals: "High engagement + inbound questions (\"When can I buy this?\"). DMs turning into calls/emails.",
    effortCost: "Low / Free",
    bestFor: "Personal brand + indie",
    examples: "Build in public on X/Indie Hackers; turns audience into early validators.",
  },
  {
    technique: "Manual Concierge / Wizard of Oz MVP",
    description: "Manually deliver the service to prove demand.",
    howToExecute: "1. Promise the outcome (e.g., \"I'll build your custom tool\"). 2. Fulfill by hand/spreadsheet/email. 3. Charge a small fee.",
    validationSignals: "Paying customers + positive feedback on the manual version.",
    effortCost: "Medium / Time-heavy",
    bestFor: "Service-like SaaS",
    examples: "Many founders start this way (e.g., manual newsletter curation → automate later).",
  },
  {
    technique: "Ads / Paid Traffic Test",
    description: "Run small ad campaigns to landing page or pre-sale.",
    howToExecute: "1. Spend $100–500 on Meta, Google, LinkedIn, X ads. 2. Target niche keywords/audiences. 3. Measure CTR, conversion to signup/pay.",
    validationSignals: "High CTR (1–5%+) + solid conversion to intent (signups/payments).",
    effortCost: "Medium–High / $100–1k",
    bestFor: "B2B SaaS, niche products",
    examples: "Fastest way to test with strangers; proves demand beyond your network.",
  },
  {
    technique: "Competitor / Market Research + Pain Mining",
    description: "Analyze existing solutions and user complaints.",
    howToExecute: "1. Use Reddit, G2, App Store reviews, forums. 2. Look for repeated complaints. 3. Tools like Google Trends, Ahrefs (or free alternatives).",
    validationSignals: "15+ organic mentions of the exact pain across sources. Clear gaps in competitors.",
    effortCost: "Low / Free–Low",
    bestFor: "Early idea screening",
    examples: "Use AI tools (e.g., BigIdeasDB) for faster scraping/analysis in 2026.",
  },
];

// Quick validation framework
export const quickValidationFramework = {
  title: "Quick Validation Framework (Recommended 2026 Flow)",
  steps: [
    "Day 1–3: Interviews + problem validation (confirm the pain exists).",
    "Day 4–7: Build a basic landing page + drive initial traffic (organic first).",
    "Week 2: Run small ads or post aggressively → collect signups.",
    "Week 3+: Add pre-sale/mock checkout → test willingness to pay.",
    "Decision Point: If you hit strong signals (e.g., 50+ signups + a few payments), build the MVP. Otherwise, pivot or kill the idea.",
  ],
  note: "Start small—many successful indie products validated with just a Carrd page, $100 in ads, and 10 customer calls.",
};

// Lean Startup principles
export const leanStartupPrinciples = [
  { principle: "1. Entrepreneurs Are Everywhere", description: "Entrepreneurship isn't limited to garages or tech bros—anyone creating new products/services under uncertainty (in startups, corporations, nonprofits, etc.) is an entrepreneur.", why: "The methodology applies broadly: small teams, enterprises, non-tech industries. No \"startup\" stereotype required." },
  { principle: "2. Entrepreneurship Is Management", description: "A startup is an institution (not just a product), so it needs a new kind of management designed for extreme uncertainty (vs. traditional corporate management for known markets).", why: "Requires special tools: experimentation over rigid plans, adaptive leadership over hierarchy." },
  { principle: "3. Validated Learning", description: "The primary measure of progress is validated learning—real, evidence-based insights about what customers want, gained through experiments (not vanity metrics like lines of code or funding raised).", why: "Startups exist to learn how to build a sustainable business. Every action is an experiment to test assumptions." },
  { principle: "4. Build-Measure-Learn Feedback Loop", description: "The core cycle: Turn ideas into products quickly → measure real customer response → learn and decide to pivot (change direction) or persevere. Speed through the loop is key.", why: "This iterative process replaces long development cycles. Faster loops = faster learning = higher chance of success." },
  { principle: "5. Innovation Accounting", description: "Use a new accounting system focused on actionable metrics (cause-and-effect data) rather than traditional financials early on. Track progress toward validated learning milestones.", why: "Enables objective decisions: When to pivot? How to show traction to investors? Avoids \"stuck in the middle\" limbo." },
];

// Build-Measure-Learn loop
export const buildMeasureLearn = [
  { phase: "Build", content: "Create a Minimum Viable Product (MVP): The fastest, cheapest version that lets you test your biggest riskiest assumption. Not the smallest feature set—it's whatever gets maximum validated learning with minimum effort (could be a landing page, manual service, prototype, or smoke test). Goal: Spend as little time/money as possible before getting feedback." },
  { phase: "Measure", content: "Get the MVP in front of real customers. Collect actionable metrics (e.g., retention rate, conversion, usage—not just signups or likes). Use split tests, analytics, surveys, interviews to see what actually happens." },
  { phase: "Learn", content: "Analyze: Did the experiment validate or invalidate your hypothesis? Decide: Pivot (change strategy—e.g., new customer segment, features, pricing) or persevere (keep going, iterate). Loop back to Build with new insights." },
];

// Bible app MVP ideas
export interface MvpIdea {
  idea: string;
  coreProblem: string;
  keyFeatures: string;
  validationTechnique: string;
  techStack: string;
  whyItCouldWork: string;
  effortLevel: string;
}

export const bibleAppMvpIdeas: MvpIdea[] = [
  {
    idea: "1. 5-Min Daily Habit Builder (Recommended Starter)",
    coreProblem: "Inconsistent daily reading due to time/lack of structure",
    keyFeatures: "Daily push notification with 1 short verse + 1-sentence reflection prompt; Simple streak counter & check-in button; Basic progress dashboard (days read this month); Offline verse cache",
    validationTechnique: "Landing page + waitlist + mock pre-sale ($5 early access)",
    techStack: "No-code: Glide or Adalo + Firebase for auth/notifications",
    whyItCouldWork: "Builds habit like Duolingo but for Bible; low competition in ultra-short format; easy to add audio later",
    effortLevel: "2 (Fastest to launch)",
  },
  {
    idea: "2. Voice Journal + AI Scripture Match",
    coreProblem: "Journaling feels disconnected from Scripture",
    keyFeatures: "Record short voice note (prayer/reflection); AI suggests 1–2 relevant verses (use simple API like OpenAI/Groq); Save/share journal entry",
    validationTechnique: "Interviews + concierge MVP (you manually suggest verses for 20 users)",
    techStack: "FlutterFlow + Whisper API for transcription + lightweight LLM",
    whyItCouldWork: "Niche in emotional/spiritual journaling; 2026 trend toward AI-personalized faith tools (e.g., Psalmlog, FaithTime.ai)",
    effortLevel: "3",
  },
  {
    idea: "3. Audio-Only Micro-Devotional",
    coreProblem: "People commute/listen more than read",
    keyFeatures: "3–5 min daily audio devotional (pre-recorded or text-to-speech); Playlist of 30 days; Simple play/pause + bookmark",
    validationTechnique: "Pre-sell via Gumroad + landing page with sample audio",
    techStack: "No-code audio player (Adalo) + ElevenLabs TTS",
    whyItCouldWork: "Audio is huge (Dwell success); low dev effort if TTS; target commuters in Seattle/PNW",
    effortLevel: "2–3",
  },
  {
    idea: "4. Verse + Photo Journal",
    coreProblem: "Make Scripture feel personal/visual",
    keyFeatures: "User uploads photo → app overlays verse (prompt-based); Daily verse suggestion; Private gallery of past entries",
    validationTechnique: "Smoke test: Carrd page + mock generator",
    techStack: "Bubble + Unsplash API + simple image overlay",
    whyItCouldWork: "Inspired by Bible Lens; visual sharing on social could viral; great for Instagram/TikTok Christians",
    effortLevel: "3",
  },
  {
    idea: "5. Group Accountability Lite",
    coreProblem: "Solo reading lacks motivation",
    keyFeatures: "Create/join small group (3–10 people); Shared daily reading plan + check-in notifications; No full chat – just streak visibility",
    validationTechnique: "Manual concierge (use WhatsApp group for 5–10 beta users)",
    techStack: "Simple web app (Bubble) + email/SMS",
    whyItCouldWork: "YouVersion has this but bloated; focus on tiny, intimate groups for deeper accountability",
    effortLevel: "4",
  },
];

// Top 10 demand validation ideas for Bible app
export interface BibleValidationIdea {
  rank: number;
  validationIdea: string;
  description: string;
  executionSteps: string;
  successBenchmarks: string;
  effortCost: string;
  faithSpecificTips: string;
}

export const bibleValidationIdeas: BibleValidationIdea[] = [
  { rank: 1, validationIdea: "Carrd Landing Page + Waitlist Signup", description: "Classic smoke test: Describe your unique angle (e.g., \"5-min daily habit builder with streaks + gentle reminders\") and collect emails. Proves people care enough to sign up.", executionSteps: "Build Carrd page (~$19/yr). Add ConvertKit/Email signup. Drive traffic via X posts (@biblestartup), Reddit (r/Christianity, r/Bible, r/TrueChristian), Facebook Christian groups.", successBenchmarks: "100+ signups in 1–2 weeks from organic traffic. 5–10% conversion from targeted visitors.", effortCost: "Low / <$50", faithSpecificTips: "Highlight pain like \"struggling with daily consistency?\" Use verse imagery. Offer \"early access + free 30-day plan.\"" },
  { rank: 2, validationIdea: "Pre-Sale / Refundable Early Access", description: "Directly test willingness to pay—sell lifetime access or discounted sub before building. Highest-signal method.", executionSteps: "Use Gumroad/Lemon Squeezy/Stripe. Price $9–29 \"early bird.\" Landing page with mock screenshots. Refund policy if not built.", successBenchmarks: "5–20+ actual payments (even small). Strong if >10 pay in first week.", effortCost: "Low–Medium / $0–100 (fees)", faithSpecificTips: "Frame as \"support the mission + get lifetime access.\" Many faith apps pre-sell via church networks." },
  { rank: 3, validationIdea: "Targeted Interviews / DM Outreach (Mom Test style)", description: "Talk to 15–30 potential users about their Bible reading struggles (not pitching your idea). Uncovers real pains.", executionSteps: "Post in Christian FB groups, Reddit, X: \"Quick 10-min chat about daily Bible habits?\" Use Calendly. Ask open questions.", successBenchmarks: "70%+ describe vivid pain + frustration with current apps (e.g., YouVersion overload). Multiple say \"I'd switch/pay for simpler.\"", effortCost: "Low / Free", faithSpecificTips: "Target busy parents/professionals in Seattle churches or online. Record (with permission) for patterns." },
  { rank: 4, validationIdea: "Content + Engagement Test (Build in Public)", description: "Post threads/videos about Bible habit struggles → measure inbound interest. Validates organic pull.", executionSteps: "X threads: \"Why most Christians drop daily reading after week 1\" + poll/DMs. Share on LinkedIn/Instagram Reels.", successBenchmarks: "High likes/reposts + 20+ DMs/comments: \"When can I get this?\" 10+ people ask to beta test.", effortCost: "Low / Free", faithSpecificTips: "Use #BibleStudy #DailyDevotional. Share personal story (@biblestartup) for authenticity." },
  { rank: 5, validationIdea: "Mock Ads / Small Paid Traffic Test", description: "Run cheap ads to landing page to test strangers' interest (beyond your network).", executionSteps: "$50–200 on Meta/X ads targeting \"Christian,\" \"Bible study,\" interests. Track signups/payments.", successBenchmarks: "3–8% CTR + 5%+ signup rate. Cost per signup <$5 = good.", effortCost: "Medium / $100–300", faithSpecificTips: "Target keywords like \"daily Bible habit\" or \"consistent Scripture reading.\" Avoid broad \"Christian\" targeting." },
  { rank: 6, validationIdea: "Competitor Review Mining + Pain Spotting", description: "Scrape complaints from existing Bible apps (YouVersion, etc.) to confirm gaps your app fills.", executionSteps: "Read App Store/Google Play reviews, Reddit threads (r/YouVersion), G2. Use AI to summarize pains.", successBenchmarks: "20+ repeated complaints matching your solution (e.g., \"too many features,\" \"no simple streaks\").", effortCost: "Low / Free", faithSpecificTips: "Focus on consistency/habit pain points—common in 2026 reviews for devotional apps." },
  { rank: 7, validationIdea: "Church / Small Group Concierge MVP", description: "Manually deliver value (e.g., send daily verse + prompt via email/SMS/WhatsApp) to test engagement.", executionSteps: "Offer free trial to 10–20 people from your network/church: \"I'll text you daily reading for 2 weeks.\" Charge $5–10 optional.", successBenchmarks: "High completion rate (>70% finish 14 days). Positive feedback + requests to continue/pays.", effortCost: "Medium / Time-heavy", faithSpecificTips: "Partner with Seattle small groups or online Christian communities—easy access." },
  { rank: 8, validationIdea: "Keyword & Trend Research (Market Size Check)", description: "Use free tools to see search volume for your niche.", executionSteps: "Google Trends/Keyword Planner: \"daily Bible reading plan,\" \"Bible habit tracker,\" \"short devotional app.\" Check Sensor Tower for competitor downloads (free tier).", successBenchmarks: "Rising trends + decent volume (e.g., thousands monthly searches). Compare to successful niches.", effortCost: "Low / Free", faithSpecificTips: "Bible apps have massive evergreen demand (YouVersion 100M+ installs growth). Look for underserved \"habit\" terms." },
  { rank: 9, validationIdea: "Waitlist + Mock Checkout / Fake Door", description: "Add \"Pre-order now\" button that collects card (but doesn't charge yet) or fake payment to gauge intent.", executionSteps: "Tools: JoinWaitlist.dev or Gumroad test mode. Landing page with countdown.", successBenchmarks: "10–30+ completed \"pre-orders\" or card details. High drop-off = weak; low = strong.", effortCost: "Low / Free–$50", faithSpecificTips: "Emphasize \"reserve your spot + help fund faith tool.\" Refundable builds trust." },
  { rank: 10, validationIdea: "Reddit / Forum Poll + Beta Interest", description: "Post value-first content + poll to gauge demand directly in communities.", executionSteps: "Post in r/Christianity, r/Bible, r/TrueChristian: \"What's your biggest struggle with daily Bible reading?\" + follow-up poll: \"Would you use a simple 5-min streak app?\"", successBenchmarks: "50+ upvotes + 20+ \"Yes, I'd try/pay\" comments. DMs for beta.", effortCost: "Low / Free", faithSpecificTips: "Be genuine—no hard sell. Share as fellow believer building something helpful." },
];

// Recommended MVP path (4–8 weeks)
export const recommendedMvpPath = {
  validate: {
    title: "Validate Demand First (1–2 weeks, almost free)",
    steps: [
      "Build Carrd/ConvertKit landing page describing your MVP (e.g., \"5-min daily Bible habit builder with streaks & gentle reminders\").",
      "Drive traffic: Post on X (@biblestartup), Reddit (r/Christianity, r/Bible, r/TrueChristian), Facebook Christian groups, local Seattle churches.",
      "Goal: 100+ email signups + 10–20 pre-payments/refundable ($5–19 lifetime early access).",
    ],
  },
  build: {
    title: "Build the Bare-Bones App (2–4 weeks)",
    steps: [
      "Pick Idea #1 or #3 (easiest).",
      "Core: User auth (email/Google), daily content delivery, basic tracking.",
      "No fancy UI – focus on function.",
    ],
  },
  launch: {
    title: "Launch & Measure (Ongoing)",
    steps: [
      "Beta to waitlist users (TestFlight/Google Play internal).",
      "Track: Daily active users, streak completion rate, retention day 7/30, feedback via in-app survey/Typeform.",
      "Actionable metric: >30% users complete 7+ days streak = strong signal.",
    ],
  },
  iterate: {
    title: "Iterate or Pivot",
    steps: ["If validated → add one feature per loop (audio, sharing, plans).", "If not → pivot (e.g., switch to audio-only)."],
  },
};

// Nav links for layout
export const navSections = [
  { href: "/", label: "Home" },
  { href: "/reel-summary", label: "Reel Summary" },
  { href: "/demand-validation", label: "Demand Validation" },
  { href: "/lean-startup", label: "Lean Startup" },
  { href: "/bible-mvp", label: "Bible App MVP" },
  { href: "/validation-ideas", label: "Top 10 Validation Ideas" },
] as const;

// Landing page: sidebar nav (id = section element id)
export const landingSections = [
  { id: "hero", label: "Intro" },
  { id: "reel-summary", label: "Reel Summary" },
  { id: "demand-validation", label: "Demand Validation" },
  { id: "lean-startup", label: "Lean Startup" },
  { id: "bible-mvp", label: "Bible App MVP" },
  { id: "validation-ideas", label: "Top 10 Validation Ideas" },
  { id: "case-study", label: "Case Study" },
  { id: "quick-path", label: "Quick Path" },
] as const;

// --- Case Study: KJV Verse Finder (Kingdom vs Grace Gospel) ---
export const caseStudy = {
  appPurpose: {
    title: "App purpose",
    problem:
      "Believers who want to know the biblical stance on a question or topic often struggle to find the right KJV verses and to rightly divide the word of truth—especially between Kingdom Gospel (Israel, earthly kingdom, law, prophecy) and Grace Gospel (body of Christ, church, current dispensation).",
    solution:
      "An app that helps users find proper KJV Bible verses and clarifies whether a passage or topic applies to Kingdom Gospel or Grace Gospel, so they can answer 'What does the Bible say?' with context and sound division.",
  },
  reelApplication: {
    title: "Applying Reel Summary (demand first)",
    steps: [
      { step: "1. Build demand first", apply: "Create interest before building: content on 'rightly dividing' and Kingdom vs Grace, waitlist, and small community or email list." },
      { step: "2. Prove people would pay", apply: "Validate willingness to pay via pre-sale (e.g. lifetime access or early-bird), waitlist with intent survey, or paid concierge (you manually find verses for 10–20 people for a fee)." },
      { step: "3. Then build the product", apply: "Only after strong signals (e.g. 50+ waitlist, 10+ pre-payments or paid concierge customers), build the MVP: search + KJV verses + simple Kingdom/Grace tagging or short notes." },
    ],
  },
  validationApplication: {
    title: "Applying demand validation techniques",
    techniques: [
      { technique: "Customer interviews (Mom Test)", apply: "Talk to 15–30 people (churches, online forums, Reddit r/Bible, dispensational groups) about how they currently find verses and whether they get confused about Kingdom vs Grace. Ask about the last time they looked up a topic—what worked, what didn't." },
      { technique: "Landing page + waitlist", apply: "Carrd or simple page: 'Find the right KJV verses and see whether a passage is Kingdom or Grace.' Collect emails. Drive traffic from X, Reddit, Facebook groups, and niche blogs." },
      { technique: "Pre-sale / early access", apply: "Offer $9–29 'early access' or 'lifetime access' before the app exists. Refund if you don't ship. Even 5–15 payments is strong validation." },
      { technique: "Concierge MVP", apply: "Manually fulfill the value: 'Send me your question; I'll send you the right KJV verses and a short note on Kingdom vs Grace.' Charge $5–15 per request. Proves demand and sharpens your taxonomy." },
    ],
  },
  leanApplication: {
    title: "Applying Lean Startup",
    hypothesis: "Believers who care about rightly dividing will pay or engage for a simple tool that surfaces KJV verses and clarifies Kingdom vs Grace for a given question.",
    bml: [
      { phase: "Build", apply: "MVP = landing page + waitlist, or concierge (you answer questions with verses + short division notes), or a minimal search UI with a small tagged verse set (e.g. 50–100 key passages)." },
      { phase: "Measure", apply: "Track: signups, pre-payments, repeat concierge requests, and qualitative feedback ('This helped me understand')." },
      { phase: "Learn", apply: "If 50+ signups and 10+ paying/concierge users with positive feedback → persevere and build the app. If weak interest or 'I wouldn’t pay' → pivot (e.g. different audience, free + premium, or different framing)." },
    ],
  },
  mvpScope: {
    title: "MVP scope (case study)",
    features: [
      "User enters a question or topic (e.g. 'tithing', 'sabbath', 'baptism').",
      "App returns a short list of relevant KJV verses with brief context.",
      "Each verse or topic tagged/labeled as Kingdom Gospel, Grace Gospel, or 'both / transitional' with one-sentence explanation.",
      "Simple, fast, mobile-friendly. No account required for basic search; optional account for saved queries or premium.",
    ],
    outOfScope: "Full commentary, multiple translations, or deep theology—keep MVP focused on 'right verse + right division.'",
  },
  validationTimeline: {
    title: "Validation timeline (2–4 weeks)",
    weeks: [
      { week: "Week 1", actions: "Interviews (10–15). Launch landing page + waitlist. Post in 2–3 communities (Reddit, FB groups, X)." },
      { week: "Week 2", actions: "Add pre-sale or concierge offer. Run small ad or more organic posts. Aim for 30+ signups, 3–5 payments or concierge requests." },
      { week: "Week 3–4", actions: "Review signals. If strong → define MVP features and build. If weak → pivot (e.g. different angle, free only, or different audience)." },
    ],
  },
  decisionPoint: {
    title: "Decision point",
    go: "Build MVP if: 50+ waitlist and/or 10+ pre-payments or concierge customers, plus positive feedback on 'rightly dividing' and KJV focus.",
    pivot: "Pivot or kill if: low signups, no payments, or consistent 'I wouldn’t pay for this' in interviews. Consider free-only, different niche, or another product.",
  },
} as const;

// GitHub repo link (bottom right).
export const GITHUB_URL = "https://github.com/henrynkoh/ai-startup";

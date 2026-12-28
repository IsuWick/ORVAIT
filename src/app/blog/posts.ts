/*
  Blog posts. Newest first. To add a post, add an object to the top of `posts`:
  the slug becomes /blog/<slug>, and the post is picked up by the blog index,
  the post page, and sitemap.ts automatically.
  Body blocks: { h2 } heading, { p } paragraph, { ul } bullet list.
*/

export type Block = { h2: string } | { p: string } | { ul: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string; // used as the intro, the meta description and the card text
  date: string;        // YYYY-MM-DD
  tag: string;
  readMins: number;
  cta: { label: string; href: string; whatsapp: string };
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "virtual-jewellery-try-on-orva-aurum",
    title: "Virtual try-on for jewellery shops: how ORVA AURUM helps customers choose",
    description: "Customers want to see a piece on a real person before they buy. Here is how virtual try-on works in a jewellery shop, and where it helps most.",
    date: "2026-12-28",
    tag: "ORVA AURUM",
    readMins: 4,
    cta: { label: "See ORVA AURUM", href: "/products/aurum", whatsapp: "Hi OrvaIT! I read your blog post about ORVA AURUM. I'd like a demo for my jewellery shop." },
    body: [
      { p: "Jewellery is one of the hardest things to buy from a photo. A necklace on a white background tells you very little about how it sits on a neck, how big the pendant really looks, or whether it suits the person wearing it. That is why most jewellery sales still happen at the counter, one piece at a time, with the shop assistant taking items in and out of the display case." },
      { p: "ORVA AURUM is our virtual jewellery try-on system. It lets a customer see a design on a real person within the system, so they can compare pieces and decide with confidence before anything leaves the case." },
      { h2: "Where virtual try-on helps" },
      { ul: [
        "Showing designs that are not in the display today, such as made-to-order pieces or stock held at another branch.",
        "Letting a customer compare several pieces side by side, instead of remembering how the last one looked.",
        "Busy days, when every assistant is already serving someone and customers would otherwise wait.",
        "Gifts: the buyer can see a design on a person instead of guessing from a tray.",
      ] },
      { h2: "What it does not replace" },
      { p: "Virtual try-on does not replace the feel of gold in the hand or the advice of an experienced salesperson. It works best as the step before that: it narrows twenty possible designs down to the two or three a customer actually wants to hold." },
      { h2: "Getting started" },
      { p: "Each shop's collection is different, so we set ORVA AURUM up around your own designs. If you run a jewellery shop and want to see it working, book a demo and we will walk you through it with pieces from your collection." },
    ],
  },
  {
    slug: "stop-double-bookings-hotels-villas",
    title: "Double bookings and OTA commission: what hotels and villas can fix this season",
    description: "Two problems cost small hotels the most: rooms sold twice, and commission paid on guests who would have booked direct. Both are fixable.",
    date: "2026-12-21",
    tag: "Hospitality",
    readMins: 5,
    cta: { label: "Hotel & villa packages", href: "/services/hospitality-tourism", whatsapp: "Hi OrvaIT! I run a hotel or villa and read your post on double bookings. Can we talk about Channel Connect or a direct booking site?" },
    body: [
      { p: "Most small hotels and villas list their rooms on several sites: Booking.com, Agoda, Expedia, Airbnb and others. Each one brings guests, and each one keeps its own calendar. When those calendars are updated by hand, sooner or later the same room is sold twice." },
      { h2: "Problem 1: the same room, sold twice" },
      { p: "A double booking means a guest arrives to no room, a refund, a bad review and sometimes a penalty from the booking site. The cause is almost always the same: availability changed on one site and nobody updated the others in time." },
      { p: "A channel manager fixes this by keeping one live calendar. When a room is booked anywhere, it closes everywhere. Our Channel Connect package sets this up across the booking sites you already use, and adds a rate strategy and a monthly report so you can see which sites actually bring you guests." },
      { h2: "Problem 2: commission on guests who wanted to book direct" },
      { p: "Booking sites typically take 15 to 25 percent of every booking. Some of that is fair: they bring guests who would never have found you. But many guests search your property by name, land on a booking site, and book there because your own website has no way to pay." },
      { ul: [
        "A website that shows live availability and takes card payments.",
        "A Google Business Profile with correct photos, prices and a direct booking link.",
        "SEO for the searches guests actually make, such as your area plus 'villa' or 'boutique hotel'.",
        "Replies to reviews, so the guests reading them see a host who cares.",
      ] },
      { p: "Our Direct Booking Engine package covers all four. Every booking that moves from a booking site to your own website keeps the commission in your business." },
      { h2: "Where to start" },
      { p: "If double bookings have happened to you even once, start with the calendar. If they have not, start with direct bookings. Either way, message us with your number of rooms and the sites you use, and we will tell you honestly which fix pays for itself first." },
    ],
  },
  {
    slug: "screen-applicants-before-the-interview",
    title: "Screen applicants before the interview: a practical guide with OrvaIt Recruit",
    description: "Reading CVs does not tell you who can do the job. A short, timed assessment does. Here is how to set one up that candidates take seriously.",
    date: "2026-12-14",
    tag: "OrvaIt Recruit",
    readMins: 5,
    cta: { label: "See OrvaIt Recruit", href: "/products/recruit", whatsapp: "Hi OrvaIT! I read your post on screening applicants. I'd like to try OrvaIt Recruit for our hiring." },
    body: [
      { p: "Post a job and the CVs arrive by the hundred. Most look similar, and the few interviews you have time for go to the candidates who wrote the best CV, not always the ones who can do the work. A short assessment before the interview changes that." },
      { h2: "1. Test the job, not general knowledge" },
      { p: "Write questions about the actual work: a short coding task for a developer, a reconciliation problem for an accounts role, a difficult customer message for support staff. In OrvaIt Recruit you create a job role, describe it, and either generate a question set with AI or write your own. Mix multiple-choice and free-text questions." },
      { h2: "2. Keep it short and timed" },
      { p: "Twenty to forty minutes is enough to separate strong candidates from weak ones, and short enough that good candidates actually finish. A time limit also stops answers being researched one by one." },
      { h2: "3. Make it fair and hard to cheat" },
      { p: "Recruit runs each assessment as a timed, proctored session. It records tab switches, copy-paste attempts and DevTools use, and reports them quietly alongside the score. Candidates are told the rules before they start, which on its own discourages most cheating." },
      { h2: "4. Make it easy to start" },
      { p: "Every role gets one assessment link. Candidates click it from your email and begin, without creating an account, on desktop or mobile. Fewer steps means fewer good candidates dropping out." },
      { h2: "5. Interview the top of the list" },
      { p: "Multiple-choice answers are scored instantly and free-text answers are ranked, so you open the dashboard to a sorted list with CVs and salary expectations attached. Interview the top ten, not a random ten." },
    ],
  },
  {
    slug: "choosing-a-pos-system",
    title: "Choosing a POS system for a restaurant or shop: 7 questions to ask first",
    description: "A POS system runs your counter every day for years. Before you pick one, ask these seven questions, whoever you buy it from.",
    date: "2026-12-09",
    tag: "POS",
    readMins: 4,
    cta: { label: "POS packages", href: "/#pricing", whatsapp: "Hi OrvaIT! I read your post on choosing a POS system. I run a restaurant or shop and need a POS. Can we talk?" },
    body: [
      { p: "A POS (point-of-sale) system is more than a till. It holds your prices, your stock and your sales history, and your staff will use it hundreds of times a day. Changing it later is painful, so it is worth asking the right questions before you buy." },
      { h2: "The seven questions" },
      { ul: [
        "Does it keep working when the internet drops? Sales should never stop because the connection did.",
        "How fast is a normal sale? Time it at the counter, with a real staff member, on a busy day.",
        "Does it track stock as you sell, and warn you before something runs out?",
        "Can the owner see today's sales from a phone, without being in the shop?",
        "For restaurants: does it send orders to the kitchen and handle tables, splits and service charge?",
        "Which printers, cash drawers and barcode scanners does it support, and who supplies them?",
        "Who do you call when it breaks on a Saturday night, and how fast do they answer?",
      ] },
      { h2: "Off the shelf or built for you?" },
      { p: "A standard POS is fine for a simple shop. Businesses with something unusual, such as a hotel restaurant billing to rooms, several branches sharing stock, or a factory outlet, often spend more time working around a standard system than they would on one built for them." },
      { p: "We build POS and inventory systems for shops, restaurants and hotels, including the hardware. We are building one right now for Emeraldbay Resorts that brings ordering, the restaurant and the front desk into one place. Tell us how your counter works today and we will tell you which route makes sense." },
    ],
  },
  {
    slug: "advanced-seo-for-small-businesses",
    title: "Advanced SEO for small businesses: what actually gets you found",
    description: "SEO is not a trick. It is a website Google can read, pages that answer real searches, and proof that people trust you. Here is what we work on, in order.",
    date: "2026-12-03",
    tag: "SEO & marketing",
    readMins: 6,
    cta: { label: "Marketing & SEO packages", href: "/#pricing", whatsapp: "Hi OrvaIT! I read your post on SEO. I'd like help getting my business found on Google." },
    body: [
      { p: "Most small business websites are invisible on Google for one of three reasons: Google cannot read them properly, they do not answer what people search for, or nothing on the web vouches for them. Advanced SEO is working through those three, in that order." },
      { h2: "1. Technical: can Google read your site?" },
      { ul: [
        "Pages load fast on a phone over mobile data.",
        "Every page has a clear title and description, and one main heading.",
        "No broken links, duplicate pages or pages blocked by mistake.",
        "A sitemap submitted in Google Search Console, and structured data that tells Google your business name, address, hours and prices.",
      ] },
      { h2: "2. Local: are you on the map?" },
      { p: "For a shop, restaurant, hotel or clinic, the Google Business Profile often brings more customers than the website itself. Correct categories, real photos, opening hours, and steady replies to reviews make a visible difference to where you appear in Maps." },
      { h2: "3. Content: do you answer the search?" },
      { p: "Find the searches your customers actually make, then write one useful page for each. 'POS system for restaurants in Colombo' needs its own page, not a line on the homepage. Write for the customer first; a page that answers the question well is what Google is looking for." },
      { h2: "4. Trust: does anyone vouch for you?" },
      { p: "Links from real, relevant websites still count: suppliers, local directories, industry associations, partners, and press. Ten good links beat a thousand bought ones, and bought ones can get a site penalised." },
      { h2: "5. Measure, then repeat" },
      { p: "SEO is slow. Expect to see movement after two or three months, not two weeks. Track enquiries and calls, not just rankings, and keep doing the work that brings them in. Our SEO packages include a plain-English monthly report on exactly that." },
    ],
  },
  {
    slug: "from-spreadsheets-to-one-dashboard",
    title: "From spreadsheets to one dashboard: where to start with OrvaIt Insight and Flow",
    description: "If your weekly report takes a day of copying between spreadsheets, start here: one question, one dashboard, then automate the rest.",
    date: "2026-11-26",
    tag: "Insight & Flow",
    readMins: 4,
    cta: { label: "See our products", href: "/products", whatsapp: "Hi OrvaIT! I read your post on dashboards and automation. I'd like to talk about OrvaIt Insight or Flow." },
    body: [
      { p: "In many growing businesses the numbers live in five places: the POS, the accounting package, a few Google Sheets, a CRM, and someone's inbox. Every week someone spends a day copying them into one report, and by the time it is ready it is already out of date." },
      { h2: "Start with one question" },
      { p: "Do not start by connecting everything. Start with the one question the owner asks every Monday, such as 'how did each branch do last week?' or 'which products are we about to run out of?'. Build the dashboard that answers it, and nothing else." },
      { h2: "OrvaIt Insight: one place for the numbers" },
      { p: "Insight connects to sources like Google Sheets, SQL databases and CRMs, and puts the numbers on role-based dashboards. You can ask questions in plain English, get alerts when a key number moves sharply, and receive an automatic weekly summary instead of building one." },
      { h2: "OrvaIt Flow: stop copying by hand" },
      { p: "Once you can see the numbers, look at the steps behind them. Flow connects the tools you already use and moves data between them: an order in one system creates a record in another, a form submission reaches the right person, an invoice is filed without anyone touching it." },
      { h2: "A sensible order" },
      { ul: [
        "Week 1: pick the one question, and list where the data for it lives.",
        "Weeks 2 to 3: build the first dashboard and check the numbers against the old report.",
        "After that: automate the most repetitive copy-paste job, then the next one.",
      ] },
      { p: "Message us with the report you dread making each week. We will tell you how much of it can run on its own." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find(p => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

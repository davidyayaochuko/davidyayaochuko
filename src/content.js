export const SITE = "https://davidyayaochuko.com";

export const profile = {
  name: "David Ochuko Yaya",
  email: "davidyayaochuko@gmail.com",
  role: "CTO & founder",
  place: "Lagos, Nigeria",
  image: `${SITE}/portrait.jpg`,
};

export const products = [
  {
    num: "01",
    year: "Fintech, Technical co-founder",
    name: "Spendprofile",
    body: "Nigerian bank statements, read properly. Upload the PDF your bank already gave you. Transactions come out structured, and the extraction is checked against the statement's own totals. No bank login. No BVN.",
    tags: ["Statement intelligence", "Reconciliation", "B2C + B2B API"],
    href: "https://spendprofile.app",
    label: "spendprofile.app",
    logo: { src: "/images/logos/spendprofile.svg", width: 512, height: 512 },
    image: {
      src: "/images/products/spendprofile-960.jpg",
      webp: "/images/products/spendprofile-480.webp 480w, /images/products/spendprofile-960.webp 960w",
      alt: "Spendprofile home page, showing the four steps from PDF to proof",
      width: 960,
      height: 600,
    },
  },
  {
    num: "02",
    year: "Marketplace, Founder",
    name: "Bidoro",
    body: "A trust-first peer-to-peer marketplace for local commerce. Verified sellers, buyer protection, and payments through a licensed partner, because \"just send the money\" is not a product. ₦3m grant from the FGC Idoani Alumni Association, Lagos Chapter.",
    tags: ["Escrow", "Verification", "www.bidoro.africa"],
    href: "https://www.bidoro.africa",
    label: "www.bidoro.africa",
    logo: { src: "/images/logos/bidoro.png", width: 250, height: 250 },
    image: {
      src: "/images/products/bidoro-960.jpg",
      webp: "/images/products/bidoro-480.webp 480w, /images/products/bidoro-960.webp 960w",
      alt: "Bidoro home page",
      width: 960,
      height: 600,
    },
  },
  {
    num: "03",
    year: "Local commerce, Technical co-founder",
    name: "Ojarun",
    body: "The market, at your door. Agents source fresh food and household items from local markets, check quality, and riders deliver. Built for how Nigerians actually shop, not for a catalogue that pretends the market is a supermarket.",
    tags: ["Agents", "Sourcing", "Delivery"],
    href: "https://ojarun.com",
    label: "ojarun.com",
    logo: { src: "/images/logos/ojarun.png", width: 140, height: 140 },
    image: {
      src: "/images/products/ojarun-960.jpg",
      webp: "/images/products/ojarun-480.webp 480w, /images/products/ojarun-960.webp 960w",
      alt: "Ojarun home page",
      width: 960,
      height: 600,
    },
  },
];

export const openSource = [
  {
    num: "01",
    year: "Self-hosted AI assistant, Co-builder",
    name: "Funke",
    body: "A personal assistant that runs on your own computer. Chat or talk to it, keep your calendar, reminders and follow-ups in one place, and draft posts for LinkedIn, X and Bluesky. Nothing is posted until you approve the exact final text. Built with Yusuf Ibrahim, on top of Zack Guerrand's open-source <a href=\"https://github.com/zackfounder/social-media-automation-agent\" target=\"_blank\" rel=\"noreferrer\">social-media-automation-agent</a>.",
    tags: ["Open source", "MIT license", "Self-hosted"],
    href: "https://github.com/davidyayaochuko/vaforyou",
    label: "View Funke on GitHub",
    also: {
      label: "Read the launch post",
      href: "https://www.linkedin.com/posts/davidochukoyaya_opensource-virtualassistant-selfhosted-share-7520822221980729344-6Pi2/",
    },
    image: {
      src: "/images/open-source/funke-960.jpg",
      webp: "/images/open-source/funke-480.webp 480w, /images/open-source/funke-960.webp 960w",
      alt: "Funke home screen, with sample data",
      width: 960,
      height: 600,
    },
  },
];

export const teaching = [
  {
    num: "01",
    year: "Mentor, Cloud and DevOps",
    name: "Thrive Africa",
    body: "Tuition-free career acceleration across Africa. I mentor students through cloud computing and DevOps, consoles, cost guardrails, and the habit of deleting what you created.",
    href: "https://www.thriveafrica.co/",
    label: "thriveafrica.co",
    logo: { src: "/images/logos/thrive-africa.png", width: 522, height: 172 },
  },
  {
    num: "02",
    year: "Teaching tool, Thrive Africa",
    name: "AWS Cloud Practitioner quiz",
    body: "Practice exams with immediate feedback for the cohorts I teach. Built so a student can find the gap before exam day, not after.",
    href: "https://aws-cloud-practitioner-quiz.netlify.app",
    label: "aws-cloud-practitioner-quiz.netlify.app",
    image: {
      src: "/images/teaching/aws-quiz-960.jpg",
      webp: "/images/teaching/aws-quiz-480.webp 480w, /images/teaching/aws-quiz-960.webp 960w",
      alt: "AWS Cloud Practitioner quiz home page",
      width: 960,
      height: 600,
    },
  },
];

export const community = [
  {
    num: "01",
    year: "Community I built",
    name: "The Dev Guide 99",
    body: "Grow. Build. Get unstuck. Not one guide, people guiding each other. A home for builders who need a room, not another lonely tutorial tab.",
    href: "https://thedevguide99.com/",
    label: "thedevguide99.com",
    logo: { src: "/images/logos/dev-guide-99.png", width: 580, height: 80 },
  },
  {
    num: "02",
    year: "Pioneering team, Lead mentor, since 2023",
    name: "MEQuest",
    body: "A mentorship community built on collaboration, access, respect, and empowerment. I helped shape the cloud and DevOps path, curriculum, cohorts, and the handoff from learner to mentor.",
    href: "https://learn.mequest.org/",
    label: "learn.mequest.org",
    logo: { src: "/images/logos/mequest.png", width: 800, height: 183 },
  },
  {
    num: "03",
    year: "Community member, former cloud computing tutor",
    name: "RhemaPath Pathway College",
    body: "A training community for people building careers in tech. I joined as a cloud computing tutor in January 2026, and in March 2026 I was the guest on their live session, How to access international remote opportunities. I am still an active member of the community.",
    href: "https://www.rhemapath.com/",
    label: "rhemapath.com",
    also: [
      {
        label: "Meet the tutor",
        href: "https://www.linkedin.com/posts/rpc-meetourtutor-cloudcomputing-share-7419805586827038720-wjgQ/",
      },
      {
        label: "Live session",
        href: "https://www.linkedin.com/posts/rpclive-remotejobs-workfromanywhere-share-7440797684304789504-qm1A/",
      },
    ],
    logo: { src: "/images/logos/rhemapath.png", width: 512, height: 331 },
  },
  {
    num: "04",
    year: "Member and guest speaker",
    name: "Classic Minds Community",
    body: "A community built around intellectual development, personal excellence and continuous growth. In December 2026 I spoke to members on Intention to Action: Your 2027 Execution Blueprint.",
  },
];

export const timeline = [
  {
    year: "2026 - now",
    title: "Chief Technology Officer, Netan Technologies",
    where: "Technology direction, engineering delivery, and the platforms under Spendprofile, Bidoro, and Ojarun.",
  },
  {
    year: "2021 - 2026",
    title: "Senior DevOps / Site Reliability Engineer, Netan",
    where: "Production SaaS across AWS, Azure, and GCP. Hybrid on-prem and Azure that cut infrastructure cost by about half. Terraform that cut manual provisioning by roughly two thirds. 99.9% uptime with zero-trust, micro-segmentation, and key vaults. CI/CD with GitHub Actions, Jenkins, and Argo CD.",
  },
  {
    year: "2025 - now",
    title: "Founder, Bidoro",
    where: "A trust-first marketplace. Verified sellers, held payments, and the work of making a trade safe for strangers.",
  },
  {
    year: "2024 - now",
    title: "Co-founder, Spendprofile and Ojarun",
    where: "Architecture, trust and payments, and the unglamorous reliability work that lets a product stay live.",
  },
  {
    year: "2024",
    title: "Solutions Architect, Eco-Clouds",
    where: "Short engagement moving production systems onto Alibaba, Huawei, and Tencent Cloud for clients expanding into APAC.",
  },
  {
    year: "2023 - 2024",
    title: "Data engineering tutor & DevOps, Data2Bots",
    where: "Cohorts on Airflow, dbt, Spark, and Kafka, plus the pipelines those classes sat on.",
  },
  {
    year: "2023 - now",
    title: "Lead mentor, MEQuest",
    where: "Pioneering team. Cloud and DevOps training, mentor playbooks, and the loop from learner to mentor.",
  },
  {
    year: "2017 - 2021",
    title: "IT Support, Nestlé",
    where: "Manufacturing site in Ogun State. Uptime, access, and translating incidents into plain language.",
  },
];

export const essays = [
  {
    slug: "no-bank-login",
    topic: "Products",
    kicker: "Spendprofile",
    title: "Why Spendprofile does not connect to your bank",
    dek: "Anyone can OCR a PDF. The product is knowing when the number is incomplete, and never asking for a bank login or BVN to get there.",
    homeDek: "The permission surface is a file you already have. That constraint is the product.",
    date: "16 October 2026",
    dateISO: "2026-10-16",
    alsoOnMedium: "https://medium.com/@davidyayaochuko/why-does-spendprofile-not-connect-to-your-bank-c9bfd581c4b4",
    body: [
      { p: "Most products that promise to \"read your money\" start the same way. Connect your bank. Share a credential, or hand an aggregator a token, and hope the person on the other side of the screen trusts you enough to click allow." },
      { p: "We built <a href=\"https://spendprofile.app\">Spendprofile</a> the other way. You export the PDF your Nigerian bank already gave you. You upload it. We turn the pages into transactions, categories, and a picture of cash flow. Then we check our own work against the statement's printed totals." },
      { p: "That last step is the product. Anyone can OCR a PDF. A confidently wrong number is worse than an incomplete one. If the extraction does not reconcile, we say so. We do not dress a gap up as insight." },
      { h: "The permission surface" },
      { p: "No bank login. No BVN. The only thing we ask for is a file the user already holds, the same file they would email to a consulate, a lender, or a landlord. That is a smaller promise, and it is one we can keep." },
      { p: "It also made the engineering harder. Nigerian banks do not share a format. Fourteen of them parse through dedicated work, not a slogan that we support \"any statement.\" When a format is unsupported, the honest outcome is unsupported, not a guess." },
      { h: "Why this is a CTO decision" },
      { p: "Open banking is a real path. It is also a licence, a sponsor, a recurring cost, and a sentence you must be able to defend in public. We are not there, and we do not pretend we are. The commercial story for businesses that would send us their customers' statements stays closed until the data-protection registration that role requires is done." },
      { p: "Until then, the consumer product does one job well: help someone read the statement before someone else judges them by it." },
    ],
  },
  {
    slug: "trust-is-the-product",
    topic: "Products",
    kicker: "Bidoro",
    title: "Trust is the product",
    dek: "A marketplace in Nigeria fails at the moment money moves. Verification, escrow, and a licensed payment partner are the product.",
    homeDek: "Bidoro is not a catalogue with a pay button. The hard part is what happens when a stranger sends money.",
    date: "16 October 2026",
    dateISO: "2026-10-16",
    body: [
      { p: "People already trade on WhatsApp. They already send photos of goods and account numbers in the same chat. The failure is not discovery. The failure is the moment money moves and nobody can unwind it." },
      { p: "<a href=\"https://www.bidoro.africa\">Bidoro</a> exists for that moment. Verified sellers. A conversation tied to an order. Buyer protection. Payments that sit with a licensed partner instead of in a stranger's personal account. Reviews that mean a completed deal, not a drive-by star on a product page." },
      { h: "What I actually own" },
      { p: "As founder I am not decorating a storefront. I am responsible for the architecture that makes those promises enforceable: identity, order state, escrow timing, what an admin can see, and what they must not. A button that says \"protected\" while the ledger does something else is worse than no button." },
      { p: "The same standard shows up next door at <a href=\"https://ojarun.com\">Ojarun</a>. An agent in a real market, a freshness check, a rider, a doorstep. Software is the coordination layer. Trust is still a person who picked the tomatoes." },
      { h: "Why I keep both" },
      { p: "Spendprofile asks whether a number is true. Bidoro asks whether a trade is safe. Ojarun asks whether the market can come to you without you standing in it. Different customers. One job: do not ship a confident lie." },
    ],
  },
  {
    slug: "cleanup-discipline",
    topic: "Teaching",
    kicker: "Teaching, Thrive Africa and MEQuest",
    title: "If you cannot delete it, you should not create it",
    dek: "Budgets, MFA, and teardown are not junior chores. They are how a CTO keeps a cohort, and a company, from a surprise bill.",
    homeDek: "A rule I insist on with every cloud cohort, and the same rule I use as a CTO.",
    date: "16 October 2026",
    dateISO: "2026-10-16",
    body: [
      { p: "I still teach cloud foundations. Not as a second career. Because explaining a thing is how I find out whether I understand it, and because the people coming through <a href=\"https://www.thriveafrica.co/\">Thrive Africa</a> and <a href=\"https://learn.mequest.org/\">MEQuest</a> are often opening a real console for the first time." },
      { p: "The first lab is never \"launch something impressive.\" It is MFA, a budget with an email alert, and a tour of the pages that charge you money. Then we build. Then we tear it down before the session ends." },
      { h: "The rule" },
      { p: "If you cannot delete it, you should not create it. That covers the EC2 instance, the disk you forgot, the public storage bucket, the NAT gateway someone enabled \"just to try.\" It also covers the production habit: every environment needs an owner, a spend ceiling, and a way back." },
      { p: "I learned this the expensive way, the way most of us do, a resource left running, a root account used like a daily login, a pipeline that could deploy and could not roll back cleanly. At Netan the work became hybrid cloud, Terraform, and a platform that had to stay up. The lesson did not get softer when the title changed to CTO. It got stricter." },
      { h: "Why cohorts hear it out loud" },
      { p: "<a href=\"https://thedevguide99.com/\">The Dev Guide 99</a> exists for the same reason the labs do. People do not get unstuck from a PDF. They get unstuck when someone who has already broken production will sit with the diagram and say what to delete first." },
    ],
  },
];

export const mediumPosts = [
  {
    topic: "Products",
    title: "2026: the year I stopped only keeping systems up and started building ones people trust",
    dek: "Five lessons from becoming CTO and founder: reliability is a product feature, people fear the money moment, and AI is useful only after a check.",
    date: "22 December 2026",
    dateISO: "2026-12-22",
    href: "https://medium.com/@davidyayaochuko/2026-the-year-i-stopped-only-keeping-systems-up-and-started-building-ones-people-trust-3922e6c36ada",
    source: "Medium",
  },
  {
    topic: "Products",
    title: "Stage one of Bidoro: what I learned",
    dek: "People hesitate less about selling than about being paid. Stage one was about taking that money worry off the table.",
    date: "12 December 2026",
    dateISO: "2026-12-12",
    href: "https://medium.com/@davidyayaochuko/stage-one-of-bidoro-what-i-learned-caf7591c12ae",
    source: "Medium",
  },
  {
    topic: "Products",
    title: "The grant is not the win. It is proof that we should keep going.",
    dek: "The ₦3 million grant from FGC Idoani Alumni Association, Lagos Chapter is not arrival. It raises the standard and tells us to keep going.",
    date: "13 August 2026",
    dateISO: "2026-08-13",
    href: "https://medium.com/@davidyayaochuko/the-grant-is-not-the-win-it-is-proof-we-should-keep-going-f2e355f2f16d",
    source: "Medium",
  },
  {
    topic: "Products",
    title: "Why We're Building Trust as Infrastructure: The Bidoro Story",
    dek: "After a friend lost money on a laptop that never arrived, we started Bidoro so trust is the foundation, not a badge bolted on later.",
    date: "7 May 2026",
    dateISO: "2026-05-07",
    href: "https://medium.com/@davidyayaochuko/why-were-building-trust-as-infrastructure-the-bidoro-story-dbf4bd7142ef",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "Writing Your First GitHub Actions Workflow (Step-by-Step)",
    dek: "A beginner walkthrough of a first GitHub Actions workflow: what a workflow is, then a file that runs when you push to main.",
    date: "9 July 2025",
    dateISO: "2025-07-09",
    href: "https://medium.com/@davidyayaochuko/writing-your-first-github-actions-workflow-step-by-step-7f38321cdc75",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "What is DevOps?",
    dek: "DevOps in plain language: development and operations on one path from code to customers, with CI/CD, infrastructure as code, monitoring, and containers.",
    date: "7 July 2025",
    dateISO: "2025-07-07",
    href: "https://medium.com/@davidyayaochuko/what-is-devops-2efa00808197",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "Automate Your Life Like a DevOps Engineer: 5 Hacks That Actually Work",
    dek: "Five ways I apply a DevOps habit to ordinary life: script the boring work, ship small weekly updates, treat the laptop like infrastructure, monitor habits, and ask for feedback.",
    date: "10 June 2025",
    dateISO: "2025-06-10",
    href: "https://medium.com/@davidyayaochuko/automate-your-life-like-a-devops-engineer-5-hacks-that-actually-work-0c96fafd9643",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "10 FREE Resources to Learn DevOps in 2025",
    dek: "Ten free resources I use for DevOps, from FreeCodeCamp and TechWorld with Nana to roadmap.sh, Learn Git Branching, and browser labs.",
    date: "10 June 2025",
    dateISO: "2025-06-10",
    href: "https://medium.com/@davidyayaochuko/10-free-resources-to-learn-devops-in-2025-c2723911263b",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "Docker in Action: Deploying Your First React App to AWS with Fargate",
    dek: "How I containerize a React app with Docker, push it to ECR, and run it on AWS Fargate so it is live on the internet.",
    date: "7 June 2025",
    dateISO: "2025-06-07",
    href: "https://medium.com/@davidyayaochuko/docker-in-action-deploying-your-first-react-app-to-aws-with-fargate-fcbc4ac7ef41",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "From IT support to senior DevOps engineer",
    dek: "The long version of the path: Nestlé floors, unpaid startup nights, and the failures that actually taught the tools.",
    date: "21 March 2025",
    dateISO: "2025-03-21",
    href: "https://medium.com/@davidyayaochuko/from-it-support-to-senior-devops-engineer-my-8-year-journey-in-tech-6683139e637a",
    source: "Medium",
  },
  {
    topic: "DevOps",
    title: "Understanding zero-trust security in DevOps",
    dek: "Never trust, always verify, identity, least privilege, and what that means once the perimeter is gone.",
    date: "3 December 2024",
    dateISO: "2024-12-03",
    href: "https://medium.com/@davidyayaochuko/understanding-zero-trust-security-in-devops-087e7b993982",
    source: "Medium",
  },
];

export const publications = [
  {
    title: "Who pays first? The Lagos engineer tackling Africa's online shopping trust problem, starting with Nigeria",
    outlet: "Vanguard",
    logo: { src: "/images/logos/vanguard.svg", width: 546, height: 118 },
    image: {
      src: "/images/press/vanguard-who-pays-first-960.jpg",
      webp: "/images/press/vanguard-who-pays-first-480.webp 480w, /images/press/vanguard-who-pays-first-960.webp 960w",
      alt: "Title card for the Vanguard feature on David Ochuko Yaya, Who pays first?",
      width: 960,
      height: 600,
    },
    type: "Feature",
    date: "23 December 2026",
    dateISO: "2026-12-23",
    href: "https://www.vanguardngr.com/2026/12/who-pays-first-the-lagos-engineer-tackling-africas-online-shopping-trust-problem-starting-with-nigeria/",
    featured: true,
  },
  {
    title: "Africa's honest online traders are paying for other people's dishonesty. We can change that, one city at a time",
    outlet: "Nigerian Tribune",
    logo: { src: "/images/logos/nigerian-tribune.png", width: 300, height: 83, blend: true },
    image: {
      src: "/images/press/tribune-960.jpg",
      webp: "/images/press/tribune-480.webp 480w, /images/press/tribune-960.webp 960w",
      alt: "Title card for David Ochuko Yaya's opinion piece in Nigerian Tribune, with his portrait",
      width: 960,
      height: 600,
    },
    type: "Opinion",
    date: "23 December 2026",
    dateISO: "2026-12-23",
    href: "https://tribuneonlineng.com/africas-honest-online-traders-are-paying-for-other-peoples-dishonesty-we-can-change-that-one-city-at-a-time/",
    featured: true,
  },
  {
    title: "Bidoro is using AI to build trust infrastructure for African online commerce, starting with Nigeria",
    outlet: "Business Report",
    type: "Feature",
    date: "23 December 2026",
    dateISO: "2026-12-23",
    href: "https://www.businessreport.com.ng/2026/12/bidoro-is-using-ai-to-build-trust.html",
    featured: false,
  },
  {
    title: "How Nigerian brand Bidoro is using AI to build trust infrastructure for African online commerce, starting with Nigeria",
    outlet: "Business247",
    type: "Feature",
    date: "23 December 2026",
    dateISO: "2026-12-23",
    href: "https://www.business247.com.ng/2026/12/how-nigerian-brand-bidoro-is-using-ai.html",
    featured: false,
  },
  {
    title: "From Lagos, a different idea for West African fintech: understand people's money without asking for their bank login",
    outlet: "Ghana News24",
    type: "Feature",
    date: "23 December 2026",
    dateISO: "2026-12-23",
    href: "https://www.ghananews24.com.ng/2026/12/from-lagos-different-idea-for-west.html",
    featured: false,
  },
  {
    title: "Seven things to check in your bank statement before a visa officer, lender or landlord sees it",
    outlet: "Daily News",
    logo: { src: "/images/logos/daily-news.png", width: 229, height: 192, tall: true, blend: true },
    type: "Guide",
    date: "23 December 2026",
    dateISO: "2026-12-23",
    href: "https://www.dailynews.com.ng/2026/12/david-ochuko-yaya-seven-things-to-check.html",
    featured: false,
    also: {
      label: "Also on Kenya News",
      href: "https://www.kenyanews.com.ng/2026/12/david-ochuko-yaya-highlights-seven.html",
    },
  },
];

export const social = [
  { href: "https://www.linkedin.com/in/davidochukoyaya/", label: "LinkedIn" },
  { href: "https://github.com/davidyayaochuko", label: "GitHub" },
  { href: "https://x.com/_Ogheneochuko", label: "X" },
  { href: "https://medium.com/@davidyayaochuko", label: "Medium" },
  { href: "https://spendprofile.app", label: "Spendprofile" },
  { href: "https://www.bidoro.africa", label: "Bidoro" },
  { href: "https://ojarun.com", label: "Ojarun" },
];

export function writingItems() {
  const local = essays.map((essay) => ({
    topic: essay.topic,
    title: essay.title,
    dek: essay.dek,
    date: essay.date,
    dateISO: essay.dateISO,
    href: `/writing/${essay.slug}`,
    source: "",
    local: true,
  }));
  return [...local, ...mediumPosts].sort((a, b) => b.dateISO.localeCompare(a.dateISO) || a.title.localeCompare(b.title));
}

export function homeWriting() {
  const newestMedium = [...mediumPosts]
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO))
    .slice(0, 2)
    .map((entry) => ({
      title: entry.title,
      dek: entry.dek,
      date: entry.date,
      dateISO: entry.dateISO,
      href: entry.href,
      source: entry.source,
    }));
  const siteEssays = essays.map((essay) => ({
    title: essay.title,
    dek: essay.homeDek,
    date: essay.date,
    dateISO: essay.dateISO,
    href: `/writing/${essay.slug}`,
    source: "",
  }));
  return [...newestMedium, ...siteEssays].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

export function sortedPublications() {
  return [...publications].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

export function routes() {
  return ["/", "/writing", "/publications", ...essays.map((essay) => `/writing/${essay.slug}`)];
}

// ============================================================
//  PORTFOLIO CONFIGURATION — Your single source of truth
//  Edit ONLY this file to update all content on your website.
//  You never need to touch any other file unless you want to
//  change the design or layout itself.
// ============================================================

export const portfolio = {

  // ----------------------------------------------------------
  // IDENTITY
  // ----------------------------------------------------------
  name: 'Winston Kuriger',

  // Short one-liner shown directly under your name in the hero section.
  tagline: 'Finance Professional | Aspiring CPA | Lifelong Learner',

  // Longer sentence shown below the tagline in the hero section.
  subtitle: 'Bridging sharp analytical thinking with real-world business execution — from mortgage origination and commercial real estate to accounting and business management.',

  // Short badge shown above your name (set to null to hide it).
  heroStatus: 'Always open to a great conversation' as string | null,

  // One-line title shown in the browser tab.
  siteTitle: 'Winston Kuriger — Finance Professional & Aspiring CPA',

  // ----------------------------------------------------------
  // RESUME
  //
  // TODO: Drop your resume PDF into the /public folder named
  //       exactly 'resume.pdf' to activate the download button.
  //       The button appears automatically — no code changes needed.
  //       Path here must match the filename you use in /public.
  // ----------------------------------------------------------
  resume: '/resume.pdf' as string | null,


  // ----------------------------------------------------------
  // CONTACT & SOCIAL
  //
  // Set any value to null to hide that link site-wide.
  // When you're ready to add LinkedIn or GitHub, replace null
  // with your full URL, e.g. 'https://linkedin.com/in/yourname'
  // ----------------------------------------------------------
  email: 'WKuriger97@gmail.com',

  social: {
    github:   'https://github.com/WKuriger' as string | null,
    linkedin: 'https://www.linkedin.com/in/winston-kuriger-797713158/' as string | null,
  },


  // ----------------------------------------------------------
  // NAVIGATION
  // The links shown in the sticky header.
  // ----------------------------------------------------------
  navLinks: [
    { label: 'About',           href: '#about' },
    { label: 'Skills',          href: '#skills' },
    { label: 'Education',       href: '#education' },
    { label: 'Accomplishments', href: '#accomplishments' },
    { label: 'Projects',        href: '#projects' },
    { label: 'Books',           href: '#bookshelf' },
    { label: 'Contact',         href: '#contact' },
  ],


  // ----------------------------------------------------------
  // ABOUT SECTION
  //
  // 'bio' — each string is one paragraph. Add or remove strings.
  //
  // 'photo':
  //   1. Add your photo to the /public folder (e.g. photo.jpg).
  //   2. Change 'photo' below to '/photo.jpg'.
  //   3. Update 'photoAlt' to a brief description.
  //   Leave 'photo' as null to show the initials placeholder.
  //
  // 'statBadge' — floating badge on the photo card.
  //   Set to null to hide it, or set to e.g. { value: '5+', label: 'Years of experience' }
  // ----------------------------------------------------------
  about: {
    bio: [
      "I'm a Columbus, Ohio native (now based in Atlanta, GA) with a B.S. in Business Administration from The Ohio State University, specializing in Finance and Real Estate.",
      "My career has taken me across several facets of the business world — from originating home loans at one of the country's fastest-growing mortgage lenders, to managing commercial properties for a premier real estate development firm, to my current role in business management and accounting.",
      "I'm driven by a love of continuous improvement, and right now I'm channeling that into pursuing my CPA certification. Outside of work, I hold myself to the same high standards — I've completed both a half marathon and a full marathon, and I'm always working toward the next goal.",
    ],
    // Drop a file called avatar.jpg into the /public folder — nothing else to change.
    // If the file doesn't exist yet, a silhouette placeholder is shown automatically.
    photo: '/avatar.jpg' as string | null,
    photoAlt: 'Winston Kuriger',
    statBadge: null as { value: string; label: string } | null,
    // Example: statBadge: { value: '5+', label: 'Years of experience' },
  },


  // ----------------------------------------------------------
  // SKILLS
  //
  // Add any skill: { name: 'Skill Name', category: 'any-label' }
  // The category controls badge color. Categories:
  //   finance, accounting, management, realestate, tools, tech, ops
  // ----------------------------------------------------------
  skills: [
    { name: 'Financial Analysis & Accounting',           category: 'finance'     },
    { name: 'Technical Accounting (FAR, AUD, REG, BAR)', category: 'accounting'  },
    { name: 'Project Management',                        category: 'management'  },
    { name: 'Sales & Client Communication',              category: 'management'  },
    { name: 'Real Estate Fundamentals',                  category: 'realestate'  },
    { name: 'Business Operations',                       category: 'ops'         },
    { name: 'AI Tools & Workflow Automation',            category: 'tech'        },
    { name: 'Microsoft Office Suite (Excel, Word, PowerPoint)', category: 'tools' },
  ],


  // ----------------------------------------------------------
  // EDUCATION & CERTIFICATIONS
  //
  // 'status': 'completed' | 'in-progress'
  // ----------------------------------------------------------
  education: [
    {
      degree:      'B.S. Business Administration',
      field:       'Finance & Real Estate',
      institution: 'The Ohio State University',
      year:        '2020',
      status:      'completed' as 'completed' | 'in-progress',
    },
  ],

  certifications: [
    {
      name:   'CAPM (Certified Associate in Project Management)',
      issuer: 'Project Management Institute',
      year:   '',
      status: 'completed' as 'completed' | 'in-progress',
    },
    {
      name:   'CPA Exam Candidate',
      issuer: 'Currently completing required coursework; targeting exam completion 2027',
      year:   '',
      status: 'in-progress' as 'completed' | 'in-progress',
    },
  ],


  // ----------------------------------------------------------
  // ACCOMPLISHMENTS
  //
  // Each card: icon (emoji), title, description, date.
  // The 'date' field can hold any context string (date, company, location).
  // ----------------------------------------------------------
  accomplishments: [
    {
      icon: '🏆',
      title: 'Top Salesperson — Region',
      description:
        'Earned regional top salesperson recognition as a Mortgage Loan Advisor at Lower.com — a Columbus-based fintech lender ranked among the 30 largest home lenders in the U.S., originating billions in home loans annually. Consistently exceeded production benchmarks in a competitive direct-to-consumer environment.',
      date: 'Lower.com, Columbus, OH',
    },
    {
      icon: '🏢',
      title: 'Property Management Excellence',
      description:
        'Received accolades for contributions as a Property Manager at Steiner + Associates — one of the most respected commercial real estate development firms in the country, with 9+ million square feet of mixed-use development including Easton Town Center. Managed tenant relations, project coordination, and operational workflows across a high-profile property portfolio.',
      date: 'Steiner + Associates, Columbus, OH',
    },
    {
      icon: '🏃',
      title: 'Columbus Half Marathon — 1:42:53',
      description:
        'Completed the Columbus Half Marathon with a finishing time of 1:42:53 — a 7:51/mile average, beating my goal time. The result of three months of focused training built around consistency and discipline.',
      date: 'Columbus, OH — October 2023',
    },
    {
      icon: '🎽',
      title: 'Full Marathon Finisher',
      description:
        'Completed my first full marathon — the culmination of months of structured training. A personal milestone that reflects the same discipline and mental toughness I bring to every professional endeavor.',
      date: 'March 2026',
    },
  ],


  // ----------------------------------------------------------
  // CURRENTLY WORKING ON
  //
  // Set 'link' to null if there's no URL to share yet.
  // Status: 'In Progress', 'Early Stage', 'Beta', 'Launched', 'Paused'
  // ----------------------------------------------------------
  currentProjects: [
    {
      title: 'CPA Exam Preparation',
      description:
        "My primary focus right now. I'm completing the required accounting coursework to become eligible to sit for the CPA exam, with company sponsorship. I'm targeting exam completion in 2027. The CPA designation will open new doors in finance, accounting, and business leadership.",
      link: null as string | null,
      status: 'In Progress',
    },
    {
      title: 'Improving Running Performance',
      description:
        "Running is a relatively new chapter for me, and one I've taken to quickly. With my first full marathon now behind me, the focus shifts to meaningful improvement — I'm targeting a stronger half marathon finish later this year, then returning to the full in 2027 with a goal of going sub-3:30. Building a more structured, sustainable training approach around both.",
      link: null as string | null,
      status: 'In Progress',
    },
  ],


  // ----------------------------------------------------------
  // BOOKSHELF — FALLBACK DATA
  //
  // Shown when the Goodreads RSS feed is unavailable.
  // Update these with real books anytime — they follow the same
  // shape as live feed data: title, author, cover (URL or null),
  // rating (1–5 or null), dateRead (any string or null).
  // ----------------------------------------------------------
  bookshelf: {
    fallbackCurrentlyReading: [] as Array<{
      title: string;
      author: string;
      cover: string | null;
      rating: number | null;
      dateRead: string | null;
    }>,
    fallbackRecentlyRead: [] as Array<{
      title: string;
      author: string;
      cover: string | null;
      rating: number | null;
      dateRead: string | null;
    }>,
  },

} as const;

export type Portfolio = typeof portfolio;

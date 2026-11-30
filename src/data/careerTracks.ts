import {
  CareerTrack,
  Certification,
  InterviewDrill,
  PriorBackground,
  TrackId,
} from '../types';

export const PRIOR_BACKGROUNDS: PriorBackground[] = [
  {
    id: 'service-retail',
    label: 'Customer Service & Hospitality',
    examples: 'Retail lead, call center, restaurant manager, client support',
    superpower: 'De-escalation, triage under pressure, clear user communication',
    primaryTrack: 'support',
    secondaryTrack: 'cloud',
    bridgeReason:
      'Your instinct for diagnosing vague customer problems and calming stressed users translates directly into Tier 1/2 IT Support, Help Desk, and Technical Account roles.',
    firstWeekAction:
      'Complete Tier 1 Hardware & DNS modules, then beat Wave 1 of Packet Router to learn core ports.',
  },
  {
    id: 'finance-ops',
    label: 'Finance, Accounting & Audit',
    examples: 'Bookkeeper, financial analyst, billing specialist, payroll',
    superpower: 'Data reconciliation, anomaly detection, spreadsheet logic',
    primaryTrack: 'data',
    secondaryTrack: 'security',
    bridgeReason:
      'Reconciling ledgers and spotting outliers is the exact mental muscle behind SQL analytics, Data Engineering, and Cloud FinOps.',
    firstWeekAction:
      'Start with Tier 1 Data Representation and jump into Tier 2 SQL & Log Analysis.',
  },
  {
    id: 'compliance-health',
    label: 'Healthcare, Legal & Compliance',
    examples: 'Nurse, paralegal, quality assurance, risk coordinator',
    superpower: 'Strict protocol adherence, risk assessment, audit documentation',
    primaryTrack: 'security',
    secondaryTrack: 'data',
    bridgeReason:
      'Security teams rely heavily on Governance, Risk & Compliance (GRC), access reviews, and incident documentation—areas where you already outperform most junior coders.',
    firstWeekAction:
      'Explore Tier 1 Networking, then defend incoming traffic in Packet Router.',
  },
  {
    id: 'logistics-supply',
    label: 'Operations, Logistics & Supply Chain',
    examples: 'Dispatcher, warehouse lead, project coordinator, operations analyst',
    superpower: 'Bottleneck elimination, scheduling systems, SLA reliability',
    primaryTrack: 'cloud',
    secondaryTrack: 'support',
    bridgeReason:
      'Managing physical supply chains and uptime SLAs maps cleanly to Cloud Infrastructure, Site Reliability, and DevOps automation.',
    firstWeekAction:
      'Run the Cloud Architect Sprint simulation to see how traffic routing mirrors logistics.',
  },
  {
    id: 'teaching-creative',
    label: 'Education, Writing & Design',
    examples: 'Teacher, instructional designer, copywriter, graphic designer',
    superpower: 'Breaking down complex ideas, user empathy, structured curriculum',
    primaryTrack: 'engineering',
    secondaryTrack: 'support',
    bridgeReason:
      'Great software engineers and QA analysts spend most of their time clarifying requirements, designing intuitive flows, and writing maintainable documentation.',
    firstWeekAction:
      'Play Binary & Logic Circuit to demystify how code becomes hardware signals.',
  },
  {
    id: 'trades-hardware',
    label: 'Skilled Trades & Field Technicians',
    examples: 'Electrician, AV installer, mechanic, telecom technician',
    superpower: 'Schematic reading, systematic fault isolation, physical wiring',
    primaryTrack: 'support',
    secondaryTrack: 'cloud',
    bridgeReason:
      'Tracing electrical faults with a multimeter uses the exact same divide-and-conquer logic as Linux server and network outage troubleshooting.',
    firstWeekAction:
      'Launch Outage Responder to apply systematic fault isolation on a live server stack.',
  },
];

/**
 * Date the certification names, versions and links below were last checked
 * against each issuer's official page. Re-check and update this date when
 * editing; exams are renamed and retired regularly.
 */
export const CERTIFICATIONS_CHECKED_ON = '2026-11-30';

const CERT = {
  aPlus: {
    name: 'CompTIA A+',
    issuer: 'CompTIA',
    kind: 'certification',
    url: 'https://www.comptia.org/en/certifications/a/core-1-and-2-v15/',
    note: 'Two exams (Core 1 and Core 2), both from the same version.',
  },
  networkPlus: {
    name: 'CompTIA Network+',
    issuer: 'CompTIA',
    kind: 'certification',
    url: 'https://www.comptia.org/en/certifications/network/',
  },
  googleItSupport: {
    name: 'Google IT Support Professional Certificate',
    issuer: 'Google (on Coursera)',
    kind: 'certification',
    url: 'https://www.coursera.org/professional-certificates/google-it-support',
    note: 'Beginner course series with a certificate. Replaces Microsoft 365 Fundamentals (MS-900), which Microsoft retired on 31 March 2026.',
  },
  awsCloudPractitioner: {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    kind: 'certification',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  awsSolutionsArchitect: {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    kind: 'certification',
    url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
  },
  terraformAssociate: {
    name: 'HashiCorp Certified: Terraform Associate',
    issuer: 'HashiCorp',
    kind: 'certification',
    url: 'https://developer.hashicorp.com/certifications/terraform-associate',
  },
  securityPlus: {
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    kind: 'certification',
    url: 'https://www.comptia.org/en/certifications/security/',
    note: 'A new exam version (V8) was announced for around 17 November 2026. Check which version you are booking.',
  },
  isc2Cc: {
    name: 'ISC2 Certified in Cybersecurity (CC)',
    issuer: 'ISC2',
    kind: 'certification',
    url: 'https://www.isc2.org/certifications/cc',
    note: 'New exam outline from 1 September 2026; use study material written for it. ISC2 closed its free "One Million CC" programme to new enrolments in May 2026.',
  },
  btl1: {
    name: 'Blue Team Level 1 (BTL1)',
    issuer: 'Security Blue Team',
    kind: 'certification',
    url: 'https://www.securityblue.team/why-btl1',
    note: 'Practical, lab-based exam.',
  },
  googleDataAnalytics: {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google (on Coursera)',
    kind: 'certification',
    url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
  },
  dbtFundamentals: {
    name: 'dbt Fundamentals',
    issuer: 'dbt Labs',
    kind: 'course',
    url: 'https://learn.getdbt.com/courses/dbt-fundamentals',
    note: 'A course, not a certification. dbt Labs\' exam is the dbt Analytics Engineering Certification, which is more advanced.',
  },
  azureDataFundamentals: {
    name: 'Microsoft Certified: Azure Data Fundamentals (DP-900)',
    issuer: 'Microsoft',
    kind: 'certification',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/',
  },
  istqbFoundation: {
    name: 'ISTQB Certified Tester Foundation Level (CTFL)',
    issuer: 'ISTQB',
    kind: 'certification',
    url: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0',
  },
  awsDeveloper: {
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    kind: 'certification',
    url: 'https://aws.amazon.com/certification/certified-developer-associate/',
    note: 'New exam version DVA-C03 from 1 December 2026 (DVA-C02 ended 30 November 2026). Use study material for DVA-C03.',
  },
  githubFoundations: {
    name: 'GitHub Foundations',
    issuer: 'GitHub',
    kind: 'certification',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/github-foundations',
  },
} satisfies Record<string, Certification>;

export const CAREER_TRACKS: Record<TrackId, CareerTrack> = {
  support: {
    id: 'support',
    name: 'IT Support & Systems Admin',
    tagline: 'Master hardware, OS troubleshooting, identity, and fleet networks.',
    studyEstimate: '3–6 months of study (rough estimate)',
    entryRoles: ['IT Support Specialist', 'Help Desk Analyst', 'Desktop Engineer'],
    advancedRoles: ['Systems Administrator', 'Infrastructure Engineer', 'IT Manager'],
    transferableStrengths: [
      'Calm triage under live user pressure',
      'Systematic root-cause isolation',
      'Translating technical fixes into plain language',
    ],
    certifications: [
      CERT.aPlus,
      CERT.networkPlus,
      CERT.googleItSupport,
    ],
    keyTools: ['Linux CLI', 'Active Directory / Entra ID', 'DNS & DHCP', 'Bash / PowerShell'],
    recommendedGame: 'outage-responder',
  },
  cloud: {
    id: 'cloud',
    name: 'Cloud & DevOps Engineering',
    tagline: 'Design resilient infrastructure, containers, and automated pipelines.',
    studyEstimate: '6–10 months of study (rough estimate)',
    entryRoles: ['Junior Cloud Support', 'Build & Release Analyst', 'NOC Engineer'],
    advancedRoles: ['Cloud Architect', 'Site Reliability Engineer', 'Platform Engineer'],
    transferableStrengths: [
      'Capacity planning and SLA trade-offs',
      'Process automation and repeatability',
      'Cross-team incident coordination',
    ],
    certifications: [
      CERT.awsCloudPractitioner,
      CERT.awsSolutionsArchitect,
      CERT.terraformAssociate,
    ],
    keyTools: ['Docker & Containers', 'Terraform (IaC)', 'CI/CD Pipelines', 'Load Balancers & CDN'],
    recommendedGame: 'cloud-architect',
  },
  security: {
    id: 'security',
    name: 'Cybersecurity & GRC',
    tagline: 'Protect networks, audit access controls, and contain live threats.',
    studyEstimate: '6–9 months of study (rough estimate)',
    entryRoles: ['SOC Analyst Tier 1', 'Security Compliance Analyst', 'IAM Specialist'],
    advancedRoles: ['Incident Commander', 'Security Architect', 'Penetration Tester'],
    transferableStrengths: [
      'Policy rigor and regulatory documentation',
      'Pattern recognition for anomalous activity',
      'Evidence preservation and chain of custody',
    ],
    certifications: [
      CERT.securityPlus,
      CERT.isc2Cc,
      CERT.btl1,
    ],
    keyTools: ['Firewalls & Packet Inspection', 'SIEM Log Queries', 'IAM & Zero Trust', 'TLS / PKI'],
    recommendedGame: 'packet-router',
  },
  data: {
    id: 'data',
    name: 'Data & Analytics Engineering',
    tagline: 'Turn raw operational records into clean pipelines and decisions.',
    studyEstimate: '5–8 months of study (rough estimate)',
    entryRoles: ['Junior Data Analyst', 'BI Operations Specialist', 'Reporting Engineer'],
    advancedRoles: ['Analytics Engineer', 'Data Platform Architect', 'ML Ops Engineer'],
    transferableStrengths: [
      'Reconciling inconsistent spreadsheets and sources',
      'Quantifying business KPIs and variance',
      'Spotting bad assumptions before executive sign-off',
    ],
    certifications: [
      CERT.googleDataAnalytics,
      CERT.dbtFundamentals,
      CERT.azureDataFundamentals,
    ],
    keyTools: ['SQL Joins & Window Functions', 'Python (Pandas)', 'Data Modeling', 'Query Optimization'],
    recommendedGame: 'binary-circuit',
  },
  engineering: {
    id: 'engineering',
    name: 'Software & QA Engineering',
    tagline: 'Build reliable web applications, APIs, and automated test suites.',
    studyEstimate: '6–12 months of study (rough estimate)',
    entryRoles: ['QA Automation Engineer', 'Junior Frontend Developer', 'Support Engineer'],
    advancedRoles: ['Full-Stack Engineer', 'Staff Systems Engineer', 'Engineering Lead'],
    transferableStrengths: [
      'Breaking ambiguous workflows into clear steps',
      'Advocating for end-user clarity',
      'Iterative testing and structured feedback',
    ],
    certifications: [
      CERT.istqbFoundation,
      CERT.awsDeveloper,
      CERT.githubFoundations,
    ],
    keyTools: ['TypeScript / Python', 'Git Version Control', 'REST APIs & HTTP', 'Automated Testing'],
    recommendedGame: 'outage-responder',
  },
};

export const INTERVIEW_DRILLS: InterviewDrill[] = [
  {
    id: 'drill-support-1',
    track: 'support',
    level: 'Entry',
    prompt: 'A remote employee says: "The internet is down—I cannot open our internal billing dashboard." What is your first diagnostic step?',
    context: 'Evaluates structured troubleshooting (OSI bottom-up / divide-and-conquer) instead of random guessing.',
    options: [
      {
        label: 'Immediately tell them to wipe their laptop and reinstall the operating system.',
        isStrong: false,
        feedback: 'Too destructive for step one. Always isolate scope before taking drastic action.',
      },
      {
        label: 'Verify scope: check if other websites load, ping the gateway or test DNS resolution, and verify VPN connection status.',
        isStrong: true,
        feedback: 'Strong answer. Separating "local Wi-Fi down" vs "DNS broken" vs "internal VPN/server down" cuts resolution time dramatically.',
      },
      {
        label: 'Escalate the ticket straight to the database engineering team without asking questions.',
        isStrong: false,
        feedback: 'Escalating without basic scope checks slows down engineering teams and misses the root cause.',
      },
    ],
    takeaway: 'In every IT interview, narrate your isolation steps: Local device → Network/DNS → VPN → Remote Service.',
  },
  {
    id: 'drill-security-1',
    track: 'security',
    level: 'Entry',
    prompt: 'You spot 400 failed SSH login attempts (Port 22) from an unfamiliar external IP in 3 minutes. What do you recommend?',
    context: 'Tests basic threat triage, network hardening, and incident containment.',
    options: [
      {
        label: 'Block the offending IP at the firewall, confirm SSH is restricted to VPN/bastion hosts with key-based auth, and check logs for any successful login.',
        isStrong: true,
        feedback: 'Complete response: immediate containment, verifying whether breach occurred, and long-term attack-surface reduction.',
      },
      {
        label: 'Ignore it because failed logins mean the password worked.',
        isStrong: false,
        feedback: 'Exposing Port 22 to the public internet invites brute-force and credential stuffing attacks.',
      },
      {
        label: 'Shut down the entire production database server for 24 hours.',
        isStrong: false,
        feedback: 'Causes an unnecessary business outage before confirming whether the server was even compromised.',
      },
    ],
    takeaway: 'Good security answers balance three phases: Confirm impact, Contain exposure, Harden the entry point.',
  },
  {
    id: 'drill-cloud-1',
    track: 'cloud',
    level: 'Mid-Level',
    prompt: 'Your single-server web app crashes every time a marketing email sends 20,000 users at once. How do you redesign it?',
    context: 'Assesses understanding of single points of failure, caching, and horizontal scaling.',
    options: [
      {
        label: 'Add a CDN for static assets, put a Multi-AZ Load Balancer in front of auto-scaling app instances, and introduce a Redis cache before the database.',
        isStrong: true,
        feedback: 'Textbook resilient architecture. Caching absorbs read spikes while horizontal scaling handles concurrent requests.',
      },
      {
        label: 'Tell marketing to stop sending emails during business hours.',
        isStrong: false,
        feedback: 'IT exists to enable business growth safely, not block normal revenue campaigns.',
      },
      {
        label: 'Turn off HTTPS encryption to save CPU cycles.',
        isStrong: false,
        feedback: 'Disabling TLS exposes user credentials and breaks modern browser trust.',
      },
    ],
    takeaway: 'Pair every scaling fix with what bottleneck it removes: CDN (bandwidth), Load Balancer (compute), Cache (database reads).',
  },
  {
    id: 'drill-bridge-1',
    track: 'engineering',
    level: 'Entry',
    prompt: 'Hiring Manager: "You spent 6 years outside IT—why should we bet on you over a recent CS graduate?"',
    context: 'Evaluates how well you frame transferable non-IT experience as an operational asset.',
    options: [
      {
        label: 'Honestly, I have no relevant skills yet, I am just hoping someone gives me a chance to learn from scratch.',
        isStrong: false,
        feedback: 'Undersells real professional maturity. Companies value reliability, communication, and domain judgment.',
      },
      {
        label: 'My prior role trained me to stay calm during live escalations, document repeatable processes, and bridge user needs—and I have backed that up by building working troubleshooting and lab projects.',
        isStrong: true,
        feedback: 'Ideal framing: pairs proven workplace reliability with tangible technical proof.',
      },
      {
        label: 'Because IT jobs seem easier and pay more than my old industry.',
        isStrong: false,
        feedback: 'Signals low curiosity about the craft itself.',
      },
    ],
    takeaway: 'Lead with Transferable Superpower + Concrete Technical Proof (labs, builds, incident drills).',
  },
  {
    id: 'drill-data-1',
    track: 'data',
    level: 'Entry',
    prompt: 'Two executive dashboards show different monthly revenue totals from the same order table. How do you investigate?',
    context: 'Evaluates SQL reconciliation, join hygiene, and analytical rigor.',
    options: [
      {
        label: 'Pick whichever dashboard looks higher and send it to finance.',
        isStrong: false,
        feedback: 'Guessing undermines stakeholder trust in analytics teams.',
      },
      {
        label: 'Inspect the underlying SQL queries for date timezone mismatches, duplicate many-to-many JOIN rows, and cancelled-order filters.',
        isStrong: true,
        feedback: 'Spot on: duplicate JOINs and inconsistent status/timezone filters cause most reporting discrepancies.',
      },
      {
        label: 'Drop the database table and rebuild it manually in Excel.',
        isStrong: false,
        feedback: 'Destructive and unrepeatable.',
      },
    ],
    takeaway: 'Always trace metric variance from Grain (joins) -> Filters (status/refunds) -> Timezone boundaries.',
  },
  {
    id: 'drill-sre-2',
    track: 'support',
    level: 'Mid-Level',
    prompt: 'After you fix a recurring 3 AM service crash by restarting the server, what should you do next?',
    context: 'Tests transition from reactive ticket closing to proactive operational engineering.',
    options: [
      {
        label: 'Document the root cause in a runbook, add automated health-check alerts, and file a ticket to fix the memory leak or disk rotation.',
        isStrong: true,
        feedback: 'Proactive engineering mindset: turns a manual 3 AM wake-up into permanent reliability.',
      },
      {
        label: 'Set an alarm for 2:55 AM every night to restart it manually.',
        isStrong: false,
        feedback: 'Manual toil does not scale and hides underlying defects.',
      },
      {
        label: 'Turn off monitoring alerts so nobody gets paged.',
        isStrong: false,
        feedback: 'Hiding outages causes silent customer churn.',
      },
    ],
    takeaway: 'Every manual fix is an opportunity for documentation, monitoring, and automation.',
  },
];

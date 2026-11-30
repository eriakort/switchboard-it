import {
  CareerTrack,
  Certification,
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

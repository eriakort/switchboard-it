import {CapstoneProject} from '../types';

/**
 * Portfolio projects, three per track: starter → core → stretch.
 *
 * Every milestone names the evidence the learner walks away with (something an
 * employer can open and look at) and the roadmap modules that teach it.
 * Résumé lines are templates: [brackets] must be replaced with the learner's
 * own real results, and the UI only lets them copy it once every milestone is done.
 */
export const CAPSTONE_PROJECTS: CapstoneProject[] = [
  // ───────────────────────── IT Support ─────────────────────────
  {
    id: 'support-starter-helpdesk-log',
    track: 'support',
    level: 'starter',
    title: 'Personal Help-Desk Log',
    estimatedHours: '2–4 hrs',
    summary:
      'Handle real tech problems from your own devices, family or friends the way a help desk would: as tickets with priority, steps tried and a resolution.',
    stackTags: ['Ticketing', 'Troubleshooting', 'User Communication'],
    milestones: [
      {
        id: 'log-tickets',
        task: 'Log five real support requests as tickets: symptom, who is affected, priority and the time reported.',
        evidence: 'A ticket list (a spreadsheet or GitHub Issues) with five entries.',
        moduleIds: ['t0-troubleshooting-mindset', 't1-helpdesk-tickets'],
      },
      {
        id: 'resolve-tickets',
        task: 'Work each ticket using the troubleshooting steps, writing down what you tried in order and the result.',
        evidence: 'Every ticket has a step-by-step resolution or escalation note.',
        moduleIds: ['t0-troubleshooting-mindset', 't0-first-click-network', 't0-hardware-anatomy', 't1-helpdesk-tickets'],
      },
      {
        id: 'user-guide',
        task: 'Write a one-page how-to for the most common problem, aimed at someone non-technical.',
        evidence: 'A how-to document with screenshots, linked from your portfolio README.',
        moduleIds: ['t0-os-files-permissions'],
      },
    ],
    resumeTemplate:
      'Logged and resolved [number] real support requests using structured triage, and wrote a plain-language guide for the most common issue ([issue]).',
    safetyNote:
      'Remove names, emails, passwords and anything personal about the people you helped before publishing.',
  },
  {
    id: 'cap-support',
    track: 'support',
    level: 'core',
    title: 'Home Lab & Troubleshooting Runbook',
    estimatedHours: '6–8 hrs',
    summary:
      'Set up a Linux virtual machine with proper user permissions, break and fix name resolution on purpose, and publish your runbook on GitHub.',
    stackTags: ['Linux VM', 'DNS & DHCP', 'User Permissions', 'Markdown Runbooks'],
    milestones: [
      {
        id: 'vm-users',
        task: 'Install a Linux server in a virtual machine and create a non-root user with sudo rights.',
        evidence: 'Screenshot or terminal output showing the new user and its groups (`id username`).',
        moduleIds: ['t0-os-files-permissions', 't1-os-filesystem', 't2-identity-accounts'],
      },
      {
        id: 'dns-break-fix',
        task: 'Break local name resolution on purpose (for example a wrong /etc/hosts entry) and diagnose it with dig, ping and ss.',
        evidence: 'Before/after terminal output and a short explanation of the cause.',
        moduleIds: ['t1-internet-dns', 't2-linux-cli'],
      },
      {
        id: 'runbook-repo',
        task: 'Publish a runbook with three incidents: symptom, diagnosis commands, fix and prevention.',
        evidence: 'A public GitHub repository with the runbook in Markdown.',
        moduleIds: ['t0-troubleshooting-mindset', 't2-linux-cli'],
      },
    ],
    resumeTemplate:
      'Built a Linux home lab with least-privilege user accounts and documented [number] troubleshooting runbooks covering [DNS / service / storage] failures.',
  },
  {
    id: 'support-stretch-onboarding',
    track: 'support',
    level: 'stretch',
    title: 'Scripted User Onboarding & Offboarding',
    estimatedHours: '8–12 hrs',
    summary:
      'Automate a task every IT team does: creating and removing user accounts consistently, with a log of every change.',
    stackTags: ['Bash or PowerShell', 'User & Group Management', 'Audit Logging'],
    milestones: [
      {
        id: 'onboard-script',
        task: 'Write a script that creates a user, adds them to the right groups and sets up their home folder.',
        evidence: 'The script in GitHub plus sample output from a test run in your lab VM.',
        moduleIds: ['t0-os-files-permissions', 't2-linux-cli', 't2-identity-accounts'],
      },
      {
        id: 'offboard-script',
        task: 'Write the reverse: disable the account, remove group access and archive their files.',
        evidence: 'The offboarding script and a test run showing the account can no longer log in.',
        moduleIds: ['t2-linux-cli', 't3-iam-tls', 't2-identity-accounts', 't3-backup-recovery'],
      },
      {
        id: 'audit-log',
        task: 'Make both scripts write who/what/when to a log file and handle mistakes (user already exists, typo in name).',
        evidence: 'Log file excerpt and README describing the error cases you handled.',
        moduleIds: ['t2-linux-cli', 't4-observability-sre'],
      },
    ],
    resumeTemplate:
      'Automated user onboarding and offboarding with [Bash/PowerShell] scripts that handle [number] error cases and keep an audit log of every account change.',
    safetyNote: 'Run these scripts only in your own lab VM, never on a real company system.',
  },

  // ───────────────────────── Cloud & DevOps ─────────────────────────
  {
    id: 'cloud-starter-container',
    track: 'cloud',
    level: 'starter',
    title: 'Your First Container',
    estimatedHours: '2–4 hrs',
    summary:
      'Package a tiny web app into a Docker container on your own computer, with a health check, so anyone can run it with one command. No cloud account or cost needed.',
    stackTags: ['Docker', 'HTTP', 'README'],
    milestones: [
      {
        id: 'dockerfile',
        task: 'Write a Dockerfile for a small web app (any language) and run it locally.',
        evidence: 'Dockerfile in a GitHub repo and a screenshot of the app in your browser.',
        moduleIds: ['t1-os-filesystem', 't1-internet-dns', 't3-containers-cicd'],
      },
      {
        id: 'healthcheck',
        task: 'Add a /health endpoint and a HEALTHCHECK so Docker reports whether the app is healthy.',
        evidence: 'Output of `docker ps` showing the container as healthy.',
        moduleIds: ['t3-api-testing', 't4-observability-sre'],
      },
      {
        id: 'readme',
        task: 'Write a README so a stranger can build and run it in under five minutes.',
        evidence: 'README with build/run commands, tested by a friend or on a second machine.',
        moduleIds: ['t2-git-sql'],
      },
    ],
    resumeTemplate:
      'Containerised a [language] web application with Docker, including health checks and documentation that lets a new user run it in [number] minutes.',
  },
  {
    id: 'cloud-core-safe-deploy',
    track: 'cloud',
    level: 'core',
    title: 'Deploy to the Cloud Safely (and Tear It Down)',
    estimatedHours: '5–8 hrs',
    summary:
      'Put your container on a real cloud provider the way a careful engineer would: lock down the account and set a budget alert first, deploy, then remove everything and confirm the cost.',
    stackTags: ['Cloud Account Security', 'Budgets', 'HTTPS', 'Teardown'],
    milestones: [
      {
        id: 'account-safety',
        task: 'Turn on multi-factor authentication for the owner login, create a separate admin identity for daily use, and set a budget alert at a small amount.',
        evidence: 'Screenshots of MFA enabled and the budget alert (hide account numbers).',
        moduleIds: ['t3-iam-tls', 't2-cloud-accounts-cost'],
      },
      {
        id: 'deploy',
        task: 'Deploy your container or a static site so it is reachable over HTTPS, opening only the ports you need.',
        evidence: 'The live URL (while it runs) and a screenshot of the firewall/security-group rules.',
        moduleIds: ['t3-cloud-scaling', 't2-firewalls-ports', 't3-iam-tls'],
      },
      {
        id: 'teardown',
        task: 'Delete every resource, then check the billing page to confirm nothing is still running.',
        evidence: 'A README section: what you deployed, what it cost, and how you tore it down.',
        moduleIds: ['t4-architecture-tradeoffs', 't2-cloud-accounts-cost'],
      },
    ],
    resumeTemplate:
      'Deployed a containerised application to [provider] over HTTPS with MFA, least-privilege access and budget alerts, then documented teardown and a total cost of [amount].',
    safetyNote:
      'Cloud providers charge real money. Set the budget alert before creating anything, read the provider\'s current free-tier terms (they change), and delete everything when you finish.',
  },
  {
    id: 'cap-cloud',
    track: 'cloud',
    level: 'stretch',
    title: 'Load-Balanced Web Stack with Terraform & CI Checks',
    estimatedHours: '10–12 hrs',
    summary:
      'Describe a containerised web API, load balancer and network in Terraform, and add CI checks that run on every pull request.',
    stackTags: ['Docker', 'Terraform', 'GitHub Actions', 'Load Balancing'],
    milestones: [
      {
        id: 'container',
        task: 'Containerise a sample web API with a health-check endpoint and a clean Dockerfile.',
        evidence: 'Dockerfile and API code in GitHub.',
        moduleIds: ['t3-api-testing', 't3-containers-cicd'],
      },
      {
        id: 'terraform',
        task: 'Define the network, load balancer and compute instances in Terraform; apply, test, then destroy.',
        evidence: 'Terraform files in GitHub plus `terraform plan` output and a note on what `terraform destroy` removed.',
        moduleIds: ['t3-cloud-scaling', 't4-architecture-tradeoffs'],
      },
      {
        id: 'ci',
        task: 'Add a GitHub Actions workflow that lints and tests every pull request.',
        evidence: 'A pull request showing the checks passing (and one where they caught a mistake).',
        moduleIds: ['t2-git-sql', 't3-api-testing', 't3-containers-cicd'],
      },
    ],
    resumeTemplate:
      'Defined a load-balanced, containerised web stack in Terraform with CI checks on every pull request in GitHub Actions; [result, e.g. caught N issues before merge].',
    safetyNote:
      'Load balancers and multiple instances cost money on most providers. Keep the budget alert from the core project, and run `terraform destroy` as soon as you have your screenshots.',
  },

  // ───────────────────────── Cybersecurity ─────────────────────────
  {
    id: 'security-starter-account-audit',
    track: 'security',
    level: 'starter',
    title: 'Personal Account Security Audit',
    estimatedHours: '2–3 hrs',
    summary:
      'Apply security basics to your own digital life and write up the method: password manager, multi-factor authentication, breach check and recovery options.',
    stackTags: ['MFA', 'Password Management', 'Risk Assessment'],
    milestones: [
      {
        id: 'inventory',
        task: 'List your important accounts and rank them by risk (email first: it can reset everything else).',
        evidence: 'A risk-ranking method you can describe. Keep the actual list private.',
        moduleIds: ['t3-iam-tls'],
      },
      {
        id: 'harden',
        task: 'Move to a password manager, enable MFA on the top accounts, and check your email against a breach-notification service.',
        evidence: 'A checklist of controls applied (no account names or passwords).',
        moduleIds: ['t3-iam-tls', 't2-firewalls-ports', 't2-phishing-social'],
      },
      {
        id: 'writeup',
        task: 'Write a one-page guide a non-technical friend could follow to do the same.',
        evidence: 'The guide, published on your portfolio.',
        moduleIds: ['t0-troubleshooting-mindset', 't2-phishing-social'],
      },
    ],
    resumeTemplate:
      'Designed and documented a personal account-security process (risk ranking, MFA, password management, breach monitoring) and turned it into a plain-language guide that [number] people have used to secure their own accounts.',
    safetyNote: 'Never publish passwords, recovery codes or a list of your real accounts.',
  },
  {
    id: 'security-core-traffic-analysis',
    track: 'security',
    level: 'core',
    title: 'Home Network Traffic Analysis',
    estimatedHours: '4–6 hrs',
    summary:
      'Capture and read your own network traffic with Wireshark: find DNS lookups, encrypted connections and which services your devices expose.',
    stackTags: ['Wireshark', 'DNS', 'TLS', 'Ports'],
    milestones: [
      {
        id: 'capture',
        task: 'Capture a few minutes of traffic on your own computer while browsing.',
        evidence: 'Screenshot of the capture with the filters you used.',
        moduleIds: ['t1-internet-dns', 't2-firewalls-ports'],
      },
      {
        id: 'identify',
        task: 'Find a DNS query and response, and a TLS handshake. Note the site name and the ports used.',
        evidence: 'Annotated screenshots explaining each packet.',
        moduleIds: ['t1-internet-dns', 't3-iam-tls'],
      },
      {
        id: 'report',
        task: 'List the services listening on your own machine and decide whether each should be.',
        evidence: 'A short findings report: what you saw, what you would change and why.',
        moduleIds: ['t2-firewalls-ports', 't3-security-logs-triage'],
      },
    ],
    resumeTemplate:
      'Captured and analysed network traffic with Wireshark, identifying DNS, TLS and [number] listening services, and wrote a findings report with [number] recommended changes.',
    safetyNote:
      'Only capture traffic on networks and devices you own or have written permission to monitor. Share screenshots, not raw capture files; captures can contain private data.',
  },
  {
    id: 'cap-security',
    track: 'security',
    level: 'stretch',
    title: 'Hardened Server & Login Threat Lab',
    estimatedHours: '8–10 hrs',
    summary:
      'Lock down a Linux server in your lab: deny-by-default firewall, key-only SSH, and a log review that finds suspicious login attempts.',
    stackTags: ['UFW / Security Groups', 'SSH Keys', 'TLS / OpenSSL', 'Log Review'],
    milestones: [
      {
        id: 'firewall',
        task: 'Apply deny-by-default inbound rules, allowing only the ports the server needs.',
        evidence: 'Firewall rule listing (for example `sudo ufw status verbose`) with a justification for each open port.',
        moduleIds: ['t2-firewalls-ports'],
      },
      {
        id: 'ssh-keys',
        task: 'Disable password logins for SSH and confirm only key-based access works.',
        evidence: 'The relevant sshd config lines and a failed password-login attempt.',
        moduleIds: ['t3-iam-tls', 't2-linux-cli'],
      },
      {
        id: 'log-triage',
        task: 'Review the authentication logs and summarise failed login attempts by source.',
        evidence: 'A log-triage summary with the commands you used.',
        moduleIds: ['t2-linux-cli', 't4-observability-sre', 't3-security-logs-triage'],
      },
    ],
    resumeTemplate:
      'Hardened a Linux server with deny-by-default firewall rules and key-only SSH, and reviewed authentication logs to identify [number] sources of failed login attempts.',
    safetyNote: 'Do this on your own lab VM. Do not scan or probe systems you do not own.',
  },

  // ───────────────────────── Data & Analytics ─────────────────────────
  {
    id: 'data-starter-sql-questions',
    track: 'data',
    level: 'starter',
    title: 'Answer Five Questions with SQL',
    estimatedHours: '3–5 hrs',
    summary:
      'Load a public dataset into SQLite and answer five real questions about it with SQL. Pick a topic from your previous career if you can.',
    stackTags: ['SQLite', 'SQL', 'Open Data'],
    milestones: [
      {
        id: 'load',
        task: 'Download a public dataset (for example from a government open-data portal) and load it into SQLite.',
        evidence: 'The import steps and the dataset source link in a README.',
        moduleIds: ['t2-git-sql', 't1-clean-data'],
      },
      {
        id: 'queries',
        task: 'Write five questions in plain English, then answer each with a SQL query (filters, GROUP BY, at least one JOIN).',
        evidence: 'A queries.sql file with each question as a comment above its query.',
        moduleIds: ['t2-git-sql'],
      },
      {
        id: 'findings',
        task: 'Summarise what you found in a few sentences a manager could act on.',
        evidence: 'A findings section in the README, with the numbers and any caveats about the data.',
        moduleIds: ['t4-data-pipelines', 't3-dashboards-story'],
      },
    ],
    resumeTemplate:
      'Analysed [dataset] ([number] rows) with SQL to answer [number] business questions, including [one key finding].',
  },
  {
    id: 'data-core-dashboard',
    track: 'data',
    level: 'core',
    title: 'Clean Data → Dashboard, with a Cleaning Log',
    estimatedHours: '6–8 hrs',
    summary:
      'Take a messy dataset, clean it and record every change, then build a dashboard in a free BI tool such as Looker Studio, Power BI Desktop or Metabase.',
    stackTags: ['Data Cleaning', 'BI Dashboard', 'Data Quality'],
    milestones: [
      {
        id: 'profile',
        task: 'Profile the data: missing values, duplicates, odd formats and outliers.',
        evidence: 'A short data-quality report with counts.',
        moduleIds: ['t2-git-sql', 't4-data-pipelines', 't1-clean-data'],
      },
      {
        id: 'clean',
        task: 'Clean it with SQL or Python and keep a log of every change and why.',
        evidence: 'The cleaning script and the change log in GitHub.',
        moduleIds: ['t4-data-pipelines', 't1-clean-data'],
      },
      {
        id: 'dashboard',
        task: 'Build a dashboard with three to five charts that answer one clear question.',
        evidence: 'A link or screenshots of the dashboard, with the question it answers.',
        moduleIds: ['t4-data-pipelines', 't3-dashboards-story'],
      },
    ],
    resumeTemplate:
      'Cleaned a [number]-row dataset (fixing [number] quality issues, with a documented change log) and built a [tool] dashboard answering [question].',
  },
  {
    id: 'cap-data',
    track: 'data',
    level: 'stretch',
    title: 'Re-runnable Operations Analytics Pipeline',
    estimatedHours: '8–10 hrs',
    summary:
      'Model incident and team tables in PostgreSQL, compute resolution-time metrics, and add automated data-quality checks that run before any report.',
    stackTags: ['PostgreSQL', 'SQL Joins', 'Idempotent Loads', 'Data Quality'],
    milestones: [
      {
        id: 'model',
        task: 'Design normalised tables for incidents, teams and SLA targets.',
        evidence: 'Schema file and a diagram of the tables and relationships.',
        moduleIds: ['t2-git-sql', 't4-data-pipelines'],
      },
      {
        id: 'metrics',
        task: 'Write SQL that computes 95th-percentile resolution time by team, and make the load safe to re-run.',
        evidence: 'The queries and proof that running the load twice gives the same result.',
        moduleIds: ['t4-data-pipelines', 't4-observability-sre'],
      },
      {
        id: 'quality-checks',
        task: 'Add automated null and duplicate checks in a GitHub workflow.',
        evidence: 'A workflow run that fails on bad data and passes on clean data.',
        moduleIds: ['t2-git-sql', 't3-api-testing'],
      },
    ],
    resumeTemplate:
      'Built a re-runnable SQL analytics pipeline tracking SLA resolution times across [number] teams, with automated data-quality checks in CI.',
  },

  // ───────────────────────── Software Engineering ─────────────────────────
  {
    id: 'eng-starter-cli-tool',
    track: 'engineering',
    level: 'starter',
    title: 'A Small Tool from Your Old Job',
    estimatedHours: '3–6 hrs',
    summary:
      'Write a small command-line tool that solves a problem you had in your previous career, with tests and a README.',
    stackTags: ['Python or TypeScript', 'Unit Tests', 'Git'],
    milestones: [
      {
        id: 'tool',
        task: 'Pick a repetitive task from your old job and write a script that does it (for example totalling invoices or renaming files).',
        evidence: 'The code in a GitHub repository.',
        moduleIds: ['t2-git-sql', 't1-os-filesystem', 't1-programming-basics'],
      },
      {
        id: 'tests',
        task: 'Write at least five unit tests, including bad input.',
        evidence: 'Test output showing them passing.',
        moduleIds: ['t3-api-testing', 't2-debugging-errors'],
      },
      {
        id: 'readme',
        task: 'Explain the problem it solves, how to install it and how to run it.',
        evidence: 'README with an example run.',
        moduleIds: ['t2-git-sql'],
      },
    ],
    resumeTemplate:
      'Built a [language] command-line tool that automates [task from previous role], with [number] unit tests, saving an estimated [time] per [week/month].',
  },
  {
    id: 'eng-core-open-source',
    track: 'engineering',
    level: 'core',
    title: 'Your First Open-Source Contribution',
    estimatedHours: '4–10 hrs',
    summary:
      'Contribute a small fix to a real open-source project: find a beginner-friendly issue, follow the contributing guide and open a pull request.',
    stackTags: ['Git', 'Pull Requests', 'Code Review'],
    milestones: [
      {
        id: 'find-issue',
        task: 'Find an issue labelled for newcomers (often "good first issue") in a project you use, and ask to take it.',
        evidence: 'Link to the issue and your comment.',
        moduleIds: ['t2-git-sql'],
      },
      {
        id: 'make-change',
        task: 'Fork, branch, make the change and run the project\'s tests locally.',
        evidence: 'Your branch with passing tests.',
        moduleIds: ['t2-git-sql', 't3-api-testing', 't2-debugging-errors'],
      },
      {
        id: 'pull-request',
        task: 'Open a pull request following the contributing guide, and respond to review comments.',
        evidence: 'Link to the pull request (merged or still in review both count).',
        moduleIds: ['t2-git-sql'],
      },
    ],
    resumeTemplate:
      'Contributed [fix/feature] to [project] via a reviewed pull request, following the project\'s contribution and testing process.',
  },
  {
    id: 'cap-engineering',
    track: 'engineering',
    level: 'stretch',
    title: 'REST Service with an Automated Test Suite',
    estimatedHours: '10–14 hrs',
    summary:
      'Build a TypeScript API and simple frontend with correct HTTP status handling (200/401/403/404), automated tests and a pull-request workflow.',
    stackTags: ['TypeScript', 'REST API', 'Automated Tests', 'Git PRs'],
    milestones: [
      {
        id: 'endpoints',
        task: 'Implement typed CRUD endpoints with input validation and clear HTTP error codes.',
        evidence: 'API code and example requests/responses in the README.',
        moduleIds: ['t3-api-testing'],
      },
      {
        id: 'tests',
        task: 'Add unit and integration tests covering auth boundaries and edge cases.',
        evidence: 'Test output and coverage summary.',
        moduleIds: ['t3-api-testing', 't2-debugging-errors'],
      },
      {
        id: 'pr-workflow',
        task: 'Ship features through branches and pull requests with CI running the tests.',
        evidence: 'Pull request history showing reviews and passing checks.',
        moduleIds: ['t2-git-sql', 't4-architecture-tradeoffs'],
      },
    ],
    resumeTemplate:
      'Built a TypeScript REST API with role-checked endpoints and [number] automated tests running in CI on every pull request.',
  },
];

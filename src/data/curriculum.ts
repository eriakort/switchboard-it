import {CurriculumModule} from '../types';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  // TIER 0: DAY 1 ORIENTATION (THE VERY BEGINNING)
  {
    id: 't0-hardware-anatomy',
    tier: 0,
    tierLabel: 'Day 1 · Absolute Beginning',
    track: 'all',
    title: 'Inside Every Computer: CPU, RAM, Storage & Power',
    durationMinutes: 10,
    summary:
      'Before writing a single command, understand what the physical machine actually does. Every laptop, phone, and cloud server runs on the same four building blocks.',
    mentalModel:
      'Imagine an office desk: the CPU is the worker doing the math, RAM is the open desk surface holding active papers, the SSD is the filing cabinet keeping files when you turn off the lights, and the Motherboard connects them all.',
    keyConcepts: [
      'CPU (Central Processing Unit): executes instructions billions of times per second',
      'RAM (Memory): fast, temporary workspace cleared on reboot',
      'SSD vs HDD: permanent storage where OS and files live safely powered off',
      'Motherboard & PSU: the circuit backbone and regulated power delivery',
    ],
    handsOnSnippet: {
      label: 'Why "Did you try restarting?" actually works',
      code: 'Open Apps (RAM) -> Frozen process fills desk space\nReboot           -> Clears volatile RAM cleanly\nBoot from SSD    -> Reloads fresh OS & clean services',
    },
    check: {
      question:
        'You open 45 browser tabs and a spreadsheet, and the laptop suddenly crawls—even though your hard drive is mostly empty. Which component is running out of room?',
      options: [
        'Power Supply Unit (PSU)',
        'RAM (Random Access Memory)',
        'HDMI Display Port',
        'Motherboard CMOS battery',
      ],
      correctIndex: 1,
      explanation:
        'Active apps and browser tabs live in RAM. When RAM fills up, the OS swaps data slowly onto storage, causing lag.',
    },
    linkedGame: 'day1-builder',
    illustrationId: 'hardware-bus',
  },
  {
    id: 't0-os-files-permissions',
    tier: 0,
    tierLabel: 'Day 1 · Absolute Beginning',
    track: 'all',
    title: 'Operating Systems, File Trees & User Permissions',
    durationMinutes: 12,
    summary:
      'An Operating System (Windows, macOS, Linux) translates your clicks into hardware instructions while separating standard users from system administrators.',
    mentalModel:
      'The OS is a building manager: it decides which program gets CPU time, organizes files into nested folders, and checks your keycard before letting anyone edit critical settings.',
    keyConcepts: [
      'Major OS families: Windows (enterprise desktops), macOS, Linux (cloud & servers)',
      'File paths & extensions (.exe, .sh, .json, .log)',
      'Standard User vs Administrator / root (Least Privilege)',
    ],
    handsOnSnippet: {
      label: 'How file paths locate anything cleanly',
      code: 'Windows Path:  C:\\Users\\alex\\Documents\\report.pdf\nLinux/macOS:   /home/alex/documents/report.pdf\nSystem Logs:   /var/log/syslog  (Admin read/write rules)',
    },
    check: {
      question:
        'Why do IT teams give everyday employees Standard accounts instead of full Administrator rights on company laptops?',
      options: [
        'Standard accounts make Wi-Fi faster',
        'If malware or an accidental click runs, it cannot silently alter core OS files across the machine',
        'Standard accounts use less electricity',
        'Administrators cannot open web browsers',
      ],
      correctIndex: 1,
      explanation:
        'Least privilege contains accidental mistakes and malicious software to a single user space instead of the entire system.',
    },
    linkedGame: 'day1-builder',
    illustrationId: 'os-layers',
  },
  {
    id: 't0-first-click-network',
    tier: 0,
    tierLabel: 'Day 1 · Absolute Beginning',
    track: 'all',
    title: 'What Happens When You Click a Link (DHCP, Router & DNS)',
    durationMinutes: 12,
    summary:
      'Follow a single click from your laptop over Wi-Fi to a remote server and back—demystifying routers, switches, IP addresses, and DNS.',
    mentalModel:
      'DHCP hands your laptop a temporary visitor badge (local IP). DNS acts like your contacts list—translating "company.com" into a street address—while your Router sends the envelope onto the wider internet.',
    keyConcepts: [
      'Local Switch/Access Point vs Router (Gateway to the internet)',
      'DHCP: automatically assigns your device an IP address on Wi-Fi',
      'DNS: translates readable domain names into numeric IP addresses',
    ],
    handsOnSnippet: {
      label: '4-Step Journey of a Web Click',
      code: '1. Laptop asks Router (DHCP)  -> Assigned local IP 192.168.1.42\n2. Laptop asks DNS Server     -> "portal.org" = 93.184.216.34\n3. Router forwards HTTPS      -> Port 443 encrypted request\n4. Remote Server responds     -> Webpage renders in browser',
    },
    check: {
      question:
        'Your laptop connects to Wi-Fi and can ping numeric IP 8.8.8.8, but typing any website name fails to load. Which service is most likely broken?',
      options: [
        'DNS (Domain Name System)',
        'The laptop keyboard',
        'The SSD storage drive',
        'The monitor refresh rate',
      ],
      correctIndex: 0,
      explanation:
        'When numeric IPs work but domain names fail, DNS name-to-IP translation is broken or unreachable.',
    },
    linkedGame: 'day1-builder',
    illustrationId: 'click-journey',
  },
  {
    id: 't0-troubleshooting-mindset',
    tier: 0,
    tierLabel: 'Day 1 · Absolute Beginning',
    track: 'all',
    title: 'The 6-Step IT Troubleshooting Mindset',
    durationMinutes: 10,
    summary:
      'Great technologists are not walking encyclopedias—they follow a calm, repeatable scientific method to isolate why something broke.',
    mentalModel:
      'Like a paramedic or master mechanic, never replace the engine before checking if the car simply ran out of fuel. Isolate scope first, test one variable at a time, and document the fix.',
    keyConcepts: [
      '1. Identify the problem (ask what changed, check scope: one user vs everyone)',
      '2. Establish a theory of probable cause (start simple: cables, power, Wi-Fi)',
      '3. Test the theory -> 4. Plan & fix -> 5. Verify -> 6. Document for next time',
    ],
    handsOnSnippet: {
      label: 'Scope Questions Every Beginner Should Ask First',
      code: '- Does it happen for just this user, or the whole office?\n- Did anything change right before it broke (update, password reset)?\n- Can we reproduce the exact error message consistently?',
    },
    check: {
      question:
        'After replacing a broken Ethernet cable and seeing the user’s browser load again, what are the final two steps of the CompTIA / Google troubleshooting model?',
      options: [
        'Close the ticket immediately without telling the user',
        'Verify full system functionality and document findings/actions for future reference',
        'Reboot every server in the building',
        'Delete the error logs so no one sees them',
      ],
      correctIndex: 1,
      explanation:
        'Always confirm everything works end-to-end (not just one page) and document the fix so teammates solve it in seconds next time.',
    },
    linkedGame: 'day1-builder',
    illustrationId: 'troubleshooting-loop',
  },

  // TIER 1: FOUNDATIONS
  {
    id: 't1-binary-hardware',
    tier: 1,
    tierLabel: 'Tier 1 · Foundations',
    track: 'all',
    title: 'How Computers Think: Bits, Bytes & Logic Gates',
    durationMinutes: 12,
    summary:
      'Every video, database record, and security key boils down to electrical switches (0 and 1) combined through boolean logic gates.',
    mentalModel:
      'Think of a byte (8 bits) like 8 light switches on a wall panel. Each switch doubles the value of the one to its right: 1, 2, 4, 8, 16, 32, 64, 128.',
    keyConcepts: [
      'Binary place values (powers of 2)',
      'ASCII character encoding (e.g., 65 = "A")',
      'AND, OR, XOR, and NOT logic gates',
    ],
    handsOnSnippet: {
      label: 'Example: Converting 01000001 to decimal',
      code: 'Bits:   [0] [1] [0] [0] [0] [0] [0] [1]\nWeight: 128  64  32  16   8   4   2   1\nTotal:  64 + 1 = 65 (ASCII "A")',
    },
    check: {
      question: 'Which decimal number does the 8-bit binary value 00001010 represent?',
      options: ['8', '10', '12', '16'],
      correctIndex: 1,
      explanation: 'The "8" bit and the "2" bit are turned ON: 8 + 2 = 10.',
    },
    linkedGame: 'binary-circuit',
    illustrationId: 'binary-bits',
  },
  {
    id: 't1-os-filesystem',
    tier: 1,
    tierLabel: 'Tier 1 · Foundations',
    track: 'all',
    title: 'Processes, Memory Allocation & Linux Directories',
    durationMinutes: 15,
    summary:
      'Go deeper into how an OS schedules running processes, isolates memory, and organizes system logs and configs inside Linux.',
    mentalModel:
      'If hardware is a commercial kitchen, the Operating System is the head chef—assigning burners (CPU), prep tables (RAM), and walk-in storage (Disk) so apps do not collide.',
    keyConcepts: [
      'CPU vs RAM (volatile) vs Disk (persistent)',
      'Linux root directory (/) vs /var/log and /etc',
      'Processes, PIDs, and resource starvation',
    ],
    handsOnSnippet: {
      label: 'Essential Linux Orientation',
      code: '$ pwd                 # Show current directory\n$ ls -la /var/log     # List log files with permissions\n$ df -h               # Check available disk space',
    },
    check: {
      question:
        'A server stops writing new database records even though CPU usage is only 10%. Which command checks if the drive is full?',
      options: ['df -h', 'ping localhost', 'mkdir /tmp/test', 'echo $USER'],
      correctIndex: 0,
      explanation: 'df -h reports human-readable disk space usage across mounted filesystems.',
    },
    linkedGame: 'outage-responder',
    illustrationId: 'os-layers',
  },
  {
    id: 't1-internet-dns',
    tier: 1,
    tierLabel: 'Tier 1 · Foundations',
    track: 'all',
    title: 'IP Addresses, Ports & Encrypted Web Transport',
    durationMinutes: 14,
    summary:
      'Move from basic link clicking to understanding IPv4 subnets, DNS record types, and well-known service ports.',
    mentalModel:
      'An IP address gets your packet to the right apartment building; the Port number (80, 443, 22, 53) delivers it to the right service door inside.',
    keyConcepts: [
      'IPv4 addresses & private vs public ranges',
      'DNS resolution (A records, CNAMEs)',
      'Well-known ports: 53 (DNS), 80 (HTTP), 443 (HTTPS), 22 (SSH)',
    ],
    handsOnSnippet: {
      label: 'Tracing a domain lookup',
      code: '$ dig +short api.switchboard.internal\n10.24.0.18\n\n$ curl -I https://api.switchboard.internal\nHTTP/2 200 OK',
    },
    check: {
      question: 'Which port is the standard encrypted web traffic port (HTTPS)?',
      options: ['Port 22', 'Port 53', 'Port 80', 'Port 443'],
      correctIndex: 3,
      explanation: 'Port 443 carries TLS-encrypted HTTPS traffic; Port 80 is unencrypted HTTP.',
    },
    linkedGame: 'packet-router',
    illustrationId: 'ports-doors',
  },

  // TIER 2: CORE PRACTITIONER SKILLS
  {
    id: 't2-linux-cli',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'support',
    title: 'Command-Line Fluency & Log Diagnostics',
    durationMinutes: 18,
    summary:
      'Learn how IT professionals inspect live systems, filter thousands of log lines in seconds, and restart failing services.',
    mentalModel:
      'Graphical UIs hide errors behind generic spinners. The terminal lets you read the exact conversation between services.',
    keyConcepts: [
      'Searching logs with grep and reading files with cat/tail',
      'Checking listening ports with ss -tulpn',
      'Managing background services with systemctl',
    ],
    handsOnSnippet: {
      label: 'Diagnosing a 502 web error',
      code: '$ grep -i "error" /var/log/nginx/error.log\nconnect() failed (111: Connection refused) while connecting to upstream 127.0.0.1:8080\n$ systemctl status app-api\n$ systemctl restart app-api',
    },
    check: {
      question:
        'A reverse proxy returns "502 Bad Gateway: Connection refused" to port 8080. What is the most likely cause?',
      options: [
        'The user forgot their password',
        'The backend application listening on port 8080 is stopped or crashed',
        'The monitor brightness is too low',
        'Binary bits reversed polarity',
      ],
      correctIndex: 1,
      explanation:
        'Connection refused on the upstream port means the backend service is not running or not listening on that port.',
    },
    linkedGame: 'outage-responder',
    illustrationId: 'cli-logs',
  },
  {
    id: 't2-firewalls-ports',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'security',
    title: 'Firewalls, Packets & Least-Privilege Access',
    durationMinutes: 16,
    summary:
      'Every network boundary inspects packet headers—source IP, destination port, and protocol—before deciding whether to forward or drop traffic.',
    mentalModel:
      'A firewall is a strict building receptionist with an allow-list: if your badge and destination floor are not explicitly permitted, you do not enter.',
    keyConcepts: [
      'Default-deny vs allow-list rules',
      'Why plaintext protocols (Telnet 23, FTP 21) are blocked',
      'Separating public web ports from private database ports (3306/5432)',
    ],
    handsOnSnippet: {
      label: 'Sample Firewall Policy',
      code: 'ALLOW  TCP  0.0.0.0/0   -> Port 443  (Public HTTPS)\nALLOW  TCP  10.0.0.0/8  -> Port 22   (Internal VPN SSH)\nDENY   TCP  0.0.0.0/0   -> Port 3306 (Never expose DB publicly)',
    },
    check: {
      question:
        'You see an external unknown IP trying to connect directly to Port 3306 (MySQL). What should the edge firewall do?',
      options: [
        'Forward it directly to the database',
        'Route it to the public web frontend',
        'Drop/Block it immediately',
        'Convert it to Port 80',
      ],
      correctIndex: 2,
      explanation:
        'Databases should sit in private subnets, never exposed to arbitrary public internet traffic.',
    },
    linkedGame: 'packet-router',
    illustrationId: 'firewall-shield',
  },
  {
    id: 't2-git-sql',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'data',
    title: 'Version Control (Git) & Relational SQL Queries',
    durationMinutes: 20,
    summary:
      'Track every change safely with Git branches and query structured tables accurately using SQL.',
    mentalModel:
      'Git is an undo-safe timeline for code and infrastructure configs; SQL is a precise set of questions asked against structured spreadsheets.',
    keyConcepts: [
      'git status, git checkout -b, commit, pull request',
      'SELECT, WHERE, GROUP BY, and JOINs',
      'Why parameterized queries prevent SQL injection',
    ],
    handsOnSnippet: {
      label: 'Joining Tickets to Engineers',
      code: "SELECT e.team, COUNT(t.id) AS resolved_count\nFROM tickets t\nJOIN engineers e ON t.assignee_id = e.id\nWHERE t.status = 'RESOLVED'\nGROUP BY e.team;",
    },
    check: {
      question:
        'Why do IT and engineering teams use Git branches before editing production configuration files?',
      options: [
        'To test and peer-review changes in isolation before merging',
        'To double the CPU clock speed',
        'Because JSON files cannot be saved without Git',
        'To disable encryption',
      ],
      correctIndex: 0,
      explanation:
        'Branching lets teams review diffs via Pull Requests and roll back safely if an issue appears.',
    },
    linkedGame: 'query-merge',
    illustrationId: 'git-workflow',
  },

  // TIER 3: SPECIALIZATION TRACKS
  {
    id: 't3-cloud-scaling',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'cloud',
    title: 'Load Balancers, Caching & High Availability',
    durationMinutes: 20,
    summary:
      'Scale applications beyond a single machine using multi-zone load balancing, Redis caching, and CDN edge delivery.',
    mentalModel:
      'One checkout cashier backs up quickly. Adding 4 cashiers behind a line coordinator (Load Balancer) and putting popular items by the door (Cache) keeps everyone moving.',
    keyConcepts: [
      'Horizontal vs Vertical scaling',
      'Read-through caching (Redis) to protect databases',
      'Multi-AZ redundancy for 99.95%+ uptime',
    ],
    handsOnSnippet: {
      label: 'Request Flow with Cache Hit',
      code: 'Client -> CDN (static assets) -> Load Balancer\n  -> App Instance -> Redis Cache (HIT: 4ms response)\n  -> Primary DB only on Cache MISS',
    },
    check: {
      question:
        'Your database CPU hits 100% due to thousands of identical product catalog reads per second. What removes that pressure fastest?',
      options: [
        'Adding an in-memory cache layer like Redis',
        'Changing the CSS font family',
        'Deleting database backups',
        'Turning off the load balancer',
      ],
      correctIndex: 0,
      explanation:
        'Caching repetitive reads in RAM drops database load dramatically and cuts response latency.',
    },
    linkedGame: 'cloud-architect',
    illustrationId: 'cloud-scale',
  },
  {
    id: 't3-iam-tls',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'security',
    title: 'Identity, Zero Trust & TLS Certificates',
    durationMinutes: 18,
    summary:
      'Modern security assumes no network is automatically safe. Every request must prove identity, role permission, and encrypted transport.',
    mentalModel:
      'Zero Trust works like airport security: even after entering the terminal, you still show your boarding pass at the gate.',
    keyConcepts: [
      'Authentication (who you are) vs Authorization (what you can touch)',
      'Principle of Least Privilege & RBAC',
      'TLS handshake, certificate expiry, and HSTS',
    ],
    handsOnSnippet: {
      label: 'Inspecting a TLS Certificate Expiry',
      code: '$ openssl s_client -connect portal.company.com:443 2>/dev/null | openssl x509 -noout -dates\nnotBefore=Jan 15 00:00:00 2026 GMT\nnotAfter=Apr 15 23:59:59 2026 GMT',
    },
    check: {
      question:
        'Users suddenly see "NET::ERR_CERT_DATE_INVALID" when visiting an internal portal. What happened?',
      options: [
        'The server ran out of RAM',
        'The TLS/SSL security certificate expired and needs renewal',
        'The database table is missing an index',
        'The user is on a dark theme',
      ],
      correctIndex: 1,
      explanation:
        'ERR_CERT_DATE_INVALID indicates the server TLS certificate is past its valid expiration window.',
    },
    linkedGame: 'outage-responder',
    illustrationId: 'tls-handshake',
  },
  {
    id: 't3-api-testing',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'engineering',
    title: 'REST APIs, Status Codes & Automated QA',
    durationMinutes: 18,
    summary:
      'Understand the contracts connecting frontend interfaces to backend services—and how automated tests catch regressions before users do.',
    mentalModel:
      'An API is a restaurant menu and order ticket: strict request shapes go in, predictable JSON and HTTP status codes come back.',
    keyConcepts: [
      'HTTP verbs (GET, POST, PUT, DELETE) and idempotency',
      'Status code families: 2xx Success, 4xx Client Error, 5xx Server Error',
      'Unit vs Integration vs End-to-End tests',
    ],
    handsOnSnippet: {
      label: 'HTTP Status Diagnostic Cheat Sheet',
      code: '200 OK            -> Request succeeded\n401 Unauthorized  -> Missing/expired auth token\n403 Forbidden     -> Logged in, but lacks permission\n404 Not Found     -> Resource or route does not exist\n503 Unavailable   -> Service overloaded or restarting',
    },
    check: {
      question:
        'A user is logged in, tries to open the Admin Billing panel, and receives HTTP 403. What does 403 mean?',
      options: [
        'The server crashed',
        'The user is authenticated, but their role lacks authorization',
        'The JSON payload succeeded',
        'DNS failed to resolve',
      ],
      correctIndex: 1,
      explanation:
        '401 means unauthenticated (who are you?); 403 means authenticated but forbidden (you do not have permission).',
    },
    linkedGame: 'query-merge',
    illustrationId: 'rest-api-status',
  },

  // TIER 4: ADVANCED SYSTEMS & PRODUCTION MASTERY
  {
    id: 't4-observability-sre',
    tier: 4,
    tierLabel: 'Tier 4 · Advanced Mastery',
    track: 'cloud',
    title: 'Observability, SLAs & Incident Postmortems',
    durationMinutes: 22,
    summary:
      'Run production systems with confidence using the three pillars of observability (Metrics, Logs, Traces) and blameless postmortems.',
    mentalModel:
      'Metrics tell you something is burning (smoke alarm), Logs tell you what happened at that second, and Traces show which hallway the failure traveled through.',
    keyConcepts: [
      'SLI, SLO, and SLA uptime math (99.9% = 43.8m downtime/mo)',
      'p95 & p99 tail latency vs misleading averages',
      'Blameless postmortem culture focused on systemic safeguards',
    ],
    handsOnSnippet: {
      label: 'Availability Math Reference',
      code: '99.9%  (Three 9s) -> 8h 45m downtime / year\n99.95%            -> 4h 22m downtime / year\n99.99% (Four 9s)  -> 52m 35s downtime / year',
    },
    check: {
      question:
        'Why do production teams measure p99 latency instead of only average latency?',
      options: [
        'Averages hide severe slowdowns experienced by the slowest 1% of users (often checkout or heavy queries)',
        'p99 is always a smaller number than the average',
        'Averages only work on Windows servers',
        'p99 disables caching automatically',
      ],
      correctIndex: 0,
      explanation:
        'Tail latency (p95/p99) reveals real user pain that smooth averages conceal.',
    },
    linkedGame: 'cloud-architect',
    illustrationId: 'observability-pillars',
  },
  {
    id: 't4-architecture-tradeoffs',
    tier: 4,
    tierLabel: 'Tier 4 · Advanced Mastery',
    track: 'engineering',
    title: 'Distributed Systems Trade-offs & Cost Discipline',
    durationMinutes: 25,
    summary:
      'Senior technologists do not over-engineer everything—they balance latency, reliability, security, and monthly cloud spend.',
    mentalModel:
      'Every extra architectural box adds resilience OR latency OR cost. Principal engineers justify each node with numbers.',
    keyConcepts: [
      'Read replicas vs write bottlenecks',
      'Database connection pooling & rate limiting',
      'FinOps: right-sizing compute before throwing money at hardware',
    ],
    handsOnSnippet: {
      label: 'Bottleneck Decision Matrix',
      code: 'High static bandwidth? -> Add Edge CDN\nRead-heavy DB load?    -> Add Redis Cache + Read Replica\nSingle-AZ outage risk? -> Multi-AZ Load Balancer\nBot / DDoS floods?     -> Edge WAF + Rate Limiter',
    },
    check: {
      question:
        'A startup has 500 daily users and a $300/month cloud budget. Should you deploy a 12-region Kubernetes mesh?',
      options: [
        'Yes, always deploy maximum complexity on day one',
        'No—start with simple, reliable redundancy that fits actual traffic and budget',
        'Only if you remove all backups to pay for it',
        'Yes, because more servers always reduce latency',
      ],
      correctIndex: 1,
      explanation:
        'Over-engineering burns budget and creates maintenance fragility. Match architecture to real SLA targets.',
    },
    linkedGame: 'cloud-architect',
    illustrationId: 'cloud-scale',
  },
  {
    id: 't4-data-pipelines',
    tier: 4,
    tierLabel: 'Tier 4 · Advanced Mastery',
    track: 'data',
    title: 'Production Data Pipelines & Schema Governance',
    durationMinutes: 20,
    summary:
      'Design idempotent ETL/ELT pipelines that recover cleanly from partial failures without duplicating financial or operational metrics.',
    mentalModel:
      'If a delivery truck breaks down halfway and restarts, idempotency ensures the customer does not get billed twice.',
    keyConcepts: [
      'OLTP (operational apps) vs OLAP (analytical warehouses)',
      'Idempotent backfills & partitioning by date',
      'Data quality tests (not-null, unique, referential integrity)',
    ],
    handsOnSnippet: {
      label: 'Idempotent Upsert Pattern',
      code: "INSERT INTO daily_metrics (metric_date, total_orders)\nVALUES ('2026-11-30', 1420)\nON CONFLICT (metric_date)\nDO UPDATE SET total_orders = EXCLUDED.total_orders;",
    },
    check: {
      question:
        'Why should heavy analytical reporting queries run against a read replica or warehouse instead of the live checkout database?',
      options: [
        'To avoid locking tables and slowing down live customer transactions',
        'Because SQL cannot run on primary databases',
        'Because replicas do not need storage',
        'To bypass user authentication',
      ],
      correctIndex: 0,
      explanation:
        'Isolating analytical scans keeps live user transactions fast and predictable.',
    },
    linkedGame: 'query-merge',
    illustrationId: 'data-pipeline',
  },
  // ───────────── Track depth: IT Support ─────────────
  {
    id: 't1-helpdesk-tickets',
    tier: 1,
    tierLabel: 'Tier 1 · Foundations',
    track: 'support',
    title: 'Tickets, Priority & Updates People Understand',
    durationMinutes: 15,
    summary:
      'Most help-desk work happens in a ticket queue. Learn the difference between incidents and requests, how priority is set, and how to write updates that calm people down.',
    mentalModel:
      'A help desk works like a hospital triage desk: the person who arrived first is not always seen first. Whoever is most affected and most time-critical goes first, and everyone waiting is told what happens next.',
    keyConcepts: [
      'Incident (something broke) vs service request (something new is needed)',
      'Priority = impact (how many, how badly) × urgency (how soon it hurts)',
      'First-response time and resolution time, often written into service-level agreements (SLAs)',
      'A good update says what is happening, the next step, and when they will hear next',
    ],
    handsOnSnippet: {
      label: 'A simple ticket template',
      code: 'What is wrong:        Cannot open the billing dashboard\nWho is affected:      Just me / my team / everyone\nWhen did it start:    Today, about 09:10\nWhat I already tried: Restarted the browser\nHow urgent:           Invoices due at 12:00\n---\nPriority (set by IT): P2 (one team, time-critical)',
    },
    check: {
      question:
        'Two tickets arrive. The whole sales team cannot access email. One person cannot print, but another printer works. Which do you work first?',
      options: [
        'The email outage: it affects many people and blocks their work',
        'The printer, because it was reported first',
        'Whichever looks quicker to fix',
        'Both are equal priority, so work them in the order received',
      ],
      correctIndex: 0,
      explanation:
        'Impact and urgency decide the order, not arrival time. The printer has a workaround; the email outage stops a whole team.',
    },
    linkedGame: 'ticket-queue',
  },
  {
    id: 't2-identity-accounts',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'support',
    title: 'User Accounts, Groups & Safe Password Resets',
    durationMinutes: 17,
    summary:
      'Creating accounts, granting access and resetting passwords are daily support tasks, and favourite targets for attackers who phone the help desk pretending to be someone else.',
    mentalModel:
      'Give keys to roles, not to people. A new marketing hire joins the "marketing" group and gets exactly the doors marketing needs. When they leave, you take back one set of keys instead of hunting for dozens.',
    keyConcepts: [
      'Grant access through groups or roles, not one person at a time',
      'Least privilege: only the access the job needs, with no admin rights by default',
      'Joiners, movers, leavers: access changes when people start, change roles or leave',
      'Always verify identity before a password reset, even under pressure',
    ],
    handsOnSnippet: {
      label: 'Linux: create a user, add to a group, force a new password at first login',
      code: '$ sudo useradd -m -s /bin/bash priya\n$ sudo usermod -aG marketing priya\n$ id priya\nuid=1001(priya) gid=1001(priya) groups=1001(priya),1002(marketing)\n$ sudo passwd priya        # set a temporary password\n$ sudo passwd -e priya     # expire it, so she must choose her own',
    },
    check: {
      question:
        'A caller says they are the finance director, locked out before a board meeting, and cannot do the usual identity check. What do you do?',
      options: [
        'Reset it immediately; the director is senior and in a hurry',
        'Follow the verification process anyway, and offer a fast route such as calling them back on the number in the staff directory',
        'Ask them to tell you their old password so you can confirm who they are',
        'Disable the account until they come to the IT desk in person',
      ],
      correctIndex: 1,
      explanation:
        'Urgency and seniority are classic social-engineering pressure. Verification protects the real director too; a call-back to a known number keeps it fast.',
    },
    linkedGame: 'ticket-queue',
  },
  {
    id: 't3-backup-recovery',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'support',
    title: 'Backups You Can Actually Restore',
    durationMinutes: 16,
    summary:
      'A backup is only useful if you can restore from it. Learn the common 3-2-1 guideline, how much data loss and downtime a business can accept, and why you test restores.',
    mentalModel:
      'A spare key is useless if it does not fit the lock or is kept inside the same house that burned down. Test the key, and keep one somewhere else.',
    keyConcepts: [
      '3-2-1 guideline: 3 copies of data, on 2 different types of storage, 1 kept off-site',
      'RPO (recovery point objective): how much recent data you can afford to lose',
      'RTO (recovery time objective): how long you can afford to be down',
      'Test restores regularly, and keep at least one copy attackers cannot change or delete',
    ],
    handsOnSnippet: {
      label: 'Copy a folder to a backup drive, then prove the copy matches',
      code: '$ rsync -a ~/Documents/ /mnt/backup/Documents/\n$ diff -rq ~/Documents /mnt/backup/Documents && echo "Backup matches"\nBackup matches',
    },
    check: {
      question: 'Backups run every night and report "success". What is the best evidence they actually work?',
      options: [
        'The green success message in the backup tool',
        'A recent test where you restored files and checked they opened correctly',
        'The backup drive is nearly full, so the data must be there',
        'Nobody has complained about lost files',
      ],
      correctIndex: 1,
      explanation:
        'Backups can "succeed" while copying the wrong folders or corrupted files. Only a restore test proves you can recover.',
    },
  },

  // ───────────── Track depth: Cloud & DevOps ─────────────
  {
    id: 't2-cloud-accounts-cost',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'cloud',
    title: 'Cloud Accounts: Shared Responsibility, Regions & Cost',
    durationMinutes: 17,
    summary:
      'Before building anything in the cloud, know who is responsible for what, where your resources live, and how to stop a surprise bill.',
    mentalModel:
      'Renting a flat: the landlord keeps the building standing, but locking your door and turning off the heating when you leave are your job. And the meter keeps running whether you are home or not.',
    keyConcepts: [
      'Shared responsibility: the provider secures the data centres; you secure what you build on them',
      'Protect the owner (root) login with MFA and do not use it for daily work',
      'Regions and availability zones: where resources run, and why spreading them improves resilience',
      'Pay-as-you-go: budgets, alerts and tags (owner, project, environment) keep costs visible',
    ],
    handsOnSnippet: {
      label: 'Check which identity you are using before you change anything (AWS CLI)',
      code: '$ aws sts get-caller-identity\n{\n    "UserId": "AIDA…",\n    "Account": "123456789012",\n    "Arn": "arn:aws:iam::123456789012:user/alex-admin"\n}\n# Not the root user: good. Tag everything you create:\n# owner=alex  project=portfolio  env=dev',
    },
    check: {
      question: 'You run a virtual machine on a cloud provider. Who is normally responsible for installing security updates on its operating system?',
      options: [
        'The cloud provider, automatically',
        'You, the customer',
        'Nobody; cloud machines do not need updates',
        'Your internet service provider',
      ],
      correctIndex: 1,
      explanation:
        'With virtual machines (infrastructure as a service), the provider runs the hardware and data centre, but the operating system and everything on it are yours to patch.',
    },
    linkedGame: 'cloud-architect',
  },
  {
    id: 't3-containers-cicd',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'cloud',
    title: 'Containers & CI/CD Pipelines',
    durationMinutes: 19,
    summary:
      'Containers package an app with everything it needs so it runs the same everywhere. CI/CD pipelines test and ship every change automatically.',
    mentalModel:
      'A container is a shipping container: whatever is inside, the cranes, ships and trucks handle it the same way. The pipeline is the port, checking every container before it is loaded.',
    keyConcepts: [
      'Image (the packaged recipe) vs container (a running copy of it)',
      'Image layers are cached: order Dockerfile steps from least to most frequently changed',
      'Continuous integration: build and test every change automatically',
      'Continuous delivery: ship tested changes in small steps, with a quick way to roll back',
    ],
    handsOnSnippet: {
      label: 'A small, cache-friendly Dockerfile for a Python app',
      code: 'FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD ["python", "app.py"]',
    },
    check: {
      question: 'Why does the Dockerfile copy requirements.txt and install dependencies before copying the rest of the code?',
      options: [
        'So Docker can reuse the cached dependency layer when only your code changes, making builds faster',
        'Because Docker requires files to be copied in alphabetical order',
        'So the container runs with administrator rights',
        'Because copying in that order encrypts the source code',
      ],
      correctIndex: 0,
      explanation:
        'Each instruction creates a layer. If requirements.txt has not changed, Docker reuses the installed-dependencies layer and only re-copies your code.',
    },
    linkedGame: 'cloud-architect',
  },

  // ───────────── Track depth: Cybersecurity ─────────────
  {
    id: 't2-phishing-social',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'security',
    title: 'Phishing & Social Engineering',
    durationMinutes: 15,
    summary:
      'Many attacks target people rather than computers. Learn the warning signs, how to verify safely, and why reporting matters more than blame.',
    mentalModel:
      'A con artist does not pick the lock. They phone pretending to be the landlord and ask you to open the door. The defence is to call the landlord back on a number you already have.',
    keyConcepts: [
      'Warning signs: urgency, secrecy, unusual requests (gift cards, payment changes), unexpected attachments',
      'Look-alike sender addresses and links whose real destination differs from the text',
      'Verify through a separate channel you already trust, never by replying',
      'Report, do not just delete: others may have received the same message',
    ],
    handsOnSnippet: {
      label: 'Spot the look-alike: what the email shows vs where it really comes from',
      code: 'Display name: "IT Support"\nFrom:         it-support@examp1e-helpdesk.com   <- "1" instead of "l"\nReply-To:     reset-team@another-domain.example <- replies go elsewhere\nLink text:    https://portal.example.com\nReal target:  http://portal-example.verify-login.example/  <- hover to see',
    },
    check: {
      question: 'Your manager emails asking you to urgently pay a new supplier invoice today. What is the safest way to check it is genuine?',
      options: [
        'Reply to the email and ask if it is really them',
        'Call your manager on the number in the company directory',
        'Click the invoice link to see if it looks professional',
        'Forward it to colleagues and ask what they think',
      ],
      correctIndex: 1,
      explanation:
        'Replying goes to the attacker if the email is fake. A separate channel you already trust is the only reliable check.',
    },
    linkedGame: 'ticket-queue',
  },
  {
    id: 't3-security-logs-triage',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'security',
    title: 'Security Logs & Alert Triage',
    durationMinutes: 18,
    summary:
      'Security analysts spend much of their day deciding which alerts matter. Learn what to look for in authentication logs and how to triage an alert with evidence.',
    mentalModel:
      'A smoke alarm goes off. Before evacuating the building, you check: is it burnt toast, or is there real smoke spreading? You decide fast, and you write down what you saw.',
    keyConcepts: [
      'Authentication logs record who logged in, from where, and whether it worked',
      'A SIEM collects logs from many systems and raises alerts when patterns match',
      'True positive vs false positive: most alerts turn out to be harmless, so triage quickly',
      'Triage questions: what happened, to whom, when, is it expected, and what else did that account do?',
    ],
    handsOnSnippet: {
      label: 'Count failed SSH logins by source IP (Ubuntu/Debian with auth.log)',
      code: '$ sudo grep "Failed password" /var/log/auth.log \\\n    | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -rn | head\n    412 203.0.113.45\n      3 198.51.100.7\n# On systems that only use journald:\n$ sudo journalctl -u ssh --since today | grep "Failed password"',
    },
    check: {
      question:
        'An alert shows 50 failed logins for one user, then one successful login from a country they have never logged in from. What do you check first?',
      options: [
        'Whether that successful login was really the user (travel, VPN?) and what the session did afterwards',
        'Nothing; the login succeeded, so the password was correct',
        'Delete the user account to be safe',
        'Block that entire country permanently',
      ],
      correctIndex: 0,
      explanation:
        'Many failures followed by a success is a classic sign of a guessed password. Confirm with the user through a trusted channel and look at what the session did.',
    },
    linkedGame: 'packet-router',
  },

  // ───────────── Track depth: Data & Analytics ─────────────
  {
    id: 't1-clean-data',
    tier: 1,
    tierLabel: 'Tier 1 · Foundations',
    track: 'data',
    title: 'From Spreadsheets to Tables: Clean, Consistent Data',
    durationMinutes: 15,
    summary:
      'Analysis is only as good as the data underneath. Learn how databases expect data to be shaped and the messy patterns to fix before you trust any total.',
    mentalModel:
      'A spreadsheet is a kitchen counter; a database table is a labelled pantry. In the pantry every jar holds one thing, every label means the same thing, and you can find anything quickly.',
    keyConcepts: [
      'One row per thing, one value per cell, one type per column',
      'A key that uniquely identifies each row (such as order_id)',
      'Common mess: blanks, duplicates, inconsistent spellings, mixed date formats',
      'Record every cleaning step so someone else can repeat it',
    ],
    handsOnSnippet: {
      label: 'Find customers entered more than once',
      code: "SELECT email, COUNT(*) AS copies\nFROM customers\nGROUP BY email\nHAVING COUNT(*) > 1\nORDER BY copies DESC;",
    },
    check: {
      question: 'A date column contains both "03/04/2026" and "2026-04-03". What is the risk?',
      options: [
        'None: both are valid dates',
        '"03/04" can mean 3 April or 4 March depending on the region, so monthly totals may be wrong',
        'Databases cannot store dates at all',
        'It only affects how the dates look when printed',
      ],
      correctIndex: 1,
      explanation:
        'Ambiguous formats silently move records between months. Convert everything to one unambiguous format such as YYYY-MM-DD.',
    },
    linkedGame: 'query-merge',
  },
  {
    id: 't3-dashboards-story',
    tier: 3,
    tierLabel: 'Tier 3 · Specialization',
    track: 'data',
    title: 'Dashboards That Answer a Question',
    durationMinutes: 17,
    summary:
      'A good dashboard answers one question clearly. Learn to choose measures that are not misleading, pick the right chart, and state the caveats.',
    mentalModel:
      'A dashboard is a car dashboard, not the engine manual: a few gauges the driver needs right now, each one honest about what it measures.',
    keyConcepts: [
      'Start from the decision it supports, then choose the measures',
      'Median vs average: one huge value can drag an average far from "typical"',
      'Bar charts should start at zero, or differences look bigger than they are',
      'Show the data source, date range and known gaps',
    ],
    handsOnSnippet: {
      label: 'Orders and average order value by region',
      code: 'SELECT region,\n       COUNT(*)              AS orders,\n       ROUND(AVG(total), 2)  AS avg_order\nFROM orders\nGROUP BY region\nORDER BY orders DESC;',
    },
    check: {
      question:
        'Average order value jumped this month because of one €50,000 order. Which measure better represents a typical order?',
      options: ['The median order value', 'The maximum order value', 'The sum of all orders', 'The number of orders'],
      correctIndex: 0,
      explanation:
        'The median is the middle value, so one extreme order barely moves it. Report the big order separately.',
    },
    linkedGame: 'query-merge',
  },

  // ───────────── Track depth: Software Engineering ─────────────
  {
    id: 't1-programming-basics',
    tier: 1,
    tierLabel: 'Tier 1 · Foundations',
    track: 'engineering',
    title: 'Programming Basics: Variables, Conditions & Loops',
    durationMinutes: 18,
    summary:
      'Almost every program is built from three ideas: storing values, making decisions, and repeating steps. Learn to read them in a few lines of Python.',
    mentalModel:
      'A recipe: ingredients are variables, "if the sauce is too thick, add water" is a condition, and "stir every minute for ten minutes" is a loop.',
    keyConcepts: [
      'Variables hold values: numbers, text, lists',
      'Conditions (if / else) choose what happens next',
      'Loops (for / while) repeat steps for each item',
      'Indentation in Python shows which lines belong together',
    ],
    handsOnSnippet: {
      label: 'Total only the orders over 10',
      code: 'orders = [12.5, 40.0, 7.25]\ntotal = 0\nfor amount in orders:\n    if amount > 10:\n        total += amount\nprint(total)   # 52.5',
    },
    check: {
      question: 'Using the code above, what would it print if orders = [5, 20]?',
      options: ['25', '20', '5', '0'],
      correctIndex: 1,
      explanation: 'Only 20 is greater than 10, so total becomes 20. The 5 is skipped by the condition.',
    },
  },
  {
    id: 't2-debugging-errors',
    tier: 2,
    tierLabel: 'Tier 2 · Core Practitioner',
    track: 'engineering',
    title: 'Debugging: Reading Errors & Stack Traces',
    durationMinutes: 16,
    summary:
      'Error messages look scary but usually say exactly what went wrong and where. Learn to read a stack trace and narrow a bug down step by step.',
    mentalModel:
      'A stack trace is a trail of footprints leading to where something fell over. Start where it fell (the last line), then follow the footprints back to see how it got there.',
    keyConcepts: [
      'In Python, read the last line first: the error type and message',
      'The lines above show the chain of calls, ending where the error happened',
      'Reproduce the bug reliably before changing anything',
      'Change one thing at a time, and add a test that fails before the fix',
    ],
    handsOnSnippet: {
      label: 'A Python stack trace',
      code: 'Traceback (most recent call last):\n  File "report.py", line 8, in <module>\n    print(average([]))\n  File "report.py", line 3, in average\n    return sum(values) / len(values)\nZeroDivisionError: division by zero',
    },
    check: {
      question: 'Based on the trace above, what is the real cause and a sensible fix?',
      options: [
        'average() divides by len(values), which is 0 for an empty list, so handle the empty case',
        'Python cannot divide numbers, so use a different language',
        'print() cannot print numbers, so convert the result to text',
        'Line 8 has a typo in the word "print"',
      ],
      correctIndex: 0,
      explanation:
        'The last line names the error; the line above it shows where. An empty list has length 0, so check for it before dividing.',
    },
  },
];


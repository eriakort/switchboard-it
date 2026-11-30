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
    illustrationId: 'hardware-bus',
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
    illustrationId: 'click-journey',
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
    illustrationId: 'troubleshooting-loop',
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
    illustrationId: 'tls-handshake',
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
    illustrationId: 'cloud-scale',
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
    illustrationId: 'git-workflow',
  },
];

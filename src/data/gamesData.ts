import {
  TicketScenario,
  CloudScenario,
  LogicGateChallenge,
  NetworkPacketTemplate,
  OutageScenario,
} from '../types';

export const LOGIC_GATE_CHALLENGES: LogicGateChallenge[] = [
  {
    id: 'lg-1',
    title: 'Dual Key Safety Interlock',
    tierLabel: 'Stage 1 · AND + OR',
    description:
      'Power the server node (Output = 1). Both branches entering the final AND gate must equal 1.',
    gateA: 'AND',
    gateB: 'OR',
    invertC: false,
    hint: 'Gate A (AND) requires both Switch A and Switch B ON. Gate B (OR) needs at least Switch C ON.',
  },
  {
    id: 'lg-2',
    title: 'Exclusive Redundancy Bus',
    tierLabel: 'Stage 2 · XOR + Inverted Guard',
    description:
      'Gate A is XOR (true only when A and B differ). Switch C passes through a NOT inverter before Gate B (AND).',
    gateA: 'XOR',
    gateB: 'AND',
    invertC: true,
    hint: 'Make Switch A and Switch B opposite states, and leave Switch C OFF so the NOT gate outputs 1.',
  },
  {
    id: 'lg-3',
    title: 'Failover Consensus Circuit',
    tierLabel: 'Stage 3 · OR + Inverted AND',
    description:
      'Activate the server using either A or B on the top branch while keeping the safety breaker C disengaged (OFF).',
    gateA: 'OR',
    gateB: 'AND',
    invertC: true,
    hint: 'Turn ON Switch A or Switch B (or both), and keep Switch C OFF.',
  },
];

export const PACKET_TEMPLATES: NetworkPacketTemplate[] = [
  // Wave 1: Foundations (Ports 443, 53, 23, 3306)
  {
    id: 'pkt-1',
    wave: 1,
    sourceIp: '198.51.100.14',
    destPort: 443,
    protocol: 'TCP',
    serviceName: 'HTTPS Web Request',
    payloadSummary: 'GET /dashboard (TLS 1.3 encrypted)',
    encrypted: true,
    expectedAction: 'web',
    reason: 'Port 443 is encrypted HTTPS traffic meant for the Web Application server.',
  },
  {
    id: 'pkt-2',
    wave: 1,
    sourceIp: '10.20.4.19',
    destPort: 53,
    protocol: 'UDP',
    serviceName: 'DNS Lookup',
    payloadSummary: 'Resolve api.internal -> A record',
    encrypted: false,
    expectedAction: 'infra',
    reason: 'Port 53 UDP from an internal host is a legitimate DNS lookup for the Infrastructure zone.',
  },
  {
    id: 'pkt-3',
    wave: 1,
    sourceIp: '203.0.113.88',
    destPort: 23,
    protocol: 'TCP',
    serviceName: 'Telnet Remote Shell',
    payloadSummary: 'Plaintext admin login attempt',
    encrypted: false,
    expectedAction: 'block',
    reason: 'Telnet (Port 23) sends passwords in plaintext and should always be blocked.',
  },
  {
    id: 'pkt-4',
    wave: 1,
    sourceIp: '185.220.101.9',
    destPort: 3306,
    protocol: 'TCP',
    serviceName: 'External MySQL Probe',
    payloadSummary: 'Direct database port scan from public IP',
    encrypted: false,
    expectedAction: 'block',
    reason: 'Never allow public external IPs to connect directly to database Port 3306.',
  },
  // Wave 2: Threat Signatures & Internal Admin
  {
    id: 'pkt-5',
    wave: 2,
    sourceIp: '10.20.1.5',
    destPort: 22,
    protocol: 'TCP',
    serviceName: 'Internal Bastion SSH',
    payloadSummary: 'Admin SSH via private VPN subnet (Ed25519 key)',
    encrypted: true,
    expectedAction: 'infra',
    reason: 'Port 22 SSH using key auth from the private internal subnet (10.20.x.x) belongs to Infra.',
  },
  {
    id: 'pkt-6',
    wave: 2,
    sourceIp: '192.0.2.77',
    destPort: 443,
    protocol: 'TCP',
    serviceName: 'HTTPS + SQLi Payload',
    payloadSummary: "POST /login user=' OR 1=1;--",
    encrypted: true,
    expectedAction: 'block',
    reason: "Even on Port 443, payloads containing SQL injection (' OR 1=1;--) must be dropped.",
  },
  {
    id: 'pkt-7',
    wave: 2,
    sourceIp: '172.16.8.40',
    destPort: 80,
    protocol: 'TCP',
    serviceName: 'Internal Health Check',
    payloadSummary: 'GET /healthz from internal load balancer',
    encrypted: false,
    expectedAction: 'web',
    reason: 'Internal load balancer health probes on Port 80 route cleanly to the Web App.',
  },
  {
    id: 'pkt-8',
    wave: 2,
    sourceIp: '45.155.205.12',
    destPort: 22,
    protocol: 'TCP',
    serviceName: 'Public SSH Brute Force',
    payloadSummary: 'Root password spray from unknown external IP',
    encrypted: true,
    expectedAction: 'block',
    reason: 'External public SSH attempts bypass the VPN/bastion policy and must be blocked.',
  },
  // Wave 3: Advanced Enforcement
  {
    id: 'pkt-9',
    wave: 3,
    sourceIp: '10.20.9.12',
    destPort: 5432,
    protocol: 'TCP',
    serviceName: 'App-to-Postgres Query',
    payloadSummary: 'TLS internal app query to PostgreSQL',
    encrypted: true,
    expectedAction: 'infra',
    reason: 'Private subnet (10.20.x.x) encrypted traffic to Port 5432 is valid internal DB traffic.',
  },
  {
    id: 'pkt-10',
    wave: 3,
    sourceIp: '198.51.100.205',
    destPort: 443,
    protocol: 'TCP',
    serviceName: 'Customer Checkout API',
    payloadSummary: 'POST /api/v1/orders (valid JWT + TLS)',
    encrypted: true,
    expectedAction: 'web',
    reason: 'Valid encrypted customer API traffic on Port 443 goes to the Web App.',
  },
  {
    id: 'pkt-11',
    wave: 3,
    sourceIp: '91.132.147.6',
    destPort: 445,
    protocol: 'TCP',
    serviceName: 'External SMB File Share',
    payloadSummary: 'Lateral SMBv1 exploit probe from internet',
    encrypted: false,
    expectedAction: 'block',
    reason: 'SMB Port 445 should never be reachable from the public internet.',
  },
  {
    id: 'pkt-12',
    wave: 3,
    sourceIp: '203.0.113.44',
    destPort: 80,
    protocol: 'TCP',
    serviceName: 'Unencrypted Public Login',
    payloadSummary: 'POST /admin/login plaintext password over HTTP',
    encrypted: false,
    expectedAction: 'block',
    reason: 'Sensitive admin logins over unencrypted Port 80 HTTP violate transport security policy.',
  },
];

export const OUTAGE_SCENARIOS: OutageScenario[] = [
  {
    id: 'outage-1',
    title: 'Incident #101: 502 Bad Gateway on Checkout',
    difficulty: 'Intro',
    symptom: 'Customers report "502 Bad Gateway" when loading the storefront. DNS and the gateway look reachable.',
    affectedService: 'checkout-api',
    initialTopology: {
      dns: 'nominal',
      gateway: 'nominal',
      app: 'down',
      db: 'nominal',
    },
    files: {
      '/var/log/nginx/error.log':
        '[error] upstream connect() failed (111: Connection refused) while connecting to upstream 127.0.0.1:8080\n[error] no live upstreams while connecting to upstream checkout-api',
    },
    commandOutputs: {
      ls: 'README.txt  /var/log/nginx/error.log  /etc/nginx/site.conf',
      'cat README.txt':
        'Runbook: Check /var/log/nginx/error.log and service status for checkout-api.',
      'cat /var/log/nginx/error.log':
        '[error] upstream connect() failed (111: Connection refused) while connecting to upstream 127.0.0.1:8080\n[error] no live upstreams while connecting to upstream checkout-api',
      'systemctl status checkout-api':
        '● checkout-api.service - Checkout Microservice\n   Loaded: loaded\n   Active: failed (Result: exit-code) since 06:12:04 UTC\n   Hint: Run "systemctl restart checkout-api" to recover.',
      'ss -tulpn':
        'LISTEN 0 128 0.0.0.0:443  nginx\nLISTEN 0 128 127.0.0.1:5432 postgres\n(Note: port 8080 is NOT listening)',
    },
    quickCommands: [
      'cat /var/log/nginx/error.log',
      'ss -tulpn',
      'systemctl status checkout-api',
      'systemctl restart checkout-api',
    ],
    hints: [
      'Read the web proxy error log using: cat /var/log/nginx/error.log',
      'Check which ports are listening with ss -tulpn or inspect systemctl status checkout-api.',
      'Bring the service back online with: systemctl restart checkout-api',
    ],
    fixCommand: 'systemctl restart checkout-api',
    successMessage:
      'checkout-api.service restarted and bound to port 8080. HTTP 200 OK traffic restored!',
    rootCauseSummary:
      'The reverse proxy (Nginx) was healthy, but the upstream checkout-api process had crashed and stopped listening on port 8080.',
  },
  {
    id: 'outage-2',
    title: 'Incident #204: Database Rejecting New Writes',
    difficulty: 'Intermediate',
    symptom: 'Users can read profiles, but saving any new order fails with "Could not write temp block".',
    affectedService: 'postgres-storage',
    initialTopology: {
      dns: 'nominal',
      gateway: 'nominal',
      app: 'degraded',
      db: 'down',
    },
    files: {
      '/var/log/postgres.log':
        'PANIC: could not write to file "pg_wal/000000010000000A": No space left on device',
    },
    commandOutputs: {
      ls: '/var/log/postgres.log  /var/backups/old-dump.tar.gz',
      'cat /var/log/postgres.log':
        'PANIC: could not write to file "pg_wal/000000010000000A": No space left on device',
      'df -h':
        'Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p1   50G   50G    0G 100% /var/lib/postgresql\n/dev/nvme0n1p2  100G   24G   76G  24% /',
      'ls -lh /var/backups':
        '-rw-r--r-- 1 root root 18G Nov 10 /var/backups/old-dump.tar.gz',
      'ps aux':
        'postgres  1102  1.2  4.5  postgres: writer process (waiting for disk)',
    },
    quickCommands: [
      'cat /var/log/postgres.log',
      'df -h',
      'ls -lh /var/backups',
      'rm /var/backups/old-dump.tar.gz',
    ],
    hints: [
      'Inspect the database log: cat /var/log/postgres.log',
      'Verify filesystem capacity with: df -h and inspect /var/backups.',
      'Free up 18GB immediately by removing the stale archive: rm /var/backups/old-dump.tar.gz',
    ],
    fixCommand: 'rm /var/backups/old-dump.tar.gz',
    successMessage:
      '18GB reclaimed on /dev/nvme0n1p1 (usage dropped from 100% to 64%). Postgres WAL writes resumed.',
    rootCauseSummary:
      'An 18GB stale backup archive filled the database volume to 100%, blocking write-ahead log (WAL) commits.',
  },
  {
    id: 'outage-3',
    title: 'Incident #309: Auth API Spiking at 99% CPU',
    difficulty: 'Advanced',
    symptom: 'Login requests take 14 seconds or time out. Network and disk look normal, but compute is pegged.',
    affectedService: 'auth-worker',
    initialTopology: {
      dns: 'nominal',
      gateway: 'degraded',
      app: 'down',
      db: 'nominal',
    },
    files: {
      '/var/log/auth.log':
        'WARN: Event loop blocked by runaway report-exporter (PID 4812)',
    },
    commandOutputs: {
      ls: '/var/log/auth.log',
      'cat /var/log/auth.log':
        'WARN: Event loop blocked by runaway report-exporter (PID 4812)',
      'df -h':
        'Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p1   80G   21G   59G  26% /',
      'ps aux':
        'USER       PID %CPU %MEM COMMAND\nwww-data  1024  3.1  2.0 node /srv/auth-server.js\nroot      4812 99.4 42.0 python3 /tmp/runaway-export.py',
      'dig auth.internal':
        'auth.internal. 60 IN A 10.24.0.12',
    },
    quickCommands: [
      'ps aux',
      'cat /var/log/auth.log',
      'df -h',
      'kill -9 4812',
    ],
    hints: [
      'Check active CPU consumers using: ps aux',
      'Notice PID 4812 (/tmp/runaway-export.py) is consuming 99.4% CPU and starving auth-server.',
      'Terminate the runaway process with: kill -9 4812',
    ],
    fixCommand: 'kill -9 4812',
    successMessage:
      'PID 4812 terminated. Host CPU dropped from 99.8% to 6.4%, and login latency normalized to 38ms.',
    rootCauseSummary:
      'A runaway background export script consumed 99.4% CPU on the auth node, starving legitimate login requests.',
  },
];

export const CLOUD_SCENARIOS: CloudScenario[] = [
  {
    id: 'cloud-1',
    title: 'Regional SaaS Launch',
    difficulty: 'Intermediate',
    clientBrief:
      'A growing B2B HR portal expects 12,000 req/s during Monday morning payroll, needs sub-60ms response times, 99.85% uptime, and a strict $1,450/mo budget.',
    targetRps: 12000,
    maxLatencyMs: 60,
    minAvailability: 99.85,
    maxMonthlyBudget: 1450,
    requiresSecurityWaf: true,
    insight:
      'Pairing an Edge CDN + Redis Cache eliminates most database round-trips, letting you meet strict latency and budget targets without oversizing compute.',
  },
  {
    id: 'cloud-2',
    title: 'Black Friday Flash Sale',
    difficulty: 'Advanced',
    clientBrief:
      'An e-commerce brand anticipates 45,000 req/s spikes with aggressive bot scraping. Must maintain latency ≤ 40ms, uptime ≥ 99.99%, and spend ≤ $2,500/mo.',
    targetRps: 45000,
    maxLatencyMs: 40,
    minAvailability: 99.99,
    maxMonthlyBudget: 2500,
    requiresSecurityWaf: true,
    insight:
      'To hit 99.99% availability at 45k req/s, you need edge protection (WAF + CDN), Multi-AZ Load Balancing, sufficient Compute replicas, Redis Caching, AND a Database Read Replica.',
  },
];

/**
 * Help-Desk Ticket Queue. Priority follows a common impact × urgency matrix:
 * P1 = high impact and urgent (many people or the business stopped),
 * P4 = low impact and not urgent. Organisations define these differently;
 * the game says so.
 */
export const TICKET_SCENARIOS: TicketScenario[] = [
  {
    id: 'ticket-checkout-down',
    from: 'Online sales team',
    subject: 'Checkout failing for every customer since 09:10',
    body: 'No customer has been able to pay on the website for about 20 minutes. Orders have dropped to zero.',
    impact: 'High: every customer, and the business is losing sales',
    urgency: 'High: losing money every minute',
    priority: 'P1',
    priorityReason:
      'Widespread and stopping the business. This is what P1 (critical) is for, and it usually triggers a major-incident process.',
    actions: [
      {
        label:
          'Confirm it is affecting everyone, declare a major incident and page the on-call engineers now, logging what you know so far.',
        best: true,
        feedback: 'Right. Your job at the help desk is fast confirmation and fast escalation, with a clear record.',
      },
      {
        label: 'Ask the customer who reported it to clear their browser cache and try again.',
        best: false,
        feedback: 'Fine for one user, but the report says every customer. That points to a server-side problem.',
      },
      {
        label: 'Wait 15 minutes to see whether it recovers by itself.',
        best: false,
        feedback: 'Every minute costs sales. Escalate now; you can always stand the incident down if it recovers.',
      },
    ],
    replies: [
      {
        text: 'Checkout has been down for all customers since 09:10. Our engineers are working on it now. Next update at 09:45, or sooner if it is fixed.',
        best: true,
        feedback: 'Clear: what is broken, since when, who is on it, and when they will hear next.',
      },
      {
        text: 'We are aware of some issues and are investigating.',
        best: false,
        feedback: 'Too vague. People need to know the scope and when the next update is coming.',
      },
      {
        text: 'Looks like the payment provider is having problems again, nothing we can do.',
        best: false,
        feedback: 'Blames a third party before you know the cause, and leaves the business with no plan.',
      },
    ],
  },
  {
    id: 'ticket-ceo-wifi',
    from: 'Executive assistant',
    subject: 'CEO\'s laptop won\'t connect to Wi-Fi, board meeting in 20 minutes',
    body: 'The CEO\'s laptop says "no internet". Everyone else in the office is fine. The board meeting starts in 20 minutes.',
    impact: 'Low to medium: one person (others are working normally)',
    urgency: 'High: a fixed deadline in 20 minutes',
    priority: 'P2',
    priorityReason:
      'Only one person is affected, so it is not P1, but the deadline makes it urgent. Many help desks treat this as P2 (high).',
    actions: [
      {
        label:
          'Get them working first: offer a wired connection, a hotspot or a spare laptop, then troubleshoot the Wi-Fi once the meeting is safe.',
        best: true,
        feedback: 'Right. With a hard deadline, a workaround comes first. The root cause can wait 20 minutes.',
      },
      {
        label: 'Reinstall the wireless driver.',
        best: false,
        feedback: 'This could work, or it could take longer than the 20 minutes you have. Secure a workaround first.',
      },
      {
        label: 'Book a technician visit for tomorrow morning.',
        best: false,
        feedback: 'This misses the deadline completely.',
      },
    ],
    replies: [
      {
        text: 'I\'m on my way. In the meantime, please plug into the network cable at the meeting-room desk if there is one. I\'ll have them online before the meeting either way.',
        best: true,
        feedback: 'Plain language, an immediate step they can take, and a commitment tied to their deadline.',
      },
      {
        text: 'The laptop is probably failing 802.11 association or not getting a DHCP lease. Try flushing the DNS cache.',
        best: false,
        feedback: 'Jargon-heavy, and it puts the work on a stressed person who is not technical.',
      },
      {
        text: 'Ticket logged. Someone will be in touch.',
        best: false,
        feedback: 'No timing, no reassurance, and nothing to try. Not what anyone wants 20 minutes before a board meeting.',
      },
    ],
  },
  {
    id: 'ticket-phishing-click',
    from: 'Accounts assistant',
    subject: 'Clicked a link in an email asking me to "verify my password"',
    body: 'I clicked the link, then it looked wrong so I closed it. I did not type anything. A colleague got the same email.',
    impact: 'Potentially high: other people received it too',
    urgency: 'High: others may still click it',
    priority: 'P2',
    priorityReason:
      'No confirmed compromise yet, but the risk could spread quickly. Treat it as high priority and follow the security process.',
    actions: [
      {
        label:
          'Thank them, follow the phishing process: report it to security with the email attached, and help find and remove other copies.',
        best: true,
        feedback: 'Right. Fast reporting protects everyone, and thanking them keeps people reporting.',
      },
      {
        label: 'Tell them it is fine because they did not type their password, and delete the email.',
        best: false,
        feedback: 'Some links are dangerous even without typing anything, and deleting it removes the evidence security needs.',
      },
      {
        label: 'Reset every password in the company straight away.',
        best: false,
        feedback: 'Highly disruptive and not targeted. Security decides on resets once they know what happened.',
      },
    ],
    replies: [
      {
        text: 'Thank you for reporting this, you did exactly the right thing. Please do not open the link again. Security is looking at it now and may ask you a couple of questions.',
        best: true,
        feedback: 'Reassuring, clear about what to do next, and it encourages future reporting.',
      },
      {
        text: 'You really should not click links in emails. Please be more careful.',
        best: false,
        feedback: 'Blaming people makes them less likely to report next time, and the help desk depends on reports.',
      },
      {
        text: 'Forwarded to security.',
        best: false,
        feedback: 'Accurate but cold, and it does not tell them what to do now.',
      },
    ],
  },
  {
    id: 'ticket-printer-jam',
    from: 'Floor 3 office manager',
    subject: 'Shared printer on floor 3 is jammed',
    body: 'The floor 3 printer is showing a paper jam. People are walking down to the floor 2 printer for now.',
    impact: 'Medium: about 20 people, but there is a workaround',
    urgency: 'Low to medium: annoying, not blocking',
    priority: 'P3',
    priorityReason:
      'Several people are affected, but the floor 2 printer is a working alternative. That makes it P3 (medium) in most help desks.',
    actions: [
      {
        label: 'Put a sign on it pointing to floor 2, then clear the jam or log it with the printer supplier if it is a hardware fault.',
        best: true,
        feedback: 'Right. Make the workaround obvious, then fix or hand off to the right supplier.',
      },
      {
        label: 'Escalate it to the network team.',
        best: false,
        feedback: 'A paper jam is not a network problem. Escalating to the wrong team wastes everyone\'s time.',
      },
      {
        label: 'Request a budget for a new printer.',
        best: false,
        feedback: 'Too big a response to a single jam. Check whether it is a one-off first.',
      },
    ],
    replies: [
      {
        text: 'Thanks. The floor 3 printer is out of action for now; please keep using floor 2. I\'ll update you when it is fixed, hopefully today.',
        best: true,
        feedback: 'Confirms the workaround and sets an expectation.',
      },
      {
        text: 'Printers are low priority, we will get to it when we can.',
        best: false,
        feedback: 'True that it is lower priority, but this wording makes people feel ignored.',
      },
      {
        text: 'Have you tried turning it off and on again?',
        best: false,
        feedback: 'A paper jam needs the paper removed. This sounds dismissive.',
      },
    ],
  },
  {
    id: 'ticket-new-starter',
    from: 'Marketing manager',
    subject: 'New starter on Monday needs an account and a laptop',
    body: 'Priya joins the marketing team next Monday. She will need an account, email and a laptop. (Today is Wednesday.)',
    impact: 'Low: one future user, nothing is broken',
    urgency: 'Low: due in five days',
    priority: 'P4',
    priorityReason:
      'This is a planned request, not a fault, with plenty of notice. Many help desks handle it as a P4 (low) service request, scheduled to be ready on time.',
    actions: [
      {
        label: 'Check the request is approved, then schedule the account and laptop setup so both are ready by Friday.',
        best: true,
        feedback: 'Right. Confirm approval, plan the work, and finish with a buffer before the start date.',
      },
      {
        label: 'Create her account now with admin rights so she can install whatever she needs.',
        best: false,
        feedback: 'Giving admin rights by default breaks least privilege. Give the access her role needs.',
      },
      {
        label: 'Do it on Monday morning when she arrives.',
        best: false,
        feedback: 'Her first morning would be spent waiting. Planned requests should be ready in advance.',
      },
    ],
    replies: [
      {
        text: 'Thanks, request received. Priya\'s account and laptop will be ready by Friday afternoon, and I\'ll send you her login details before then.',
        best: true,
        feedback: 'Confirms receipt, gives a date, and says what happens next.',
      },
      {
        text: 'Please raise this through the self-service portal instead.',
        best: false,
        feedback: 'If a portal exists, point them to it kindly next time, but do not bounce a valid request.',
      },
      {
        text: 'Noted.',
        best: false,
        feedback: 'They still do not know whether it will be ready on Monday.',
      },
    ],
  },
];

import {GameId, IllustrationId} from '../types';

export interface ModuleTransitionNote {
  connection: string;
  leverageTip: string;
}

export interface GameTransitionNote {
  whyThisFitsYou: string;
  familiarScenario: string;
}

export interface BackgroundBridgeProfile {
  backgroundId: string;
  shortLabel: string;
  familiarAnchor: string;
  headStartModuleIds: string[];
  priorityStretchModuleIds: string[];
  illustrationBridges: Record<IllustrationId, string>;
  moduleBridges: Record<string, ModuleTransitionNote>;
  gameBridges: Record<GameId, GameTransitionNote>;
}

const DEFAULT_FALLBACK_NOTE: ModuleTransitionNote = {
  connection:
    'Every system in IT follows cause-and-effect inputs, permissions, and verification—just like organized operations in any industry.',
  leverageTip:
    'Tie each technical term back to one real-world workflow you already manage before memorizing commands.',
};

export const BACKGROUND_BRIDGES: Record<string, BackgroundBridgeProfile> = {
  'service-retail': {
    backgroundId: 'service-retail',
    shortLabel: 'Service & Hospitality',
    familiarAnchor: 'Front-Desk Triage, Guest Recovery & Floor Pacing',
    headStartModuleIds: [
      't0-troubleshooting-mindset',
      't1-helpdesk-tickets',
      't2-identity-accounts',
      't2-phishing-social',
      't0-first-click-network',
      't3-backup-recovery',
    ],
    priorityStretchModuleIds: [
      't2-linux-cli',
      't1-binary-hardware',
      't1-os-filesystem',
      't2-git-sql',
    ],
    illustrationBridges: {
      'hardware-bus':
        'Just like a restaurant line: CPU is the cook executing tickets, RAM is the open prep counter (cleared at close/reboot), and SSD is the walk-in storage holding inventory overnight.',
      'os-layers':
        'Operating system permissions mirror staff keys: cashiers run the register (Standard User), while only shift managers unlock the safe or voids (Administrator/root).',
      'click-journey':
        'Think of hotel concierge routing: DHCP hands your phone a room keycard (local IP), DNS checks the directory for street coordinates, and the router dispatches the cab.',
      'troubleshooting-loop':
        'You already do this every shift: ask what changed ("is it one table or the whole dining room?"), test the simplest fix first, verify the guest is happy, and leave a shift note.',
      'binary-bits':
        'Like dining-room table switches or ticket tallies, eight simple on/off switches combine cleanly to spell every letter and number on a POS receipt.',
      'ports-doors':
        'An IP address finds the hotel building; Port numbers work like suite doors—443 goes to the encrypted front desk, 22 is the staff-only maintenance entrance.',
      'cli-logs':
        'A browser "502 error" is like a vague "kitchen backed up" rumor. Checking logs is walking straight to the expediter ticket rail to see which specific station stalled.',
      'firewall-shield':
        'A firewall acts like a strict venue host with a guest list: only expected visitors on approved doors (HTTPS 443) get seated; uninvited scanners are turned away at the rope.',
      'git-workflow':
        'Testing menu changes in a private staging binder (Git branch) before printing new laminated menus for customers (merging to main) prevents mid-dinner chaos.',
      'tls-handshake':
        'Zero Trust works like verifying ID at both the bar and the VIP room: knowing who walked in the front door does not grant automatic access to every back office.',
      'rest-api-status':
        '401 is "please show your membership card first"; 403 is "your membership is valid, but that door is Managers Only"; 200 OK is handing over the exact order.',
      'cloud-scale':
        'A Load Balancer is a host seating guests evenly across four open servers instead of piling all 40 arrivals onto one overwhelmed waiter.',
      'observability-pillars':
        'Metrics are wait-time alarms ("15+ min wait"), Logs are the exact timestamped ticket note, and Traces follow one order from host stand to kitchen to see which step stalled.',
      'data-pipeline':
        'Keep heavy end-of-month audits off the live cash register (OLTP) so shoppers never wait in line while finance runs reports on an isolated copy (OLAP).',
    },
    moduleBridges: {
      't0-hardware-anatomy': {
        connection:
          'Think of your service counter: CPU is the teammate handling requests, RAM is active counter space holding open orders, and SSD is the back stockroom.',
        leverageTip:
          'When customers say a laptop is "slow," connect it directly to counter clutter (RAM full) rather than guessing the stockroom (SSD) is broken.',
      },
      't0-os-files-permissions': {
        connection:
          'Just like manager overrides on a register, Least Privilege ensures everyday staff accounts cannot accidentally wipe system-wide settings.',
        leverageTip:
          'Frame account permissions in interviews using your real experience managing register/keycard access boundaries.',
      },
      't0-troubleshooting-mindset': {
        connection:
          'Calmly asking "is this happening for one user or the whole floor?" mirrors how you isolate single-table complaints from kitchen-wide delays.',
        leverageTip:
          'You already have the hardest part of IT support mastered—pairing structured investigation with calm human empathy.',
      },
      't1-helpdesk-tickets': {
        connection:
          'Priority (P1–P4) and clear user updates mirror shift triage: handle a register outage affecting everyone before a single squeaky chair, and keep guests informed.',
        leverageTip:
          'Use plain-English status updates without blaming users—this skill immediately sets hospitality veterans apart on help desks.',
      },
      't2-linux-cli': {
        connection:
          'Reading server logs in the terminal is just like reading raw POS error receipts instead of staring at a frozen touchscreen.',
        leverageTip:
          'Practice reading one log error line at a time; focus on the timestamp and "refused" or "denied" clue.',
      },
      't2-identity-accounts': {
        connection:
          'Verifying a caller’s identity before resetting their password protects company accounts the exact way verifying ID protects refunds or hotel room keys.',
        leverageTip:
          'Never skip identity verification under pressure from an impatient VIP caller—protocol protects both of you.',
      },
      't2-phishing-social': {
        connection:
          'Urgent "manager says wire gift cards now" scams abuse politeness and rush—the exact social cues hospitality pros learn to spot in person.',
        leverageTip:
          'Trust that uneasy gut feeling about artificial urgency and always verify out-of-band.',
      },
    },
    gameBridges: {
      'day1-builder': {
        whyThisFitsYou: 'Connects physical workstation setup to what happens every time a guest or coworker clicks a link.',
        familiarScenario: 'Setting up a new front-desk terminal and getting it online cleanly before opening shift.',
      },
      'ticket-queue': {
        whyThisFitsYou: 'Direct superpower match: you already know how to weigh urgency vs impact while writing calm, respectful updates.',
        familiarScenario: 'Morning rush queue with VIP lockouts, whole-floor Wi-Fi drops, and polite single-user requests.',
      },
      'binary-circuit': {
        whyThisFitsYou: 'Demystifies how screen clicks and text become simple switches underneath.',
        familiarScenario: 'Translating everyday keyboard letters into clean machine codes step by step.',
      },
      'packet-router': {
        whyThisFitsYou: 'Works just like front-door guest-list screening: welcome valid visitors and refuse suspicious traffic.',
        familiarScenario: 'Acting as the calm gateway bouncer checking IDs, ports, and intentions.',
      },
      'query-merge': {
        whyThisFitsYou: 'Builds comfort filtering issue tables cleanly before touching production settings.',
        familiarScenario: 'Pulling open high-urgency incidents across teams so nothing falls through shift handoff.',
      },
      'outage-responder': {
        whyThisFitsYou: 'Applies your calm under-pressure troubleshooting instincts inside a real Linux server terminal.',
        familiarScenario: 'Finding out why the checkout portal suddenly went down right in the middle of peak traffic.',
      },
      'cloud-architect': {
        whyThisFitsYou: 'Shows how staffing/capacity planning behind the scenes stops customer wait lines before they start.',
        familiarScenario: 'Scaling lanes and pre-staged popular items for a holiday rush.',
      },
    },
  },

  'finance-ops': {
    backgroundId: 'finance-ops',
    shortLabel: 'Finance & Audit',
    familiarAnchor: 'Double-Entry Ledgers, Reconciliation & Anomaly Detection',
    headStartModuleIds: [
      't1-clean-data',
      't2-git-sql',
      't2-cloud-accounts-cost',
      't3-dashboards-story',
      't4-data-pipelines',
      't4-architecture-tradeoffs',
    ],
    priorityStretchModuleIds: [
      't0-hardware-anatomy',
      't1-internet-dns',
      't2-linux-cli',
      't2-firewalls-ports',
    ],
    illustrationBridges: {
      'hardware-bus':
        'CPU acts like the calculator running formulas; RAM is your open unsaved spreadsheet session; SSD is the saved close-of-month ledger stored safely off-power.',
      'os-layers':
        'Role permissions mirror segregation of duties: standard staff record entries (Standard User), while only auditors/controllers change ledger locks (Administrator).',
      'click-journey':
        'DHCP issues a temporary tracking ID (IP), DNS matches a vendor name to its routing number (IP lookup), and the Router clears the packet transfer.',
      'troubleshooting-loop':
        'Tracing a failed web workflow works like reconciling a penny discrepancy: narrow which period/batch broke, verify the balance, and document the audit trail.',
      'binary-bits':
        'Place values (128, 64, 32...) follow exact base-2 accounting—like coin denominations that add up cleanly to one exact balance.',
      'ports-doors':
        'An IP address identifies the bank building; Ports separate public customer counters (:443) from locked treasury vaults (:5432 database).',
      'cli-logs':
        'Reading `/var/log` in Linux is scanning the raw general journal when the executive dashboard summary displays an unexplained error code.',
      'firewall-shield':
        'Default-deny firewalls mirror dual-control approval policies: deny all transfers unless source account, destination port, and protocol explicitly match policy.',
      'git-workflow':
        'A Git branch is a draft audit workpaper—peer-reviewed via Pull Request before posting permanently to the general ledger (`main`).',
      'tls-handshake':
        'Checking a TLS certificate works like verifying notarized bank signatures before wiring funds across an untrusted courier network.',
      'rest-api-status':
        'HTTP status codes work like ACH return codes: 200 clears cleanly, 401 means missing signature, 403 means unauthorized signer, 503 means clearinghouse down.',
      'cloud-scale':
        'FinOps + Caching is pure margin optimization: caching frequent price lookups in Redis cuts expensive database compute spend dramatically.',
      'observability-pillars':
        'p99 latency matters just like outlier fraud transactions—clean monthly averages easily conceal severe tail slowdowns impacting VIP checkouts.',
      'data-pipeline':
        'Idempotent `ON CONFLICT` upserts enforce exact accounting integrity: re-running a failed batch never double-books revenue.',
    },
    moduleBridges: {
      't1-clean-data': {
        connection:
          'Moving from messy Excel tabs to normalized database tables uses the exact same primary keys and data hygiene you enforce before close.',
        leverageTip:
          'You already spot inconsistent date formats, duplicate IDs, and null fields faster than most CS graduates.',
      },
      't2-git-sql': {
        connection:
          'SQL `WHERE`, `JOIN`, and `GROUP BY` are cleaner, repeatable versions of VLOOKUP/XLOOKUP and Pivot Tables—with an audit-ready Git trail.',
        leverageTip:
          'Think of every `JOIN` as reconciling two ledgers on an Invoice ID or Customer ID.',
      },
      't2-cloud-accounts-cost': {
        connection:
          'Cloud FinOps treats idle servers, orphaned storage, and unbudgeted compute spikes like unapproved departmental SaaS burn.',
        leverageTip:
          'Pair budget alerts with engineering trade-offs—companies actively seek technologists who speak both uptime and dollars.',
      },
      't3-dashboards-story': {
        connection:
          'Board-ready metrics always start with a specific decision question (e.g., cash runway or variance)—never 20 noisy charts.',
        leverageTip:
          'Always verify source totals in SQL first before trusting any executive chart.',
      },
      't4-data-pipelines': {
        connection:
          'Idempotency guarantees that retrying an interrupted nightly job will never double-count yesterday’s financial totals.',
        leverageTip:
          'Compare OLTP vs OLAP directly to cash registers vs audited quarterly reporting warehouses.',
      },
      't4-architecture-tradeoffs': {
        connection:
          'Adding extra cloud nodes only makes sense when the SLA gain justifies the monthly op-ex line item.',
        leverageTip:
          'Use cost-per-request reasoning—it is rare in junior engineers and immediately signals maturity.',
      },
    },
    gameBridges: {
      'day1-builder': {
        whyThisFitsYou: 'Gives clear physical clarity on where live unsaved calculations sit vs saved ledger storage.',
        familiarScenario: 'Auditing every machine part and routing hop inside an end-to-end transaction.',
      },
      'ticket-queue': {
        whyThisFitsYou: 'Applies materiality and risk ranking to support escalations cleanly.',
        familiarScenario: 'Distinguishing high-materiality outages from routine single-user inquiries.',
      },
      'binary-circuit': {
        whyThisFitsYou: 'Turns binary into structured base-2 ledger math and clear conditional rules.',
        familiarScenario: 'Balancing exact power-of-2 column totals like a digital abacus.',
      },
      'packet-router': {
        whyThisFitsYou: 'Matches compliance-style exception filtering against strict security policy.',
        familiarScenario: 'Flagging unencrypted transfers and unauthorized direct ledger port hits.',
      },
      'query-merge': {
        whyThisFitsYou: 'Your strongest arena: filter relational incident tables with SQL precision, then release via peer-reviewed control gates.',
        familiarScenario: 'Reconciling slow billing databases and shipping an audited timeout configuration fix.',
      },
      'outage-responder': {
        whyThisFitsYou: 'Practice root-cause variance investigation on live servers instead of spreadsheets.',
        familiarScenario: 'Pinpointing a full disk halting new billing transactions cleanly.',
      },
      'cloud-architect': {
        whyThisFitsYou: 'Directly exercises Cloud FinOps—hitting strict performance SLAs without breaking the monthly budget ceiling.',
        familiarScenario: 'Optimizing infrastructure spend per thousand requests under a hard $ cap.',
      },
    },
  },

  'compliance-health': {
    backgroundId: 'compliance-health',
    shortLabel: 'Healthcare & Compliance',
    familiarAnchor: 'Clinical Triage, Chain-of-Custody & Privacy Safeguards',
    headStartModuleIds: [
      't0-os-files-permissions',
      't0-troubleshooting-mindset',
      't2-firewalls-ports',
      't2-phishing-social',
      't3-iam-tls',
      't3-security-logs-triage',
    ],
    priorityStretchModuleIds: [
      't1-binary-hardware',
      't2-git-sql',
      't2-linux-cli',
      't3-cloud-scaling',
    ],
    illustrationBridges: {
      'hardware-bus':
        'CPU processes vitals, RAM holds the active chart currently on the monitor, and encrypted SSD keeps patient records secure when workstations power down.',
      'os-layers':
        'OS user permissions mirror HIPAA/clinical role barriers: only authorized clinicians open restricted chart controls (root/Admin), isolating risks.',
      'click-journey':
        'DHCP assigns a clinic terminal badge, DNS matches patient portal names to server addresses, and encrypted Port 443 seals the chart during transit.',
      'troubleshooting-loop':
        'This mirrors clinical triage 1-to-1: check scope and vitals first, rule out common causes systematically, confirm recovery, and chart the intervention.',
      'binary-bits':
        'Every sensor pulse and access flag boils down to clean ON/OFF states combined into predictable digital records.',
      'ports-doors':
        'An IP locates the hospital campus; Ports enforce department doors—visitors enter Lobby (:443), while internal Pharmacy (:5432 DB) stays behind badge locks.',
      'cli-logs':
        'Reading system error logs is checking diagnostic lab telemetry directly rather than treating symptoms blindly from a generic warning.',
      'firewall-shield':
        'Firewalls apply strict isolation protocols: inspect every packet credential at the unit door and block exposed unencrypted traffic before contamination spreads.',
      'git-workflow':
        'Just like dual-signer medication checks before administration, Pull Requests require independent verification before updating live clinical systems.',
      'tls-handshake':
        'Authentication verifies your staff badge; Authorization enforces minimum-necessary access; TLS seals records in tamper-evident transit envelopes.',
      'rest-api-status':
        '401 means "no badge scanned"; 403 means "valid staff badge, wrong department clearance"; 200 OK documents a verified, permitted chart lookup.',
      'cloud-scale':
        'Multi-AZ redundancy mirrors backup hospital generators and secondary ICU capacity so one wing outage never interrupts critical care.',
      'observability-pillars':
        'Metrics are bedside vitals alarms, Logs are exact charted timestamps, and Traces follow the specimen path end-to-end to see where delay occurred.',
      'data-pipeline':
        'Keep heavy research/reporting queries off live clinical EHR terminals so bedside clinicians never experience database lock delays.',
    },
    moduleBridges: {
      't0-os-files-permissions': {
        connection:
          'Least Privilege in Linux/Windows is identical to Minimum-Necessary Access under HIPAA and strict healthcare privacy rules.',
        leverageTip:
          'You already understand why shared passwords and overly broad admin permissions create audit failures.',
      },
      't2-firewalls-ports': {
        connection:
          'Default-deny policies enforce clean perimeter quarantine—only clinically required ports open, while exposed DB ports stay sealed.',
        leverageTip:
          'Treat every exposed port like an unlocked external door to restricted records.',
      },
      't3-iam-tls': {
        connection:
          'Separating identity (`Authentication`) from clearance (`Authorization`) works identically to hospital badge verification and scope-of-practice rules.',
        leverageTip:
          'Security hiring managers value compliance discipline because careless shortcuts cause most breaches.',
      },
      't2-phishing-social': {
        connection:
          'Social engineering preys on helpfulness and authority pressure—skills you already defend against during phone verification and chart privacy checks.',
        leverageTip:
          'Bring concrete verification protocols you used on the job into cybersecurity interviews.',
      },
      't3-security-logs-triage': {
        connection:
          'Triaging impossible logins and malware alerts mirrors clinical differential diagnosis: rule out false alarms first, contain true positives, preserve chain of custody.',
        leverageTip:
          'Always document exact timestamps cleanly—post-incident audits depend on clear timelines.',
      },
    },
    gameBridges: {
      'day1-builder': {
        whyThisFitsYou: 'Translates workstation hardware and encrypted portal lookups into clear visual steps.',
        familiarScenario: 'Commissioning a clinic station and verifying secure encrypted transport.',
      },
      'ticket-queue': {
        whyThisFitsYou: 'Directly mirrors clinical triage: prioritize critical safety/outage impact before minor annoyances.',
        familiarScenario: 'Sorting critical hospital-wide access blocks vs routine single-desk issues.',
      },
      'binary-circuit': {
        whyThisFitsYou: 'Explains the deterministic boolean interlock checks inside medical/security hardware.',
        familiarScenario: 'Testing multi-condition safety interlocks before granting green light.',
      },
      'packet-router': {
        whyThisFitsYou: 'Your core domain fit: inspect every packet badge and drop unauthorized external database/plaintext access.',
        familiarScenario: 'Defending restricted clinical records against unencrypted Telnet & DB probes.',
      },
      'query-merge': {
        whyThisFitsYou: 'Applies dual-verification audit standards (SQL isolation + mandatory PR peer signoff).',
        familiarScenario: 'Reviewing critical incident logs and enforcing verified change-control signoff.',
      },
      'outage-responder': {
        whyThisFitsYou: 'Uses calm systematic triage—inspect vitals (`df -h`, logs) before prescribing the fix.',
        familiarScenario: 'Stabilizing a failing portal using evidence-based diagnostics and clean notes.',
      },
      'cloud-architect': {
        whyThisFitsYou: 'Teaches high-availability redundancy and Edge WAF security protections for sensitive systems.',
        familiarScenario: 'Designing 99.99% uptime HIPAA-safe healthcare architecture within budget.',
      },
    },
  },

  'logistics-supply': {
    backgroundId: 'logistics-supply',
    shortLabel: 'Operations & Logistics',
    familiarAnchor: 'Dispatch Routing, Bottlenecks & SLA Uptime',
    headStartModuleIds: [
      't0-first-click-network',
      't3-cloud-scaling',
      't3-containers-cicd',
      't4-observability-sre',
      't4-architecture-tradeoffs',
      't4-data-pipelines',
    ],
    priorityStretchModuleIds: [
      't1-binary-hardware',
      't2-git-sql',
      't3-iam-tls',
      't1-programming-basics',
    ],
    illustrationBridges: {
      'hardware-bus':
        'CPU is the sorting hub, RAM is active loading-dock staging space, SSD is long-term warehouse pallet racking, and PSU is generator power.',
      'os-layers':
        'The Operating System acts as Yard Control—assigning dock time, tracking inventory paths, and checking driver credentials at the gate.',
      'click-journey':
        'Packets ship like tracked freight: DHCP prints the return dock label, DNS resolves the destination warehouse address, and the Router picks the highway.',
      'troubleshooting-loop':
        'This matches supply-chain root-cause analysis: determine whether delay is one truck or an entire regional hub before rerouting freight.',
      'binary-bits':
        'Like barcode stripes or routing switches, eight clean ON/OFF flags encode exact package IDs and routing destinations.',
      'ports-doors':
        'An IP address is the distribution center street address; Port numbers are specific bay doors (Receiving :443, Express Dispatch :53, Freight Vault :5432).',
      'cli-logs':
        'Terminal error logs act like carrier scan exceptions—showing the exact stalled conveyor bay (:8080) instead of a vague "delayed" notice.',
      'firewall-shield':
        'Edge firewalls run customs inspection: verify bill-of-lading headers and quarantine suspicious unmanifested cargo at the perimeter.',
      'git-workflow':
        'Staging new routing software in an isolated test lane (Git branch) ensures zero dropped shipments on live dispatch routes (`main`).',
      'tls-handshake':
        'Tamper-evident container seals + verified courier manifests prevent cargo interception between origin and destination hubs.',
      'rest-api-status':
        'HTTP status codes mirror EDI shipping acknowledgments: 200 Delivered, 401 Unverified Carrier, 403 Restricted Hazmat Bay, 503 Dock Full.',
      'cloud-scale':
        'A Load Balancer is a dispatch coordinator balancing trucks across open bays, while Redis Cache stores top-selling SKUs right by the front loading door.',
      'observability-pillars':
        'Metrics watch dock SLA breaches, Logs record scan timestamps, and Traces reveal whether slowness hit customs, sorting, or last-mile delivery.',
      'data-pipeline':
        'Automated idempotent pipelines prevent duplicate manifests when a regional scanner loses signal and replays the same batch twice.',
    },
    moduleBridges: {
      't0-first-click-network': {
        connection:
          'Switches move boxes inside one local warehouse; Routers forward freight onto highways between cities using DNS directories.',
        leverageTip:
          'Picture packets literally as shipping envelopes with source/destination IP labels and port bay numbers.',
      },
      't3-cloud-scaling': {
        connection:
          'Load balancers prevent single-bay pileups, CDNs pre-stage inventory in regional depots near customers, and Redis prevents warehouse gridlock.',
        leverageTip:
          'You already understand queue depth, surge capacity, and single points of failure better than most software beginners.',
      },
      't3-containers-cicd': {
        connection:
          'Docker containers work exactly like standardized intermodal shipping containers—every port crane (cloud host) lifts them identically without repacking.',
        leverageTip:
          'Automated CI/CD pipelines act like automated warehouse QA belts before freight leaves the dock.',
      },
      't4-observability-sre': {
        connection:
          'p99 tail latency and 99.95% SLAs are the exact digital equivalent of on-time delivery SLAs and dock dwell-time bottlenecks.',
        leverageTip:
          'SRE teams love operations backgrounds because you measure end-to-end throughput rather than guessing.',
      },
      't4-architecture-tradeoffs': {
        connection:
          'Every extra regional depot adds uptime AND monthly carrying cost—principal engineers balance both just like supply-chain directors.',
        leverageTip:
          'Spot where adding a cheap buffer (Cache/CDN) eliminates an expensive bottleneck (extra DB capacity).',
      },
    },
    gameBridges: {
      'day1-builder': {
        whyThisFitsYou: 'Maps workstation anatomy and network hops cleanly to hub-and-spoke freight flow.',
        familiarScenario: 'Wiring local staging docks and dispatching outbound shipments.',
      },
      'ticket-queue': {
        whyThisFitsYou: 'Balances urgent SLA-breaking disruptions ahead of single-bay hiccups.',
        familiarScenario: 'Dispatching floor-wide fleet blockers vs routine individual requests.',
      },
      'binary-circuit': {
        whyThisFitsYou: 'Shows how routing switches and automated gate interlocks work underneath.',
        familiarScenario: 'Configuring multi-condition automated conveyor diverters.',
      },
      'packet-router': {
        whyThisFitsYou: 'Pure customs/dock gate routing: forward manifest freight to the right bay and quarantine bad loads.',
        familiarScenario: 'Managing high-wave traffic bursts across web, infra, and blocked bays.',
      },
      'query-merge': {
        whyThisFitsYou: 'Finds delayed shipment routes (`> 800ms`) fast and deploys routing updates safely.',
        familiarScenario: 'Isolating congested lanes in a dispatch table and merging verified updates.',
      },
      'outage-responder': {
        whyThisFitsYou: 'Diagnoses bottlenecks along a 4-stage pipeline (`DNS -> Gateway -> App -> DB`) just like finding a jammed sorting hub.',
        familiarScenario: 'Clearing backed-up warehouse space (`df -h`) and restarting stalled belts.',
      },
      'cloud-architect': {
        whyThisFitsYou: 'Your signature arena: distribute surge traffic across regional CDNs, Load Balancers, and caches under SLA & budget targets.',
        familiarScenario: 'Preventing Black Friday traffic gridlock across multi-region hubs.',
      },
    },
  },

  'teaching-creative': {
    backgroundId: 'teaching-creative',
    shortLabel: 'Education, Writing & Design',
    familiarAnchor: 'Mental Models, Structured Revision & User Empathy',
    headStartModuleIds: [
      't1-helpdesk-tickets',
      't1-programming-basics',
      't2-git-sql',
      't3-api-testing',
      't3-dashboards-story',
      't0-os-files-permissions',
    ],
    priorityStretchModuleIds: [
      't1-internet-dns',
      't2-firewalls-ports',
      't2-linux-cli',
      't4-observability-sre',
    ],
    illustrationBridges: {
      'hardware-bus':
        'CPU is the author synthesizing drafts, RAM is the clean classroom whiteboard cleared between periods, and SSD is the filing cabinet storing lesson plans.',
      'os-layers':
        'Operating systems organize nested project folders cleanly while separating student access (Standard) from curriculum admin rights (root).',
      'click-journey':
        'DNS acts like a library card catalog—turning a book title (domain name) into an exact shelf coordinate (IP address) so browsers fetch pages cleanly.',
      'troubleshooting-loop':
        'Debugging mirrors grading an essay or critiquing a layout: isolate which paragraph fails clarity, change one variable, confirm comprehension, update the rubric.',
      'binary-bits':
        'ASCII literally translates Morse-like ON/OFF pulses into letters (`65 = "A"`), bridging physical circuits straight to written language.',
      'ports-doors':
        'An IP locates a university building; Port numbers label specific classrooms (:443 Lecture Hall, :53 Directory Desk, :22 Faculty Lounge).',
      'cli-logs':
        'Server error logs tell the literal uncut story behind why a published app failed, replacing generic spinner icons with exact diagnostics.',
      'firewall-shield':
        'Editorial style rules and firewall policies both enforce clear boundaries—only structured, permitted inputs make it into final publication.',
      'git-workflow':
        'Git branches are just Track Changes / revision drafts: work safely on your draft copy, gather peer review (Pull Request), then publish to `main`.',
      'tls-handshake':
        'Signed TLS certificates act like publisher watermarks—proving an interactive webpage really comes from the verified source without alteration.',
      'rest-api-status':
        'REST APIs are strict grammar contracts between UI and backend: 200 OK means well-formed and allowed; 401/403 enforce clear permission rules.',
      'cloud-scale':
        'Keeping commonly needed handouts (Redis cache) at the classroom door saves constant trips down to the archive basement (Database).',
      'observability-pillars':
        'Metrics are quiz pass-rate drops, Logs are specific student errors on Question 4, and Traces show where comprehension stalled step by step.',
      'data-pipeline':
        'Keep heavy gradebook reporting isolated from live test-taking databases so live student submissions never lag.',
    },
    moduleBridges: {
      't1-programming-basics': {
        connection:
          'Variables are labeled storage boxes, `if/else` conditions are lesson-plan rubrics, and loops are grading a stack of 30 papers using the same rule.',
        leverageTip:
          'Your skill naming concepts clearly makes your code far easier for teams to read and maintain.',
      },
      't2-git-sql': {
        connection:
          'Git works just like versioned editorial drafts with peer review (`Pull Requests`), preventing accidental overwrites to published live work.',
        leverageTip:
          'Write descriptive commit messages just like clear editor notes—engineering teams prize readable commit histories.',
      },
      't3-api-testing': {
        connection:
          'Automated QA checks act like automated proofreading rubrics catching broken contracts before readers ever see them.',
        leverageTip:
          'Use your user empathy to catch edge cases developers often overlook.',
      },
      't3-dashboards-story': {
        connection:
          'Designing clear charts uses pure visual storytelling: lead with one sharp question and clear hierarchy rather than overwhelming clutter.',
        leverageTip:
          'Great UX/editorial instincts turn raw database rows into executive decisions immediately.',
      },
      't2-debugging-errors': {
        connection:
          'Reading stack traces works like proofreading footnotes from bottom to top—spot the line number where the grammar broke.',
        leverageTip:
          'Never skip the actual error message; treat it as the first clue rather than failure.',
      },
    },
    gameBridges: {
      'day1-builder': {
        whyThisFitsYou: 'Turns invisible hardware and networking concepts into clear visual cause-and-effect stories.',
        familiarScenario: 'Explaining step-by-step how a browser request travels from click to screen.',
      },
      'ticket-queue': {
        whyThisFitsYou: 'Highlights your clearest edge: calm, jargon-free human communication during stressful disruptions.',
        familiarScenario: 'Explaining technical setbacks cleanly to confused non-technical staff.',
      },
      'binary-circuit': {
        whyThisFitsYou: 'Connects binary switches directly to ASCII alphabet characters (`A`, `I`) and simple logical rules.',
        familiarScenario: 'Seeing how written language encodes cleanly inside hardware.',
      },
      'packet-router': {
        whyThisFitsYou: 'Builds visual intuition for network safety rules without dry textbook memorization.',
        familiarScenario: 'Checking incoming envelopes against clear editorial/security rules.',
      },
      'query-merge': {
        whyThisFitsYou: 'Practicing Pull Requests & structured queries—identical to structured editorial review and publishing.',
        familiarScenario: 'Filtering issue logs and shipping a peer-reviewed revision safely.',
      },
      'outage-responder': {
        whyThisFitsYou: 'Teaches reading exact error clues methodically rather than guessing under time pressure.',
        familiarScenario: 'Tracing a broken story in system logs back to the exact stalled service.',
      },
      'cloud-architect': {
        whyThisFitsYou: 'Illustrates clear system trade-offs—balancing experience, speed, reliability, and cost.',
        familiarScenario: 'Keeping an online learning portal responsive during exam day surges.',
      },
    },
  },

  'trades-hardware': {
    backgroundId: 'trades-hardware',
    shortLabel: 'Skilled Trades & Field Tech',
    familiarAnchor: 'Breaker Panels, Schematic Tracing & Multimeter Isolation',
    headStartModuleIds: [
      't0-hardware-anatomy',
      't0-troubleshooting-mindset',
      't1-binary-hardware',
      't1-internet-dns',
      't2-linux-cli',
      't3-backup-recovery',
    ],
    priorityStretchModuleIds: [
      't2-git-sql',
      't3-api-testing',
      't3-dashboards-story',
      't4-data-pipelines',
    ],
    illustrationBridges: {
      'hardware-bus':
        'Exact match: PSU is the step-down breaker transformer, Motherboard is the copper harness, CPU is the control module, RAM is active relay memory, SSD is flash storage.',
      'os-layers':
        'Think of lockout/tagout panel locks: Standard User operates machine switches safely; Administrator (`root`) unlocks main breaker schematics.',
      'click-journey':
        'Like testing building telecom wiring: DHCP leases a live drop address, DNS looks up the trunk line number, and the Router patches into external fiber.',
      'troubleshooting-loop':
        'This is literally multimeter half-split troubleshooting: test upstream power vs downstream load, isolate the dead leg, verify continuity, tag the panel.',
      'binary-bits':
        'Pure electrical reality: 1 = voltage HIGH (switch closed), 0 = voltage LOW (open)—logic gates work identically to physical relay interlocks.',
      'ports-doors':
        'IP address is the job-site building panel; Port numbers are individual labeled circuits on that breaker box (443 Web, 53 DNS, 22 SSH maintenance).',
      'cli-logs':
        'Terminal `ss -tulpn` and `grep` work just like plugging a diagnostic scanner into an OBD/HVAC board to read exact fault codes.',
      'firewall-shield':
        'A firewall is a heavy inline surge/breaker panel: approved circuit loads pass cleanly; unshielded external probes trip immediately.',
      'git-workflow':
        'Never cut live main cables without checking blueprints first—Git branches let you bench-test wiring modifications before energizing `main`.',
      'tls-handshake':
        'Encrypted handshakes verify device continuity and seal signals against line tapping across public utility poles.',
      'rest-api-status':
        'HTTP codes work like equipment status relays: 200 Running Normal, 401 Missing Key, 403 Locked Interlock, 503 Overload Trip.',
      'cloud-scale':
        'Running Multi-AZ Load Balancers + Read Replicas mirrors dual-feed generators and parallel chillers—if one unit faults, capacity transfers without downtime.',
      'observability-pillars':
        'Metrics are pressure/amp gauges, Logs are continuous fault-recorder tape, and Traces measure signal delay down each conduit leg.',
      'data-pipeline':
        'Idempotent pipelines protect production equipment telemetry—like debounce filters ensuring one relay bounce never double-counts output.',
    },
    moduleBridges: {
      't0-hardware-anatomy': {
        connection:
          'Power regulation (PSU), circuit buses, volatile relay RAM, and solid-state drives mirror physical industrial control panels directly.',
        leverageTip:
          'You already intuit hardware heat, voltage, loose seating, and bus bottlenecks immediately.',
      },
      't0-troubleshooting-mindset': {
        connection:
          'Check power, physical continuity, and local vs building-wide scope before swapping parts—exact field-technician instinct.',
        leverageTip:
          'Explain your physical half-split fault isolation in IT interviews; managers love practical troubleshooters.',
      },
      't1-binary-hardware': {
        connection:
          'AND/OR/NOT gates behave identically to physical relay ladder logic and safety interlocks on machinery.',
        leverageTip:
          'Picture `1` as 5V energized and `0` as open ground—every gate becomes obvious.',
      },
      't2-linux-cli': {
        connection:
          'Inspecting listening sockets (`ss`) and system logs is pure digital continuity testing—checking whether a daemon is actually energized on port 8080.',
        leverageTip:
          'Think of Linux commands as probes on your digital multimeter.',
      },
      't3-backup-recovery': {
        connection:
          'Testing backups before an emergency is identical to test-firing backup generators under load instead of hoping they start during a blackout.',
        leverageTip:
          'Always verify restore drills—untested backups fail just like dry-rotted hoses.',
      },
    },
    gameBridges: {
      'day1-builder': {
        whyThisFitsYou: 'Immediate home turf: plug PSU, CPU, RAM, SSD, and NIC onto the copper motherboard bus and energize the circuit.',
        familiarScenario: 'Commissioning hardware panels and verifying continuity end-to-end.',
      },
      'ticket-queue': {
        whyThisFitsYou: 'Translates field-dispatch urgency directly to IT help-desk work orders.',
        familiarScenario: 'Prioritizing site-wide power/network failures over single-bench requests.',
      },
      'binary-circuit': {
        whyThisFitsYou: 'Direct superpower match: trace energized HIGH/LOW signals cleanly through AND, OR, XOR, and NOT interlock relays.',
        familiarScenario: 'Debugging multi-switch relay schematics under live voltage.',
      },
      'packet-router': {
        whyThisFitsYou: 'Inspects signal lines like a junction-box inspector: route valid loads and trip unsafe open circuits.',
        familiarScenario: 'Enforcing clean wiring & port rules on an edge breaker firewall.',
      },
      'query-merge': {
        whyThisFitsYou: 'Connects physical fault-finding habits to software logs and safe schematic change control.',
        familiarScenario: 'Querying stalled equipment logs and shipping tested config revisions.',
      },
      'outage-responder': {
        whyThisFitsYou: 'Feels just like running a diagnostic meter down a 4-stage industrial line (`DNS -> Gateway -> App -> DB`).',
        familiarScenario: 'Tracing which stage tripped, checking logs/disk gauge, and restarting the service.',
      },
      'cloud-architect': {
        whyThisFitsYou: 'Teaches parallel redundancy (`N+1` generators, regional distribution) applied to cloud servers.',
        familiarScenario: 'Designing zero-single-point-of-failure capacity within equipment budget.',
      },
    },
  },
};

export function getBackgroundBridge(
  backgroundId: string | null
): BackgroundBridgeProfile | null {
  if (!backgroundId) return null;
  return BACKGROUND_BRIDGES[backgroundId] ?? null;
}

export function getModuleTransitionNote(
  backgroundId: string | null,
  moduleId: string,
  illustrationId?: IllustrationId
): ModuleTransitionNote | null {
  const profile = getBackgroundBridge(backgroundId);
  if (!profile) return null;

  if (profile.moduleBridges[moduleId]) {
    return profile.moduleBridges[moduleId];
  }

  if (illustrationId && profile.illustrationBridges[illustrationId]) {
    return {
      connection: profile.illustrationBridges[illustrationId],
      leverageTip:
        profile.headStartModuleIds.includes(moduleId)
          ? `Head start: this topic draws directly on your ${profile.shortLabel} instincts (${profile.familiarAnchor}).`
          : `Focus here as new technical territory—anchor each step back to ${profile.familiarAnchor}.`,
    };
  }

  return DEFAULT_FALLBACK_NOTE;
}

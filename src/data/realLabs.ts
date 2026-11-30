import {GameId, RealLab} from '../types';

/**
 * "Now do it for real" labs: one per game. Each takes what the game simulated
 * and repeats it with real tools on the learner's own machine, ending with a
 * self-check list and a piece of evidence for their portfolio.
 *
 * The app can't verify this work; the checklist is the learner's own honest
 * record. Keep commands copy-paste safe and limited to the learner's own systems.
 */
export const REAL_LABS: Record<GameId, RealLab> = {
  'day1-builder': {
    gameId: 'day1-builder',
    title: 'Inspect your own computer and trace a real web request',
    summary:
      'Find the real CPU, RAM and storage in the device you are using, then follow a web request from your laptop to a website using built-in network tools.',
    timeEstimate: '30–45 min',
    youWillNeed: ['The computer you are using now', 'A terminal (Command Prompt/PowerShell on Windows, Terminal on macOS or Linux)'],
    safety: [
      'Before sharing screenshots, blur your public IP address. Private addresses such as 192.168.x.x are fine to show.',
    ],
    steps: [
      {
        id: 'hardware',
        text: 'Find your hardware. Windows: Settings → System → About, then Task Manager → Performance. macOS: Apple menu → About This Mac. Linux: run the commands below. Write down the CPU, RAM and storage size.',
        commands: ['lscpu', 'free -h', 'lsblk'],
      },
      {
        id: 'ip',
        text: 'Find your device\'s IP address and your router (default gateway). Windows: `ipconfig`. macOS: `netstat -rn` shows the default gateway; System Settings → Network shows your IP. Linux: the commands below.',
        commands: ['ip addr', 'ip route'],
      },
      {
        id: 'dns',
        text: 'Ask DNS for a website\'s address. This works on Windows, macOS and Linux.',
        commands: ['nslookup example.com'],
      },
      {
        id: 'route',
        text: 'Trace the route to that website. Windows uses `tracert example.com`; macOS and Linux use `traceroute` (on Linux you may need to install it first). The first hop is usually your router.',
        commands: ['traceroute example.com'],
      },
    ],
    checks: [
      {id: 'hw-noted', text: 'I wrote down my CPU, RAM and storage, and can say what each one does.'},
      {id: 'ip-found', text: 'I found my device IP address and my default gateway.'},
      {id: 'dns-done', text: 'I resolved a website name to an IP address with nslookup.'},
      {id: 'route-explained', text: 'I traced a route and can explain the first hop and why there are several.'},
    ],
    evidence:
      'A one-page note, "Anatomy of my laptop and one web request", with your screenshots and a sentence per step.',
    relatedProjectId: 'support-starter-helpdesk-log',
  },

  'binary-circuit': {
    gameId: 'binary-circuit',
    title: 'Find bits and bytes in real tools',
    summary:
      'See binary where IT people actually meet it: number conversions, the bytes behind text, subnet masks and file permissions.',
    timeEstimate: '30–45 min',
    youWillNeed: [
      'A calculator with a Programmer mode (Windows Calculator; on macOS: View → Programmer)',
      'Python 3 (optional, for the commands below; on Windows the command may be `python` or `py` instead of `python3`)',
      'A Linux or macOS terminal for the permissions step (or the Linux VM from the Outage Responder lab)',
    ],
    safety: ['Use a test file for the permissions step, not anything important.'],
    steps: [
      {
        id: 'convert',
        text: 'Convert three numbers to binary and back, first with the calculator\'s Programmer mode, then with Python.',
        commands: ['python3 -c "print(bin(42), int(\'101010\', 2))"'],
      },
      {
        id: 'text-bytes',
        text: 'Show the numbers behind your initials. Each letter is one byte. Compare with the ASCII rounds in the game.',
        commands: ['python3 -c "print(list(\'AI\'.encode()))"'],
      },
      {
        id: 'subnet',
        text: 'Write the subnet mask 255.255.255.0 in binary and count the 1s. That count is why it is written /24.',
        commands: [
          'python3 -c "print(\'.\'.join(f\'{int(o):08b}\' for o in \'255.255.255.0\'.split(\'.\')))"',
        ],
      },
      {
        id: 'permissions',
        text: 'Create a test file, set its permissions with a number, and read them back. 6 = 110 = read+write, 4 = 100 = read only.',
        commands: ['touch test.txt', 'chmod 640 test.txt', 'ls -l test.txt'],
      },
    ],
    checks: [
      {id: 'converted', text: 'I converted three numbers both ways and checked them with two tools.'},
      {id: 'bytes', text: 'I showed the byte values of my initials.'},
      {id: 'subnet-explained', text: 'I can explain why 255.255.255.0 is the same as /24.'},
      {id: 'chmod', text: 'I set 640 on a file and can explain what rw-r----- means.'},
    ],
    evidence: 'A short Markdown note in GitHub with each command, its output and your explanation.',
  },

  'packet-router': {
    gameId: 'packet-router',
    title: 'Capture and read your own network traffic',
    summary:
      'Use Wireshark to see real DNS lookups and encrypted HTTPS connections from your own computer, then check which services your machine is listening on.',
    timeEstimate: '45–60 min',
    youWillNeed: ['Wireshark (free, from wireshark.org)', 'Your own computer on a network you own'],
    safety: [
      'Only capture traffic on networks and devices you own or have written permission to monitor. Capturing other people\'s traffic can be illegal.',
      'Do not publish raw capture files; they can contain private data. Share cropped screenshots instead.',
    ],
    steps: [
      {
        id: 'capture',
        text: 'Start a capture on your active network interface, open a couple of websites, then stop after about a minute.',
      },
      {
        id: 'dns-filter',
        text: 'Type this display filter to see only DNS. Find a query and its response, and note the IP address returned.',
        commands: ['dns'],
      },
      {
        id: 'tls-filter',
        text: 'Find the start of HTTPS connections (TLS Client Hello). In the packet details, the "Server Name" field shows which site you visited, even though the content is encrypted.',
        commands: ['tls.handshake.type == 1'],
      },
      {
        id: 'listening',
        text: 'List the ports your own machine is listening on. Windows: `netstat -an | findstr LISTENING`. macOS: the first command below. Linux: the second.',
        commands: ['lsof -iTCP -sTCP:LISTEN -n -P', 'sudo ss -tlnp'],
      },
    ],
    checks: [
      {id: 'captured', text: 'I captured traffic from my own computer.'},
      {id: 'dns-found', text: 'I found a DNS query and its response.'},
      {id: 'sni-found', text: 'I found a TLS Client Hello and the site name inside it.'},
      {id: 'ports-reviewed', text: 'I listed my listening ports and identified what at least one of them is.'},
    ],
    evidence:
      'Annotated screenshots (DNS, TLS handshake, listening ports) and a paragraph on what surprised you.',
    relatedProjectId: 'security-core-traffic-analysis',
  },

  'query-merge': {
    gameId: 'query-merge',
    title: 'Run real SQL and merge a real pull request',
    summary:
      'Recreate the game\'s incident table in SQLite, run the same queries, then put your work on GitHub through a branch and pull request.',
    timeEstimate: '45–60 min',
    youWillNeed: [
      'SQLite (the sqlite3 command) or the free DB Browser for SQLite app',
      'Git and a free GitHub account',
    ],
    safety: ['Use made-up data, not real records from a past employer.'],
    steps: [
      {
        id: 'create-table',
        text: 'Create a database and a small incidents table with a few rows.',
        commands: [
          'sqlite3 incidents.db',
          "CREATE TABLE incidents (id INTEGER PRIMARY KEY, service TEXT, severity TEXT, status TEXT);",
          "INSERT INTO incidents VALUES (101,'checkout-api','HIGH','OPEN'),(102,'search','LOW','RESOLVED'),(103,'auth','HIGH','OPEN'),(104,'email','MEDIUM','RESOLVED');",
        ],
      },
      {
        id: 'query',
        text: 'Run the game\'s first query, then write one with GROUP BY to count incidents per status.',
        commands: [
          "SELECT id, service FROM incidents WHERE status = 'OPEN' AND severity = 'HIGH';",
          'SELECT status, COUNT(*) FROM incidents GROUP BY status;',
        ],
      },
      {
        id: 'git-branch',
        text: 'In a new folder, start a repository with a README on main, then save your SQL as queries.sql on a separate branch.',
        commands: [
          'git init -b main',
          'echo "# Incident queries" > README.md',
          'git add README.md && git commit -m "Initial commit"',
          'git switch -c add-queries',
          'git add queries.sql && git commit -m "Add incident queries"',
        ],
      },
      {
        id: 'pull-request',
        text: 'Create an empty repository on GitHub (no README), connect it, and push both branches. Then open a pull request from add-queries into main, read your own diff, and merge it.',
        commands: [
          'git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git',
          'git push -u origin main',
          'git push -u origin add-queries',
        ],
      },
    ],
    checks: [
      {id: 'table', text: 'I created a table and inserted rows myself.'},
      {id: 'queries', text: 'I ran a filter query and a GROUP BY query and understood the results.'},
      {id: 'branch', text: 'I committed my work on a branch, not directly on main.'},
      {id: 'merged', text: 'I opened and merged a pull request on GitHub.'},
    ],
    evidence: 'A public GitHub repository with queries.sql and a merged pull request.',
    relatedProjectId: 'data-starter-sql-questions',
  },

  'outage-responder': {
    gameId: 'outage-responder',
    title: 'Break and fix a real web server',
    summary:
      'Install a web server in a Linux virtual machine, take it down on purpose, diagnose it with the same commands as the game, bring it back, and write a short incident report.',
    timeEstimate: '1–2 hrs (including VM setup)',
    youWillNeed: [
      'Virtualisation software (for example VirtualBox, or UTM on Apple-silicon Macs)',
      'Ubuntu Server (free) installed in a virtual machine',
    ],
    safety: [
      'Do this only in your own virtual machine.',
      'Back up any config file before you edit it, as in step 4.',
    ],
    steps: [
      {
        id: 'install',
        text: 'Install the nginx web server and check that it answers. Look for "200 OK" in the response.',
        commands: ['sudo apt update && sudo apt install -y nginx', 'curl -I http://localhost'],
      },
      {
        id: 'break',
        text: 'Stop the service, then try again. You should now get a "connection refused" error, like the game\'s 502 incident.',
        commands: ['sudo systemctl stop nginx', 'curl -I http://localhost'],
      },
      {
        id: 'diagnose-fix',
        text: 'Diagnose it: check the service status, read its logs, and see whether anything is listening on port 80. Then start it again and confirm 200 OK.',
        commands: [
          'systemctl status nginx',
          'sudo journalctl -u nginx --since "10 min ago"',
          'sudo ss -tlnp',
          'sudo systemctl start nginx',
          'curl -I http://localhost',
        ],
      },
      {
        id: 'config-break',
        text: 'Harder: back up the site config, delete one semicolon from it, and let nginx\'s config test find the error. Fix it, test again, and reload.',
        commands: [
          'sudo cp /etc/nginx/sites-available/default ~/default.bak',
          'sudo nano /etc/nginx/sites-available/default',
          'sudo nginx -t',
          'sudo systemctl reload nginx',
        ],
      },
    ],
    checks: [
      {id: 'running', text: 'I installed nginx and got a 200 OK response.'},
      {id: 'diagnosed', text: 'After stopping it, I used status, logs and ports to confirm the cause before fixing it.'},
      {id: 'config-test', text: 'I broke the config, found the exact line with nginx -t, and fixed it.'},
      {id: 'report', text: 'I wrote a short incident report: symptom, timeline, root cause, fix, prevention.'},
    ],
    evidence:
      'A one-page incident report (postmortem) with the commands and output, added to your runbook repository.',
    relatedProjectId: 'cap-support',
  },

  'cloud-architect': {
    gameId: 'cloud-architect',
    title: 'Deploy something small to a real cloud, safely',
    summary:
      'Make the trade-offs from the game real: secure a cloud account, set a spending alert, deploy one small site, measure it, and tear it all down.',
    timeEstimate: '1–2 hrs',
    youWillNeed: [
      'An account with a cloud provider (AWS, Azure or Google Cloud)',
      'A payment card. Most providers require one even for free tiers.',
    ],
    safety: [
      'Cloud resources cost real money and keep charging until deleted. Do steps 1 and 2 before creating anything.',
      'Free-tier rules differ by provider and change over time. Read your provider\'s current terms.',
      'Never commit access keys or passwords to GitHub.',
    ],
    steps: [
      {
        id: 'secure',
        text: 'Turn on multi-factor authentication for the account owner login, and create a separate admin identity for day-to-day use.',
      },
      {
        id: 'budget',
        text: 'Create a budget alert at a small amount, using AWS Budgets, Azure Cost Management or Google Cloud Billing budgets.',
      },
      {
        id: 'deploy',
        text: 'Deploy one small thing: a static site in object storage, or the smallest virtual machine running nginx. Open only the ports you need.',
      },
      {
        id: 'measure',
        text: 'Measure how long your site takes to respond (replace the address with yours). Try it a few times, and from your phone\'s network if you can.',
        commands: ["curl -o /dev/null -s -w '%{time_total}\\n' https://your-site.example"],
      },
      {
        id: 'teardown',
        text: 'Delete everything you created. Then check the billing or cost page to confirm nothing is still running.',
      },
    ],
    checks: [
      {id: 'mfa', text: 'MFA is on and I used a separate admin identity, not the owner login.'},
      {id: 'budget-set', text: 'I set a budget alert before creating any resources.'},
      {id: 'deployed', text: 'I deployed something reachable and measured its response time.'},
      {id: 'torn-down', text: 'I deleted everything and confirmed on the billing page that nothing is left running.'},
    ],
    evidence:
      'A short write-up with a simple diagram, the response times you measured, the cost, and your teardown confirmation.',
    relatedProjectId: 'cloud-core-safe-deploy',
  },

  'ticket-queue': {
    gameId: 'ticket-queue',
    title: 'Run a real ticket queue with free tools',
    summary:
      'Set up a simple ticketing workflow the way a small help desk would, then use it for real requests from your own devices, family or friends.',
    timeEstimate: '1–2 hrs, then a week of real use',
    youWillNeed: [
      'A free GitHub account (GitHub Issues and Projects), or any free ticketing or task tool you prefer',
      'A few real tech problems to work on: your own, or from friends and family who agree to it',
    ],
    safety: [
      'Use a private repository or board, and never record passwords, account numbers or health details in a ticket.',
      'Ask people before logging their problems, and remove names before sharing anything publicly.',
    ],
    steps: [
      {
        id: 'labels',
        text: 'Create a private repository (or board) called helpdesk. Add priority labels P1 to P4, and type labels such as "incident" and "request".',
      },
      {
        id: 'template',
        text: 'Write a ticket template so every request captures the same facts: what is wrong, who is affected, when it started, what they already tried, and how urgent it is.',
      },
      {
        id: 'log',
        text: 'Log at least five real requests over a week. Set a priority for each using impact × urgency, and note the time you first replied.',
      },
      {
        id: 'updates',
        text: 'For each ticket, write the update you sent in plain language with a next step and a time. Close each one with a short resolution note.',
      },
      {
        id: 'review',
        text: 'At the end of the week, review the queue: how long first replies took, which priorities you would change, and which problem came up most.',
      },
    ],
    checks: [
      {id: 'setup', text: 'I set up priority and type labels and a ticket template.'},
      {id: 'five-tickets', text: 'I logged and prioritised at least five real requests.'},
      {id: 'updates-sent', text: 'Every ticket has a plain-language update with a next step.'},
      {id: 'weekly-review', text: 'I wrote a short weekly review of response times and repeat problems.'},
    ],
    evidence:
      'Screenshots of your (anonymised) queue and the weekly review. This is the core of the Personal Help-Desk Log project.',
    relatedProjectId: 'support-starter-helpdesk-log',
  },
};

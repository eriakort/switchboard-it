import {InterviewDrill, StoryQuestion} from '../types';

/**
 * Scenario interview drills, two per track.
 *
 * Wrong answers are deliberately plausible: things a real candidate might say,
 * which are partly right but miss something important. Feedback explains what
 * they miss. Option order is shuffled in the UI, so the position doesn't matter.
 * Existing ids are kept so learners' completed drills carry over.
 */
export const INTERVIEW_DRILLS: InterviewDrill[] = [
  // ── IT Support ──
  {
    id: 'drill-support-1',
    track: 'support',
    level: 'Entry',
    prompt:
      'A remote employee says: "The internet is down. I can\'t open our internal billing dashboard." What do you do first?',
    context: 'Tests structured troubleshooting: do you gather facts before changing things?',
    options: [
      {
        label:
          'Ask what else is affected (other websites? colleagues?), then check their connection, VPN status and whether the dashboard\'s name resolves, before changing anything.',
        isStrong: true,
        feedback:
          'Strong. Scoping first tells you whether it is their device, the network, the VPN or the dashboard itself, so you fix the right thing.',
      },
      {
        label: 'Have them restart their laptop and router, since that fixes most connectivity problems.',
        isStrong: false,
        feedback:
          'It sometimes works, but it skips scoping. If the dashboard server is down for everyone, you have wasted their time and learned nothing.',
      },
      {
        label: 'Escalate to the network team straight away, since several people might be affected.',
        isStrong: false,
        feedback:
          'Escalation may be right later, but without basic facts (one user or many? only this site?) you hand the network team a vague ticket.',
      },
      {
        label: 'Remote into their laptop and reinstall the VPN client.',
        isStrong: false,
        feedback: 'This jumps to a fix based on a guess. Confirm the VPN is actually the problem first.',
      },
    ],
    rubric: [
      'Asks about scope: one user or many, one site or all',
      'Checks layers in order: device, network, DNS, VPN, service',
      'Gathers facts before changing anything',
      'Mentions keeping the user updated',
    ],
    takeaway:
      'Narrate your isolation steps out loud: device → network → DNS → VPN → the service itself.',
  },
  {
    id: 'drill-sre-2',
    track: 'support',
    level: 'Mid-Level',
    prompt: 'A service crashes at 3 AM every few nights. Restarting it fixes it. What do you do after the restart?',
    context: 'Tests whether you separate a quick fix from the real cause.',
    options: [
      {
        label:
          'Write up what happened, add monitoring that alerts before it crashes, and open a ticket with an owner to find the root cause, such as a memory leak or a full disk.',
        isStrong: true,
        feedback:
          'Strong. You restored service, made the next failure visible early, and made sure someone owns the actual cause.',
      },
      {
        label: 'Schedule an automatic nightly restart so it never reaches the point of crashing.',
        isStrong: false,
        feedback:
          'Some teams do this as a temporary measure, but on its own it hides the cause. Say it is temporary and still investigate.',
      },
      {
        label: 'Give the server more memory so it has more headroom.',
        isStrong: false,
        feedback:
          'This may buy time but costs money, and a leak will fill the extra memory too. Diagnose before you scale.',
      },
    ],
    rubric: [
      'Separates the short-term fix from the root cause',
      'Adds monitoring or alerting',
      'Documents it (runbook or incident note)',
      'Follows up with a ticket and an owner',
    ],
    takeaway: 'Restarting fixes the symptom. Interviewers want to hear how you would make sure it stops happening.',
  },

  // ── Cybersecurity ──
  {
    id: 'drill-security-1',
    track: 'security',
    level: 'Entry',
    prompt:
      'You see 400 failed SSH login attempts from one unfamiliar external IP address in three minutes. What do you recommend?',
    context: 'Tests whether you contain, investigate and fix the exposure, in a sensible order.',
    options: [
      {
        label:
          'Check whether any login succeeded, block or rate-limit the source, confirm SSH only accepts key-based logins from trusted networks, and report it.',
        isStrong: true,
        feedback:
          'Strong. Checking for a successful login comes first because it changes everything; then you contain it and close the gap.',
      },
      {
        label: 'Block that IP address at the firewall and close the ticket.',
        isStrong: false,
        feedback:
          'A good first move, but attackers switch addresses. You still need to check for any successful login and fix why SSH is exposed.',
      },
      {
        label: 'Force every user to change their password immediately.',
        isStrong: false,
        feedback:
          'Disruptive and not targeted. First find out whether anything succeeded. If SSH uses keys, passwords may not even be involved.',
      },
      {
        label: 'Turn SSH off on the server until the attacks stop.',
        isStrong: false,
        feedback: 'This can lock out legitimate admins. Restrict access rather than removing it.',
      },
    ],
    rubric: [
      'Checks for a successful login first',
      'Contains the source (block or rate-limit)',
      'Fixes the exposure (key-only, restricted access)',
      'Reports or escalates through the proper process',
    ],
    takeaway: 'Contain, investigate, remediate, report. Say the order out loud.',
  },
  {
    id: 'drill-security-2',
    track: 'security',
    level: 'Entry',
    prompt:
      'An employee forwards you an email "from the CEO" asking them to buy gift cards urgently and send the codes. What do you do?',
    context: 'Tests phishing response and how you treat the person who reported it.',
    options: [
      {
        label:
          'Thank them for reporting it, tell them not to reply or buy anything, check the real sender address and headers, and report it so other copies can be found and blocked.',
        isStrong: true,
        feedback:
          'Strong. Thanking the reporter encourages people to keep reporting, and searching for other copies protects everyone else.',
      },
      {
        label: 'Reply to the sender and ask them to confirm it is really the CEO.',
        isStrong: false,
        feedback:
          'Replying talks to the attacker. Verify through a separate channel you already trust, such as a known phone number.',
      },
      {
        label: 'Delete the email and tell the employee everything is fine.',
        isStrong: false,
        feedback: 'This throws away evidence, and other people may have received the same email.',
      },
      {
        label: 'Block the CEO\'s email address so this cannot happen again.',
        isStrong: false,
        feedback:
          'The attacker probably used a fake or look-alike address. Blocking the real one breaks normal business.',
      },
    ],
    rubric: [
      'Thanks the person for reporting',
      'Stops the risky action (no reply, no purchase)',
      'Verifies through headers or a separate channel',
      'Looks for other recipients and blocks the source',
    ],
    takeaway: 'Good security teams make reporting feel safe. Mention the human side as well as the technical steps.',
  },

  // ── Cloud & DevOps ──
  {
    id: 'drill-cloud-1',
    track: 'cloud',
    level: 'Mid-Level',
    prompt:
      'Your single-server web app goes down every time a marketing email sends thousands of visitors at once. How would you redesign it?',
    context: 'Tests scaling, single points of failure and cost awareness.',
    options: [
      {
        label:
          'Serve static files from a CDN, put a load balancer in front of several app instances that scale with traffic, and cache frequent reads so the database is not the bottleneck.',
        isStrong: true,
        feedback:
          'Strong. This removes the single point of failure, scales with demand and protects the database.',
      },
      {
        label: 'Move to one much bigger server.',
        isStrong: false,
        feedback:
          'It might survive this spike, but it is still a single point of failure and you pay for the big server all the time.',
      },
      {
        label: 'Ask marketing to send the emails in smaller batches.',
        isStrong: false,
        feedback:
          'A sensible short-term step worth mentioning, but it does not fix the architecture. Pair it with a real fix.',
      },
      {
        label: 'Add a second server and send users A–M to one and N–Z to the other.',
        isStrong: false,
        feedback: 'Splitting by hand with no health checks means that if one server dies, half your users are down.',
      },
    ],
    rubric: [
      'Removes the single point of failure',
      'Scales out with demand',
      'Reduces load on the database (cache, CDN)',
      'Mentions a short-term mitigation and the cost',
    ],
    takeaway: 'Name the bottleneck first, then the fix for it, then what it costs.',
  },
  {
    id: 'drill-cloud-2',
    track: 'cloud',
    level: 'Entry',
    prompt: 'Your team\'s cloud bill doubled this month and nobody knows why. What do you do first?',
    context: 'Tests cost investigation and caution before deleting things.',
    options: [
      {
        label:
          'Break the bill down by service, region and tag to see what grew, look for resources left running, find their owners, then add budget alerts and tagging rules.',
        isStrong: true,
        feedback: 'Strong. You find the cause with data, avoid breaking anything, and prevent a repeat.',
      },
      {
        label: 'Delete any resources nobody recognises.',
        isStrong: false,
        feedback: 'You could delete something important, such as production data. Find the owners first.',
      },
      {
        label: 'Move everything to a cheaper cloud provider.',
        isStrong: false,
        feedback: 'This does not explain the increase, and a migration is expensive and slow.',
      },
    ],
    rubric: [
      'Investigates with the cost breakdown before acting',
      'Looks for idle or forgotten resources',
      'Finds owners before deleting anything',
      'Adds prevention: budgets, alerts, tagging',
    ],
    takeaway: 'Cost questions are really investigation questions: data first, action second, prevention third.',
  },

  // ── Data & Analytics ──
  {
    id: 'drill-data-1',
    track: 'data',
    level: 'Entry',
    prompt: 'Two executive dashboards show different monthly revenue totals from the same orders table. How do you investigate?',
    context: 'Tests whether you look for the real cause instead of picking a number.',
    options: [
      {
        label:
          'Compare the two queries side by side (date ranges and time zones, how cancelled or refunded orders are handled, and whether a join duplicates rows), then agree one definition.',
        isStrong: true,
        feedback:
          'Strong. These are the usual causes of mismatched totals, and agreeing a definition stops it happening again.',
      },
      {
        label: 'Use the finance team\'s number, since they own revenue.',
        isStrong: false,
        feedback:
          'That may be the right number to report, but you have not found why they differ, so the other dashboard stays wrong.',
      },
      {
        label: 'Average the two numbers and add a note about the uncertainty.',
        isStrong: false,
        feedback: 'Averaging two possibly wrong numbers produces a third wrong number.',
      },
    ],
    rubric: [
      'Compares definitions: filters, date ranges, time zones',
      'Checks joins for duplicated rows',
      'Reconciles using a small sample of orders',
      'Agrees and documents one definition',
    ],
    takeaway: 'When numbers disagree, the definitions usually disagree. Find which.',
  },
  {
    id: 'drill-data-2',
    track: 'data',
    level: 'Entry',
    prompt: 'A manager asks for "a quick report on customer churn by Friday". What is your first step?',
    context: 'Tests requirement gathering before analysis.',
    options: [
      {
        label:
          'Ask what decision the report will support, how they define churn and over what period, then check what data exists before building anything.',
        isStrong: true,
        feedback: 'Strong. A clear question and definition save you from building the wrong report quickly.',
      },
      {
        label: 'Build a dashboard with every customer metric so they have everything they might need.',
        isStrong: false,
        feedback: 'This is a lot of work and may still miss what they actually need.',
      },
      {
        label: 'Find last year\'s churn report and update the numbers.',
        isStrong: false,
        feedback: 'A useful starting point, but only if the definition still matches what they want now. Check first.',
      },
    ],
    rubric: [
      'Clarifies the purpose or decision',
      'Pins down the definition and time period',
      'Checks data availability and quality',
      'Agrees scope and deadline',
    ],
    takeaway: 'Ask "what decision will this help you make?" It is the most useful question in analytics.',
  },

  // ── Software Engineering ──
  {
    id: 'drill-bridge-1',
    track: 'engineering',
    level: 'Entry',
    prompt:
      'Hiring manager: "You spent six years outside IT. Why should we hire you over a recent computer science graduate?"',
    context: 'Tests whether you can turn your background into evidence, not an apology.',
    options: [
      {
        label:
          'Name two strengths from my old job with a short example of each, point to the projects I built to prove the technical side, and say what I am learning next.',
        isStrong: true,
        feedback:
          'Strong. Specific strengths, proof and a plan answer the real question: can you do the job and keep growing?',
      },
      {
        label: 'Say I am a fast learner and very passionate about technology.',
        isStrong: false,
        feedback: 'Almost everyone says this. Without an example or evidence it does not set you apart.',
      },
      {
        label: 'Apologise for the gap and explain I have always wanted to work in tech.',
        isStrong: false,
        feedback: 'Apologising frames your background as a weakness. It is an asset; present it that way.',
      },
    ],
    rubric: [
      'Turns the old career into specific strengths',
      'Gives evidence: projects, results',
      'Does not apologise for the background',
      'Shows a learning plan',
    ],
    takeaway: 'Build this answer in the story builder below, using a real example from your old job.',
  },
  {
    id: 'drill-engineering-2',
    track: 'engineering',
    level: 'Entry',
    prompt: 'A bug report just says "the app is broken". How do you start?',
    context: 'Tests reproduction, evidence and communication.',
    options: [
      {
        label:
          'Get exact steps, expected vs actual result and the environment (browser, version, account), reproduce it myself, then write a failing test before fixing it.',
        isStrong: true,
        feedback: 'Strong. Reproducing first means you fix the real bug, and the test stops it coming back.',
      },
      {
        label: 'Check recent changes and roll back the latest release.',
        isStrong: false,
        feedback:
          'Possibly right if the bug is new, but without reproducing it you might roll back good work and not fix the bug.',
      },
      {
        label: 'Ask the reporter for a screenshot and wait for their reply.',
        isStrong: false,
        feedback: 'A screenshot helps but is not enough. Ask for steps, and start investigating while you wait.',
      },
    ],
    rubric: [
      'Asks for steps to reproduce and the environment',
      'Reproduces before changing code',
      'Writes a test that fails first',
      'Keeps the reporter updated',
    ],
    takeaway: 'Reproduce, then fix, then prove it with a test.',
  },
];

/**
 * Common behavioural questions. Learners draft answers in the story builder
 * using situation / task / action / result.
 */
export const STORY_QUESTIONS: StoryQuestion[] = [
  {
    id: 'why-it',
    question: 'Why are you moving into IT, and why now?',
    listenFor:
      'A genuine reason, what you have already done about it (study, projects), and how your past work helps. Not "it pays more".',
  },
  {
    id: 'problem-pressure',
    question: 'Tell me about a time you solved a problem under pressure.',
    listenFor: 'How you stayed calm, how you worked out the cause, and what you changed afterwards.',
  },
  {
    id: 'learned-fast',
    question: 'Tell me about a time you had to learn something new quickly.',
    listenFor: 'How you learn: where you looked, how you practised, and how you knew you had got it.',
  },
  {
    id: 'difficult-person',
    question: 'Tell me about a time you dealt with a frustrated customer, patient or colleague.',
    listenFor: 'Empathy, clear communication, and getting to a resolution. Support roles weigh this heavily.',
  },
  {
    id: 'mistake',
    question: 'Tell me about a mistake you made and what you did about it.',
    listenFor: 'Owning it, fixing it, telling the right people, and what you changed so it would not happen again.',
  },
  {
    id: 'improved-process',
    question: 'Tell me about a time you improved how something was done.',
    listenFor: 'Spotting a repeated problem, a practical change, and a measurable result (time saved, errors reduced).',
  },
];

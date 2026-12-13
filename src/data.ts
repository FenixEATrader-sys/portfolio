/** Line colours, matching the custom properties in index.css. */
export type LineColor = 'red' | 'blue' | 'amber' | 'green' | 'ai' | 'ink'

export interface Figure {
  value: string
  label: string
}

export interface Intro {
  title: string
  lede: string
  figures: Figure[]
}

export interface Station {
  label: string
  /** 'ai' marks a Claude or AI step; 'end' marks where the result lands. */
  kind?: 'ai' | 'end'
}

export interface MapLine {
  name: string
  schedule: string
  color: LineColor
  stations: Station[]
}

export interface TransitMap {
  label: string
  caption: string
  aiKey: string
  lines: MapLine[]
}

export interface SectionText {
  heading: string
  intro: string
}

export interface WorkAutomation {
  title: string
  color: LineColor
  problem: string
  built: string
  result: string
  tags: string[]
}

export interface PersonalProject {
  title: string
  color: LineColor
  description: string
  tags: string[]
}

export interface BuildStep {
  title: string
  description: string
}

export interface SkillGroup {
  name: string
  items: string
}

export const intro: Intro = {
  title: 'Paul · AI-assisted automation',
  lede: "I'm an IT operations lead who uses Claude and Claude Code to turn repetitive operational work into tools that run on their own. No traditional developer background: I find the problem, build the fix with AI, test it, and keep it running.",
  figures: [
    { value: '4–5 hrs', label: 'of manual work removed every day' },
    { value: '5', label: 'automations running daily at work' },
    { value: '15+ yrs', label: 'in IT service delivery' },
  ],
}

export const transitMap: TransitMap = {
  label: 'Map of five daily automations from data source to result',
  caption:
    'A working day, drawn as a transit map: each line starts where the data lives and ends where the result lands.',
  aiKey: 'Claude or AI step',
  lines: [
    {
      name: 'Daily staffing and productivity report',
      schedule: 'Daily, before the start of the shift',
      color: 'blue',
      stations: [
        { label: 'BI dashboards' },
        { label: 'Scheduled task' },
        { label: 'Staffing and productivity figures compiled' },
        { label: 'Report ready for the Delivery Manager', kind: 'end' },
      ],
    },
    {
      name: 'Drop monitoring',
      schedule: 'All day',
      color: 'red',
      stations: [
        { label: 'Ticket queue, Claude connector' },
        { label: 'Monitor checks for dropped tickets' },
        { label: 'Drop report built' },
        { label: 'Lead reviews and finalizes the report', kind: 'end' },
      ],
    },
    {
      name: 'Aging tickets report',
      schedule: 'Daily',
      color: 'amber',
      stations: [
        { label: 'Ticket system, Claude connector' },
        { label: 'Aging report pulled' },
        { label: 'Formatted summary' },
        { label: 'Posted to Teams channel', kind: 'end' },
      ],
    },
    {
      name: 'Escalation monitoring, RCA and CAP Report',
      schedule: 'on new escalations',
      color: 'ai',
      stations: [
        { label: 'Vendor escalations' },
        { label: 'Claude reads ticket history', kind: 'ai' },
        { label: 'Drafts RCA and CAP', kind: 'ai' },
        { label: 'Lead reviews and approves', kind: 'end' },
      ],
    },
    {
      name: 'Parts inventory and return tracking',
      schedule: 'Daily',
      color: 'green',
      stations: [
        { label: 'Parts records, Excel and Sharepoint Online' },
        { label: 'Tracker flags status by due date' },
        { label: 'Inventory and loan reports' },
        { label: 'Parts returned on time', kind: 'end' },
      ],
    },
  ],
}

export const workSection: SectionText = {
  heading: 'Work automations',
  intro:
    'Built on my own initiative at a field-service IT company.',
}

export const workCardLabels = {
  problem: 'Problem',
  built: 'What I built',
} as const

export const workAutomations: WorkAutomation[] = [
  {
    title: 'Scheduled staffing and productivity reports',
    color: 'blue',
    problem:
      'Every morning Leads compiles staffing report and accounts available technicians per skill, leave and productivity numbers by hand from BI dashboards and ticketing system.',
    built:
      'Scheduled tasks that gather the figures and produce the daily report before the shift starts.',
    result:
      'Result: the report is ready on time, every day, with no manual compiling.',
    tags: ['Power Automate', 'Claude', 'Power BI', 'Outlook'],
  },
  {
    title: 'AI-drafted RCA and CAP',
    color: 'ai',
    problem:
      'Each escalation needed its full ticket history read and a root cause analysis and corrective action plan written.',
    built:
      'A workflow that detects new escalations, has Claude review the history, and drafts the RCA and CAP for the Leads to check.',
    result:
      'Result: I edit and approve a draft instead of starting from a blank page.',
    tags: ['Claude', 'AI agent workflow', 'Lead approval'],
  },
  {
    title: 'Dropped-ticket monitoring',
    color: 'red',
    problem:
      'Dropped tickets were found late, after they had already hurt service levels.',
    built:
      'Power Automate flows that watch the queue through the day, run an overnight sweep, and build a drop report.',
    result:
      'Result: drops surface the same day, while they can still be fixed.',
    tags: ['Power Automate', 'Claude', 'Scheduled flows', 'Reporting'],
  },
  {
    title: 'Aging tickets to Teams',
    color: 'amber',
    problem:
      'Old tickets sat unnoticed because nobody pulled the report regularly.',
    built:
      "A Claude scheduled task that pulls the aging-ticket report and posts it to the team's Teams channel.",
    result: 'Result: the whole team sees what is ageing without asking.',
    tags: ['Claude', 'Scheduled tasks', 'Microsoft Teams'],
  },
  {
    title: 'Parts inventory and return tracking',
    color: 'green',
    problem:
      'Parts shipments and returns were checked manually, one ticket at a time.',
    built:
      'A self-maintaining tracker that flags delivery status from expected dates, creates and sends an email to concerned technicians, posts summary reports to a Teams channel, plus inventory and loan reports.',
    result: 'Result: daily manual checks replaced by a colour-coded view.',
    tags: ['Power Automate', 'Claude', 'Excel', 'Sharepoint Online'],
  },
  {
    title: 'Dispatch browser toolkit',
    color: 'ink',
    problem:
      'Dispatchers copied ticket details by hand which is really time-consuming.',
    built:
      'A Chrome/Edge extension that extracts ticket data, tracks open tickets and finds the nearest technician through a geocoding API.',
    result: 'Result: lookups that took minutes now take a click.',
    tags: ['Claude', 'JavaScript', 'Manifest V3', 'REST API'],
  },
]

export const projectsSection: SectionText = {
  heading: 'Personal projects',
  intro:
    'Built in my own time, mostly with Claude Code, and version-controlled on GitHub.',
}

export const personalProjects: PersonalProject[] = [
  {
    title: 'Live raffle and bingo web app',
    color: 'blue',
    description:
      'A raffle and bingo system run live at an alumni fundraising event. Hosted on Netlify with a Firebase database locked down by access rules, and updated through GitHub commits.',
    tags: ['HTML/CSS/JS', 'Firebase', 'Netlify', 'GitHub'],
  },
  {
    title: 'Automated trading systems',
    color: 'ai',
    description:
      'MetaTrader 5 programs started with ChatGPT, then iterated through 30+ tested versions with Claude Code: risk limits, logging, CSV reports, a live dashboard, and an hourly scheduled task that checks live logs for errors.',
    tags: ['MQL5', 'Claude Code', 'Testing', 'Monitoring'],
  },
  {
    title: 'Indicators and utilities',
    color: 'green',
    description:
      'Custom multi-timeframe charting indicators in Pine Script, and a PowerShell disk-space scanner written so non-technical users can run it safely.',
    tags: ['Pine Script', 'PowerShell'],
  },
]

export const buildSection: SectionText = {
  heading: 'How I build',
  intro: 'The same loop for every tool, at work and at home.',
}

export const buildSteps: BuildStep[] = [
  {
    title: 'Spot the waste',
    description: 'Find the task people repeat by hand every day.',
  },
  {
    title: 'Build with AI',
    description: 'Write and refine the code with Claude and Claude Code.',
  },
  {
    title: 'Test and break it',
    description: 'Run it on real cases, find the edge cases, fix them.',
  },
  {
    title: 'Version it',
    description: 'Commit changes to GitHub so every step can be rolled back.',
  },
  {
    title: 'Keep it running',
    description: 'Schedule it, monitor it, and document it for others.',
  },
]

export const skills: SkillGroup[] = [
  {
    name: 'AI tools',
    items:
      'Claude, Claude Code, Claude Desktop, ChatGPT, AI-assisted coding and debugging, agent workflows, scheduled AI tasks',
  },
  {
    name: 'Automation and integration',
    items:
      'Power Automate, Claude scheduled tasks, Teams posting, REST APIs, Power Query, PowerShell, browser extensions',
  },
  {
    name: 'Development',
    items: 'JavaScript, HTML/CSS, MQL5, Pine Script, testing and bug fixing',
  },
  {
    name: 'Version control and hosting',
    items: 'Git, GitHub, Netlify, Firebase',
  },
]

export const footerNote =
  "Work projects are described in general terms to protect my employer's systems and data. Contact details are on my résumé."

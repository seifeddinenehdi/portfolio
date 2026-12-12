export type Cert = {
  name: string
  issuer: string
  date: string
  status: 'earned' | 'in-progress'
}

export const certs: Cert[] = [
  { name: 'CCNA', issuer: 'Cisco', date: 'Oct 2026', status: 'earned' },
  { name: 'Security+ (SY0-701)', issuer: 'CompTIA', date: 'Nov 2026', status: 'earned' },
  { name: 'Linux+', issuer: 'CompTIA', date: 'Expected Jan 2027', status:'in-progress' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Expected Jan 2027', status: 'in-progress' },
]

export type Project = {
  title: string
  problem: string
  tags: string[]
  status: 'done' | 'in-progress'
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'Vulnerability Dashboard',
    problem: 'Tracks actively exploited vulnerabilities from the CISA KEV catalog so teams know what to patch first.',
    tags: ['Python', 'React', 'TypeScript', 'Security'],
    status: 'in-progress',
  },
  {
    title: 'Help Desk PowerShell Toolkit',
    problem: 'Automates common Tier 1 tasks: new user setup, password resets, and system info reports.',
    tags: ['PowerShell', 'Active Directory', 'Windows'],
    status: 'in-progress',
  },
  {
    title: 'Network Automation Lab',
    problem: 'Pushes router and switch configs with Python instead of typing them by hand.',
    tags: ['CCNA', 'Python', 'Cisco'],
    status: 'in-progress',
  },
  {
    title: 'Portfolio Website',
    problem: 'This site, built from scratch with React and TypeScript using data-driven components.',
    tags: ['React', 'TypeScript', 'Vite'],
    status: 'done',
  },
]
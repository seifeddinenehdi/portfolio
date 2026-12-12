export type Cert = {
  name: string
  issuer: string
  date: string
  status: 'earned' | 'in-progress'
}

export const certs: Cert[] = [
  { name: 'CCNA', issuer: 'Cisco', date: 'Oct 2026', status: 'earned' },
  { name: 'Security+ (SY0-701)', issuer: 'CompTIA', date: 'Nov 2026', status: 'earned' },
  { name: 'Linux+', issuer: 'CompTIA', date: 'Expected Jan 2027', status: 'in-progress' },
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
    title: 'Security Hardening & Threat Monitoring',
    problem: 'Deployed Wazuh SIEM to centralize Windows and Linux endpoint logs, investigate authentication events, and document remediation.',
    tags: ['Wazuh SIEM', 'Log Analysis', 'Hardening', 'Windows', 'Linux'],
    status: 'done',
  },
  {
    title: 'Enterprise Network Infrastructure',
    problem: 'Built a multi-department network with VLANs, 802.1Q trunking, inter-VLAN routing, OSPF, DHCP, and ACLs.',
    tags: ['Cisco IOS', 'Packet Tracer', 'OSPF', 'VLANs', 'ACLs'],
    status: 'done',
  },
  {
    title: 'Secure AWS Cloud Infrastructure',
    problem: 'Deployed a VPC with public and private subnets and EC2, secured with least-privilege IAM, security groups, and CloudWatch alarms.',
    tags: ['AWS', 'VPC', 'IAM', 'EC2', 'S3', 'CloudWatch'],
    status: 'done',
  },
  {
    title: 'Windows & Linux Systems Administration',
    problem: 'Managed Active Directory users, groups, and Group Policy, plus Ubuntu permissions, services, SSH, and firewall rules.',
    tags: ['Windows Server', 'Active Directory', 'GPO', 'Ubuntu', 'SSH'],
    status: 'done',
  },
  {
    title: 'Small Business IT Infrastructure (Capstone)',
    problem: 'Designed an integrated environment for a simulated small business: Windows workstations, Linux servers, segmented networks, and AWS.',
    tags: ['Networking', 'Windows', 'Linux', 'AWS', 'Monitoring'],
    status: 'done',
  },
  {
    title: 'Python File Automation (Freelance)',
    problem: 'Wrote Python scripts that clean, validate, and convert Excel, CSV, and PDF files for clients, replacing repetitive manual work.',
    tags: ['Python', 'Automation', 'Data Processing'],
    status: 'done',
  },
  {
    title: 'Portfolio Website',
    problem: 'This site, built from scratch with React and TypeScript using data-driven components and deployed on Vercel.',
    tags: ['React', 'TypeScript', 'Vite', 'Vercel'],
    status: 'done',
    github: 'https://github.com/seifeddinenehdi/portfolio',
  },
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
]
export type Job = {
  role: string
  company: string
  location: string
  dates: string
  points: string[]
}

export const experience: Job[] = [
  {
    role: 'Freelance IT & Technical Support Specialist',
    company: 'Upwork (Independent Contractor)',
    location: 'Remote',
    dates: 'Oct 2026 – Present',
    points: [
      'Remote help desk support for small business clients: email configuration, connectivity, and software issues',
      'Python scripts to automate cleaning, validation, and conversion of Excel, CSV, and PDF files',
      'Configured email filtering rules and resolved user issues with clear step-by-step instructions',
      'Cross-browser website testing: reproduced and documented defects with fix recommendations',
    ],
  },
  {
    role: 'Bookseller / Customer Service Associate',
    company: 'Barnes & Noble',
    location: 'Alexandria, VA',
    dates: 'Jul 2026-Dec 2026',
    points: [
      'Resolved transaction issues and customer inquiries in a fast-paced retail environment',
      'Managed receiving, inventory organization, and record accuracy',
    ],
  },
]
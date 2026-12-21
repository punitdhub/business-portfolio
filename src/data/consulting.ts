// Wording from the approved consulting page copy (2026-12-08) and capability deck v11.
export const ways = [
  { name: 'Advise', what: 'Security architecture and tool selection.', get: 'A target design and a prioritized roadmap.' },
  { name: 'Assess', what: 'Controls, cloud setup, vulnerabilities and response readiness.', get: 'Findings ranked by risk, with a fix for each.' },
  { name: 'Implement', what: 'Project-based deployment with your team.', get: 'Tested controls, documentation and training.' },
];

export const steps = [
  { n: '01', t: 'Scope', d: 'Written scope, deliverables and price.' },
  { n: '02', t: 'Plan', d: 'Phases and a timeline sized to your environment.' },
  { n: '03', t: 'Deploy', d: 'Pilot first, then agreed waves.' },
  { n: '04', t: 'Hand over', d: 'Training, documentation, runbooks and next steps.' },
];

export const why = [
  { t: 'The right experts', d: 'We bring in experts from across cybersecurity as the work needs them.' },
  { t: 'Vendor-neutral', d: 'Bring your own tools and we deploy and tune them, or we help you choose.' },
  { t: 'Clear from the start', d: 'Scope and deliverables agreed before work begins.' },
];

export const services = [
  ['Vulnerability management', 'Scanning, risk ranking, remediation workflow', 'Scan schedule, ranked backlog with owners, leadership report'],
  ['Cloud security (Azure and AWS)', 'Identity, configuration and logging review and fixes', 'Ranked findings, agreed fixes, secure baseline'],
  ['Security assessments', 'Controls, process and tool review', 'Executive summary, risk register, action plan'],
  ['Endpoint and EDR', 'Plan, deploy and tune next-generation EDR', 'Agreed devices covered, tested response actions, admin guide'],
  ['Email and anti-phishing', 'Email security gateway, SPF, DKIM and DMARC', 'Filtering policies, sender protection, handover guide'],
  ['Security awareness', 'Role-based training and phishing simulations', 'Training plan, first campaign, results report'],
  ['Network and internet', 'Firewall and segmentation review, secure web access', 'Rule recommendations, segmentation design, web policies'],
  ['SIEM, SOAR and SOC setup', 'Log sources, detections, automation', 'Tested detections and playbooks, analyst runbooks'],
  ['Incident response readiness', 'Response plan, playbooks, tabletop exercise', 'Plan, playbooks, exercise report'],
  ['Security architecture', 'Design and review of new or changing systems', 'Target architecture, required controls'],
];

// Copy approved in the December 2026 design review.
export const modes = [
  { name: 'Assess', key: 'review and rank', what: 'A structured review of your current security position, with risks prioritized by business impact.' },
  { name: 'Advise', key: 'design and guide', what: 'Architecture, roadmap and technology guidance that supports confident investment decisions.' },
  { name: 'Implement', key: 'deploy and hand over', what: 'Phased deployment alongside your team, with testing, documentation and a formal handover.' },
];

const A = 'Assess', D = 'Advise', I = 'Implement';
const s = (name: string, tags: string[], what: string, get: string) => ({ name, tags, what, get });

export const areas = [
  { id: 'weaknesses', title: 'Find and Fix Weaknesses', line: 'Know what is exposed and what to fix first.', services: [
    s('Vulnerability Management', [A, I], 'Scanning, risk ranking, remediation workflow', 'Ranked backlog with owners, leadership report'),
    s('Security Assessments', [A], 'Controls, process and tool review', 'Executive summary, risk register, action plan'),
    s('Product Security Review', [A, D], 'Design, access, data handling and release process of a product you build', 'Ranked fixes with a done-when test for each'),
    s('Security Architecture', [D], 'Design and review of new or changing systems', 'Target architecture, required controls'),
  ] },
  { id: 'cloud-ai', title: 'Secure Cloud and AI', line: 'Use cloud and AI tools without losing control of data.', services: [
    s('Cloud Security (Azure and AWS)', [A, D], 'Identity, configuration and logging review, with design guidance', 'Ranked findings, recommended fixes, secure baseline design'),
    s('AI Security Review', [A, D], 'AI tools in use, the data they reach, access and usage rules', 'AI tool inventory, ranked risks, draft usage policy'),
  ] },
  { id: 'people-devices', title: 'Protect People and Devices', line: 'Close the everyday ways attackers get in.', services: [
    s('Endpoint and EDR', [I], 'Plan, deploy and tune next-generation EDR', 'Devices covered, tested response actions'),
    s('Email and Anti-Phishing', [I], 'Email security gateway, SPF, DKIM and DMARC', 'Filtering policies, sender protection'),
    s('Network and Internet', [A, D], 'Firewall, segmentation and web access review', 'Rule recommendations, segmentation design'),
    s('Security Awareness', [I], 'Role-based training and phishing simulations', 'Training plan, first campaign, results'),
  ] },
  { id: 'detect-respond', title: 'Detect and Respond', line: 'Notice trouble early and know what to do.', services: [
    s('SIEM, SOAR and SOC Setup', [I], 'Log sources, detections, automation', 'Tested detections, playbooks, runbooks'),
    s('Incident Response Readiness', [D, I], 'Response plan, playbooks, tabletop exercise', 'Plan, playbooks, exercise report'),
  ] },
];

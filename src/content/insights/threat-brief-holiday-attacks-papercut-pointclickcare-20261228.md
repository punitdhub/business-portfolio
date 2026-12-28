---
title: 'Threat Brief: Holiday-week attacks hit PaperCut print servers, Orlando Health and PointClickCare'
description: 'PaperCut NG/MF zero-days exploited in what it calls AI-generated attacks; Orlando Health and PointClickCare took systems offline over Christmas.'
pubDate: 2026-12-28
kind: threat-brief
confirmed: true
draft: false
tags: ['threat brief', 'papercut', 'healthcare', 'ai-enabled attacks', 'incident response', 'zero-day']
glance:
  - label: 'PaperCut fix'
    value: 'NG/MF 26.0.8 and 25.0.15, scheduled 2026-12-28 23:00 UTC'
  - label: 'Exploited'
    value: 'Yes, internet-facing NG/MF servers (PaperCut)'
  - label: 'Healthcare'
    value: 'Orlando Health and PointClickCare took systems offline'
  - label: 'CVEs'
    value: 'Not yet published by PaperCut'
sources:
  - title: 'PaperCut: Advance notice, PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026'
    url: 'https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/'
  - title: 'Bay News 9: Orlando Health confirms it defended against cyberattack'
    url: 'https://baynews9.com/fl/tampa/news/2026/12/25/orlando-health-confirms-it-defended-against-cyberattack'
  - title: 'PointClickCare: SaaS Service Status'
    url: 'https://status.pointclickcare.com/'
  - title: 'CBC News (via Yahoo News Canada): Cybersecurity incident at electronic health records service blamed for Ontario care home outages'
    url: 'https://ca.news.yahoo.com/cybersecurity-incident-electronic-health-records-195530366.html'
---

Attackers kept working through the holiday week. A print management vendor warned that its servers were under attack, a Florida hospital system said it was fighting an AI-enabled hacking tool, and a nursing home records provider took its main platform offline on Christmas morning. Two of the three involve AI tooling; all three hit systems that are hard to switch off.

## What is confirmed

**PaperCut NG/MF**

- [PaperCut](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/) says it is aware of targeted exploitation of PaperCut NG and MF servers that can be reached from the internet. It says it received confidential briefings from security intelligence groups and Anthropic's security research lab that "complex AI generated multi-step attacks" are being developed and used against NG/MF.
- According to PaperCut, Anthropic's researchers found the activity, used Claude to identify potential exploits, and reproduced them in a lab before reporting them.
- Fixes are in PaperCut NG/MF 26.0.8 and 25.0.15, scheduled for 23:00 UTC on 28 December (6 PM Toronto, 10 AM AEDT on 29 December) through the in-product check for upgrades. Versions 26.0.7 and 25.0.14, including servers updated after PaperCut's 10 December bulletin, are still affected.
- PaperCut says it is not technically feasible to backport the fixes to version 24 or earlier. Customers on those versions need to move to version 26 first.
- PaperCut Hive, PaperCut Pocket, Mobility Print and Print Deploy are not affected.
- PaperCut believes the attack was timed for the holidays, when staffing is low.

**Orlando Health**

- Orlando Health took systems offline after a cyber event earlier in the week. On 24 December it told [Bay News 9](https://baynews9.com/fl/tampa/news/2026/12/25/orlando-health-confirms-it-defended-against-cyberattack): "We are actively defending select systems against Artex, an AI-enabled hacking tool." Staff lost access to electronic medical records and used pen and paper.

**PointClickCare**

- PointClickCare, whose cloud software holds resident records and medication charts for nursing homes, took its Senior Care EHR platform and QuickMAR offline on 25 December after detecting suspicious activity. It describes the event as a security incident. CBC reports the disruption lasted until 26 December, when the platform came back online.
- [CBC News](https://ca.news.yahoo.com/cybersecurity-incident-electronic-health-records-195530366.html) reports that long-term care homes in the Greater Toronto Area and elsewhere in Ontario were affected, including Baycrest's long-term care home and homes run by Sienna Senior Living.
- On 27 December, PointClickCare's [status page](https://status.pointclickcare.com/) asked customers to make sure all pharmacy, lab and radiology messages and referrals sent from 5:00 a.m. EST on 25 December onward are resent and processed.

## Technical details

PaperCut says the attack chains multiple CVEs and that details will come in a security bulletin with the release. We won't speculate about the chain here.

PaperCut's notice lists signs of compromise to check for on NG/MF Application Servers:

- Administrator or user accounts you don't recognize, or accounts created and later deleted
- Unexpected changes to admin rights, scan actions, Site Servers or configuration
- Unfamiliar plugin files in the server/lib-ext directory
- A server.log file that is missing, truncated or edited
- Unexplained service restarts
- Outbound connections from the Application Server to unfamiliar addresses
- Security tool alerts that involve the Application Server

Orlando Health and PointClickCare have not published technical details.

## What is not known yet

- PaperCut's CVE numbers, how many servers were compromised, and who is behind the attacks.
- Whether Orlando Health patient data was accessed or taken.
- What happened at PointClickCare, and whether resident data was accessed. The company has confirmed a security incident, not a data breach, and has not linked it to AI tooling.

## Why it matters (our analysis)

These attacks landed on systems that run quietly in the background: print servers connected to user directories, hospital records platforms, and a cloud service nursing homes rely on for medication charts. When they go down, staff fall back to paper for days.

The PaperCut case shows how AI tooling is changing the timeline. The vendor learned of the attacks through briefings, published a warning before it had a fix, and asked customers to take servers offline over a holiday weekend. Once the fixed versions and bulletin are public, attackers can compare them with older builds, so the days after a release matter as much as the days before it.

PointClickCare's request to resend messages is a reminder that recovery doesn't end when a SaaS vendor's status page turns green. Orders, results and referrals sent during the outage may never have arrived.

## What to check this week

1. Find every PaperCut NG/MF server, including test and secondary servers, and confirm whether it can be reached from the internet. PaperCut recommends blocking inbound internet access, including through reverse proxies, until the fix is installed.
2. Install 26.0.8 or 25.0.15 as soon as it is available. If you're on version 24 or earlier, plan the move to version 26 now (PaperCut).
3. Check PaperCut servers against the signs of compromise above, and keep logs and evidence before rebuilding anything.
4. For each critical SaaS platform, write down what staff do if it goes offline for 48 hours, and who decides to switch to paper.
5. After any vendor outage, reconcile what was sent and received during the gap. PointClickCare customers should resend messages and referrals from 5:00 a.m. EST on 25 December onward, as the company asked.
6. Confirm that on-call staff can isolate a server over a holiday without waiting for sign-off.

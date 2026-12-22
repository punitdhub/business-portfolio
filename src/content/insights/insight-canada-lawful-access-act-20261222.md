---
title: 'Insight: Canada''s Lawful Access Act is law. What security and privacy teams should prepare'
description: 'Bill C-22 received royal assent on 16 December 2026. What it requires of service providers, when it takes effect, and what security leaders can do now.'
pubDate: 2026-12-22
kind: insight
confirmed: true
draft: false
tags: ['insight', 'canada', 'lawful access', 'bill c-22', 'privacy', 'data retention']
sources:
  - title: 'Parliament of Canada: Bill C-22, Lawful Access Act, 2026 (LEGISinfo)'
    url: 'https://www.parl.ca/LegisInfo/en/bill/45-1/c-22'
  - title: 'Parliament of Canada: Bill C-22 as assented to'
    url: 'https://www.parl.ca/DocumentViewer/en/45-1/bill/C-22/royal-assent'
  - title: 'Public Safety Canada: Lawful access legislation receives Royal Assent'
    url: 'https://www.canada.ca/en/public-safety-canada/news/2026/12/lawful-access-legislation-to-keep-canadians-safe-receives-royal-assent.html'
  - title: 'Library of Parliament: Legislative Summary of Bill C-22'
    url: 'https://lop.parl.ca/sites/default/files/researchpublications/legislativesummaries/pdf/45-1/pv_45-1-c22-e.pdf'
  - title: 'Michael Geist: Lawful Access Clears Parliament'
    url: 'https://www.michaelgeist.ca/2026/12/lawful-access-clears-parliament-how-the-government-ignored-critics-misled-senators-and-left-the-fight-over-bill-c-22-to-the-courts/'
  - title: 'Windscribe: Windscribe is leaving Canada'
    url: 'https://windscribe.com/blog/windscribe-is-leaving-canada/'
  - title: 'OpenMedia: Bill C-22''s passage is a generational mistake'
    url: 'https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake'
---

Canada's Lawful Access Act, Bill C-22, received royal assent on 16 December 2026 ([LEGISinfo](https://www.parl.ca/LegisInfo/en/bill/45-1/c-22)). It gives police and CSIS faster ways to identify the people behind accounts, and lets Ottawa require service providers to build lawful-access capabilities and keep metadata. Most obligations depend on regulations and orders that don't exist yet, so organizations have time to prepare.

## What happened

The law has two main parts ([bill as assented to](https://www.parl.ca/DocumentViewer/en/45-1/bill/C-22/royal-assent)).

**Part 1 changes the Criminal Code and the CSIS Act.** It takes effect on the 180th day after royal assent, which is 14 June 2027.

- Police can send a telecommunications provider a "confirmation of service" demand, asking whether it serves a given subscriber or identifier ([Library of Parliament](https://lop.parl.ca/sites/default/files/researchpublications/legislativesummaries/pdf/45-1/pv_45-1-c22-e.pdf)). CSIS gets a similar power.
- With a judge's approval, police can obtain a subscriber information production order from any person who provides services to the public. The threshold is "reasonable grounds to suspect", lower than for a general production order.

**Part 2 creates the Supporting Authorized Access to Information Act.** It takes effect on a date the federal cabinet will set.

- It covers "electronic service providers": anyone who provides an electronic service to people in Canada or carries on business here. That reaches well beyond phone companies.
- Duties fall on "core providers", which regulations will name by class ([Public Safety Canada](https://www.canada.ca/en/public-safety-canada/news/2026/12/lawful-access-legislation-to-keep-canadians-safe-receives-royal-assent.html)). Regulations can require them to keep categories of metadata for up to six months. Message content, web browsing history and social media activity are excluded.
- The Minister of Public Safety can also order any provider to build specific capabilities, once the Intelligence Commissioner approves. The order must be "necessary and proportional", and the provider may not disclose it without the Minister's permission.
- A provider does not have to comply if it would mean introducing a "systemic vulnerability" in authentication, encryption or other protections. There is no duty to decrypt unless the provider supplied the encryption and can decrypt it.
- Administrative penalties reach $250,000 per violation for organizations, and fines on conviction reach $500,000.

The Senate tried to add a necessity and proportionality test for every obligation in the regulations, an annual report on subscriber information orders, and an encryption clarification. The government rejected all three ([Michael Geist](https://www.michaelgeist.ca/2026/12/lawful-access-clears-parliament-how-the-government-ignored-critics-misled-senators-and-left-the-fight-over-bill-c-22-to-the-courts/)). On the day of royal assent, the Toronto-based VPN company Windscribe said it would move its headquarters out of Canada ([Windscribe](https://windscribe.com/blog/windscribe-is-leaving-canada/)).

## Why it matters for security leaders (our analysis)

Few organizations will be core providers. Many more will receive production orders, under a lower threshold from June 2027. A request handled badly is both a legal risk and a privacy incident.

Retention is the bigger question. Data a provider must keep is data it must protect. Six months of connection records for every user is a target, and it raises the stakes of every breach.

The secrecy matters too. A ministerial order could require changes that the security team has to build but cannot discuss with customers or auditors. The systemic vulnerability exception is the main protection, so engineers need to be able to explain why a requested capability would weaken authentication or encryption.

## What security teams can do now

- **Map exposure.** Check whether you provide an "electronic service" to people in Canada, and which data you would hand over or retain.
- **Formalize lawful-request handling.** Name an owner, a legal review step, a verification process for fake demands, and a log of what was disclosed.
- **Design for retention you may not want.** Know where connection metadata would live, who could access it, how it is encrypted and when it is deleted.
- **Prepare the systemic vulnerability case** before any order arrives.
- **Bring legal, privacy and engineering together early.** Retention, disclosure and secret orders cut across all three.

Our analysis: telecom and cloud providers serving Canada will feel this first, but any service with Canadian users should check its position before regulations are written.

## What to watch next

- Public Safety Canada's consultations on regulations, and which classes of providers become core providers.
- Part 1 coming into force on 14 June 2027.
- A Charter challenge, which [OpenMedia](https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake) says it will support.

This article is general information, not legal advice.

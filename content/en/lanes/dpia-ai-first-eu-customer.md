---
title: "Yitzy Hammer | Do You Need a DPIA Before an EU Customer?"
description: "Yitzy Hammer explains when a DPIA for an AI system is required or only recommended in Israel and in the EU, plus a checklist for your first EU customer."
slug: "guides/dpia-ai-first-eu-customer"
kind: "guide"
h1: "DPIA for AI: Do You Need One, and What to Close Before Your First EU Customer"
serviceType: "Data privacy and AI governance guidance"
answer: "Israeli law has no general duty to carry out a privacy impact assessment (DPIA) before using an AI system, but the Privacy Protection Authority recommends one, especially for high-risk AI, and it overlaps with the database definition document that the Data Security Regulations require. Under GDPR Article 35 a DPIA is mandatory before processing that is likely to result in high risk, which covers many AI systems. In a typical SaaS deal the EU customer owes the DPIA and the non-EU vendor supplies the inputs. Yitzy Hammer's guide sets out the tests for each case and a checklist for closing a first EU customer."
publishedAt: 2026-12-07
updatedAt: 2026-12-30
image: "dpia-ai-first-eu-customer"
imageAlt: "Editorial cartoon: a judge ape in a barrister wig hits a red stop button at an airport X-ray, and the screen shows a mess of documents inside an AI cube, while a worried founder watches and a plane waits outside."
heUrl: "https://www.hlawco.com/he/guides/dpia-ai-first-eu-customer"
related:
  - label: "Data Privacy"
    href: "/data-privacy"
  - label: "AI Governance"
    href: "/ai-governance"
  - label: "The EU AI Act: A Guide for Companies Outside the EU"
    href: "/eu-ai-act"
  - label: "Israeli privacy law, Amendments 13 and 15 and AI (Hebrew guide)"
    href: "/he/guides/amendment-13-ai"
    lang: "he"
  - label: "AI usage policy template (Hebrew guide)"
    href: "/he/guides/ai-usage-policy-template-2026"
    lang: "he"
faqs:
  - question: "Is a DPIA legally required in Israel before using an AI system?"
    answer: "Not as a general rule. In its April 2025 draft AI guidance, the Israeli Privacy Protection Authority states that Israeli law has no duty to carry out a privacy impact assessment before processing personal data, but it recommends one before using AI systems on personal data, especially high-risk systems. What is mandatory is the database definition document under regulation 2 of the Data Security Regulations, and a DPIA is a natural way to prepare it."
  - question: "When does the GDPR require a DPIA for an AI system?"
    answer: "Article 35 GDPR requires a DPIA before processing that is likely to result in a high risk to people's rights and freedoms. It is expressly required for systematic and extensive profiling that leads to decisions with legal or similarly significant effects, for large-scale processing of sensitive data, and for large-scale systematic monitoring of public areas. The EDPB-endorsed guidelines add that meeting two or more of nine criteria usually means a DPIA is needed."
  - question: "We are a non-EU SaaS vendor selling to an EU company. Do we have to carry out the DPIA ourselves?"
    answer: "Usually not. The DPIA duty sits with the controller, which in a standard SaaS deal is your customer. As processor you must assist the controller under Article 28(3)(f) GDPR, so expect to provide a description of the processing, the data flows, your sub-processors, your security measures and the known risks. If you use customer data for your own purposes, such as training your own models, you become a controller for that use and the DPIA is yours."
  - question: "What is the difference between a DPIA and a FRIA under the EU AI Act?"
    answer: "A DPIA under GDPR Article 35 assesses the risk to people from processing personal data. A FRIA under Article 27 of the EU AI Act assesses the impact of a high-risk AI system on fundamental rights, and only certain deployers must do one: public bodies, private entities providing public services, and deployers of credit scoring and life and health insurance pricing systems. Where a DPIA already covers part of it, the FRIA complements it. The high-risk rules for Annex III systems apply from 2 December 2027."
  - question: "Do Israel's 2023 regulations on data transferred from the EEA apply to small startups?"
    answer: "Yes, if you are the database owner, with no exemption for small companies. If you only process data for your customer, the duties usually reach you through the contract, so check which role you hold."
  - question: "What should a startup outside the EU have ready before signing its first EU customer?"
    answer: "Five things: a data map showing which personal data flows where, a data processing agreement checked against what the company can actually meet, a plan for the 2023 Israeli regulations on data from the EEA, a check of whether the EU AI Act applies to the product, and security documentation under the Israeli Data Security Regulations, including the database definition document and an incident procedure. A short DPIA support pack for the customer speeds up procurement."
---

A DPIA (data protection impact assessment) for an AI system is a written review of what the system does with personal data, what could go wrong for the people involved, and how you reduce that risk, done before the system goes live; under the GDPR it is required when processing is likely to be high risk, while in Israel it is recommended rather than required by statute.

Picture the moment. Your first EU customer has said yes. Then their procurement team sends over a security and privacy questionnaire, and one line asks: "Have you carried out a DPIA for this AI system?"

A quick personal note. My first piece on EU privacy law came out in May 2014, when I was a law student at IDC Herzliya. The EU's top court had just ruled in Google v. Spain that people can ask search engines to delist outdated or irrelevant results about them. I wrote about it on my Times of Israel blog in [The right to be forgotten](https://blogs.timesofisrael.com/the-right-to-be-forgotten-2/). Back then I thought the ruling threatened free speech and predicted not much would change in practice. Four years later GDPR wrote that right into law, and a lot changed. Today I help founders work through that same EU regime, and a DPIA is where it gets practical.

A DPIA is a data protection impact assessment. In Hebrew, the Privacy Protection Authority calls it תסקיר השפעה על הפרטיות. It is a working document, not a form: what your system does with personal data, what could go wrong for the people involved, and what you do about it, before the system goes live.

So where do things stand? In Israel, no statute requires one before you use an AI system, but the Privacy Protection Authority recommends it, and a good part of it overlaps with a document you must keep anyway. Under the GDPR, a DPIA is mandatory when processing is likely to be high risk, and many AI uses are. And in most vendor deals, the DPIA is your customer's job. Your job is to give them what they need to do it.

The rest of this guide shows how to tell which case you are in, then gives you a checklist for closing the first EU customer without a scramble. I hold the CIPP/E certification in European data protection law, and I help companies build one privacy program that works across the GDPR, Israeli privacy law and the other rules they sell into. More on that on my [data privacy page](/data-privacy).

## First question: whose DPIA is it?

Before the law, the roles. The GDPR puts the DPIA duty on the controller, the party that decides why and how personal data is processed (Article 35(1)).

- If you sell software that processes your customer's data on their instructions, your customer is usually the controller and you are the processor. The DPIA is theirs. Under Article 28(3)(f) you must help with it, which in practice means handing over a clear description of the system, the data flows and the risks.
- If your product serves EU consumers directly, or you use customer data for your own purposes, such as training your own models, you are a controller for that processing. That DPIA is yours.
- Many AI startups are both, for different activities. Decide the role per processing activity, not per company.

That is why the questionnaire line is rarely just "did you do a DPIA". It is really "can you help us do ours".

## Israeli law: no general duty, but something that looks a lot like one

The clearest statement comes from the Privacy Protection Authority's draft guidance on applying the Privacy Protection Law to AI systems, dated 28 April 2025. Section 7.5 says Israeli law does not include a duty to carry out a privacy impact assessment before processing personal data. It then says the Authority's position is that a DPIA, or a similar methodical process, before using AI systems on personal data, certainly high-risk ones, is the best way to verify and prove that the use meets the privacy rules.

Two things make that more than a suggestion in practice.

First, the Authority ties the DPIA to a document that is mandatory. Regulation 2(a) of the Privacy Protection Regulations (Data Security), 5777-2017, requires every database owner to keep a database definition document. It covers a general description of collection and use, the purposes, the types of information, transfers outside Israel, processing through an outside holder (your vendors), and the main security risks and how you handle them. You must update it whenever something significant changes, and review it every year by 31 December (regulation 2(b)). Regulation 2(c) adds an annual check that you do not hold more data than you need. Section 7.5.3 of the draft says a DPIA gives you what you need to prepare all of that.

Second, a new AI system that touches personal data is almost always a significant change: new purposes, new vendors, sometimes new transfers abroad. So you update the document anyway. A DPIA is the tidy way to do it.

A few more points on the Israeli side:

- Amendment 13 to the Privacy Protection Law took effect on 14 August 2025. It did not add a general DPIA duty, which fits the Authority's own statement.
- The Amendment 15 memorandum, published by the Ministry of Justice on 30 November 2026, proposes a DPIA duty for certain organizations when at least two of ten listed criteria are met (for example 200,000 or more data subjects, minors, or new technology). It is a draft, comments are open until 30 March 2027, and the text may change. I cover it in my [Hebrew guide on Amendments 13 and 15 and AI](/he/guides/amendment-13-ai).
- The AI guidance itself is still a draft. As of 7 December 2026, as far as I could find, only the April 2025 draft is available and no final version has been published.
- The Authority's own footnote notes that Article 35(1) of the GDPR already applies to Israeli organizations that are subject to the GDPR.

## GDPR Article 35: when a DPIA is required

The rule is in Article 35(1): before processing, where a type of processing, in particular using new technologies, is likely to result in a high risk to people's rights and freedoms, the controller must assess the impact. Article 35(3) lists three cases where a DPIA is always required:

1. A systematic and extensive evaluation of personal aspects based on automated processing, including profiling, on which decisions are based that have legal or similarly significant effects on a person.
2. Large-scale processing of special categories of data (health, biometric, genetic and so on) or of criminal conviction data.
3. Systematic monitoring of a publicly accessible area on a large scale.

For AI, the first case is the big one. The list is a floor, not a ceiling. Each national authority also publishes its own list of processing that needs a DPIA (Article 35(4)), so check the list for your customer's country.

To judge "likely high risk", the EU guidelines (WP248 rev.01, endorsed by the EDPB) give nine criteria:

1. Evaluation or scoring, including profiling and prediction.
2. Automated decisions with legal or similarly significant effect.
3. Systematic monitoring.
4. Sensitive data or data of a highly personal nature.
5. Large-scale processing.
6. Matching or combining datasets.
7. Data about vulnerable people (employees, patients, children).
8. Innovative use or new technology.
9. Processing that itself prevents people from exercising a right or using a service or contract.

The guidelines say that meeting two or more criteria will usually mean a DPIA is needed, that one can be enough, and that if you decide not to do one you should record why.

Here is how I would apply that to a few AI examples. These are illustrations of the method, not rulings:

- **A CV screening tool.** It scores people, it can drive hiring decisions, applicants and employees are in a position of power imbalance, which the guidelines flag, and it is new technology. Several criteria, so a full DPIA.
- **A model trained on health data.** Sensitive data, probably large scale, new technology. Full DPIA.
- **A customer risk or credit scoring model.** Scoring, automated decisions with significant effect, new technology. Full DPIA.
- **An internal assistant that summarizes meeting notes with no sensitive data.** Probably only the "new technology" criterion. Not required, but write a short screening note saying why.

A GDPR DPIA must contain at least four things (Article 35(7)): a systematic description of the processing and its purposes, an assessment of necessity and proportionality, an assessment of the risks to people, and the measures you will take to address them. Seek your data protection officer's advice if you have one (Article 35(2)). Review the DPIA when the risk changes (Article 35(11)). And if the risk is still high after your measures, you must consult the supervisory authority before you start (Article 36(1)).

## The EU AI Act: a different assessment with a similar name

The AI Act does not create a new DPIA. Article 26(9) says that deployers of high-risk AI systems use the information the provider must supply under Article 13 to meet their GDPR DPIA duty.

What the Act does add is the fundamental rights impact assessment, the FRIA, in Article 27. It applies before deploying a high-risk system listed in Annex III (with the exception of point 2, critical infrastructure), and only to these deployers: public bodies, private entities providing public services, and deployers of systems that assess creditworthiness or price life and health insurance (Annex III, points 5(b) and (c)). It covers how the system will be used, for how long and how often, who is likely to be affected, the specific risks of harm, human oversight and what happens if the risks materialize. The deployer notifies the market surveillance authority of the results (Article 27(3)). Where a DPIA already covers some of it, the FRIA complements the DPIA (Article 27(4)).

Timing matters. After the Digital Omnibus on AI (Regulation (EU) 2026/1744), the high-risk rules for Annex III systems apply from 2 December 2027, not 2 August 2026.

If you are the provider, you do not do the FRIA yourself. But your instructions for use and documentation are the raw material your customers use for their DPIA and, where it applies, their FRIA. For most Israeli startups today, the DPIA is the one that matters.

## Required or recommended: the comparison

| Situation | Under Israeli law | Under GDPR and the EU AI Act |
| --- | --- | --- |
| Low-risk internal AI use (summaries, drafting, no sensitive data) | Not required. The Authority recommends a DPIA or similar process before using AI on personal data. Update the database definition document. | Not required unless likely high risk. Record why you screened it out. |
| AI that scores, profiles or decides about people (hiring, credit, fraud, pricing) | Not required by statute. The Authority says a DPIA is the best way to prove compliance, certainly for high-risk AI. | Required before processing if likely high risk (Article 35(1) and (3)(a)). FRIA also for credit scoring and life and health insurance deployers from 2 December 2027. |
| Large-scale sensitive data (health, biometric, genetic) | Not required by statute. Recommended. Security duties and the database definition document apply. | Required (Article 35(3)(b)). |
| You are the vendor (processor) selling to an EU customer | Not a statutory DPIA duty. The database definition document and the outsourcing duties apply. | The customer's DPIA. You must assist (Article 28(3)(f)). |
| You are the controller and your product serves EU users | Israeli duties still apply. | Required if likely high risk. The DPIA is yours. |
| What may come next | The Amendment 15 memorandum proposes a DPIA duty for certain organizations when at least two of ten listed criteria are met. Draft only. | FRIA duties for certain Annex III deployers, from 2 December 2027. |

## How I decide, in four steps

1. **Role.** For each processing activity, are you controller or processor?
2. **Which law reaches it.** Israeli law, if the data sits in an Israeli database. The GDPR, if you are a controller targeting people in the EU, or through the contract if you are a processor. The AI Act, if you are a provider placing a system on the EU market or your system's output is used in the EU (Article 2(1)(a) and (c)).
3. **Count the criteria.** Two or more of the nine: do a full DPIA. One: do a short one, or write down why not. None: note it.
4. **Put it in writing.** Whatever the answer, keep a dated record, and update your Israeli database definition document.

## Checklist: closing your first EU customer

Most of this is documents and procedures, not engineering. Work through it in order.

### 1. Map your data

- ☐ One table, one row per data flow: what data, about whom, where it comes from, where it is stored (region), which vendors or models touch it, how long you keep it, when it is deleted, and whether it is used for training.
- ☐ Mark each flow as controller or processor.
- ☐ Flag the data that came from the European Economic Area. That is exactly what the 2023 Israeli regulations cover.
- ☐ Reuse the table as the base for your database definition document (regulation 2(a)) and, if you are a processor, your GDPR record of processing (Article 30(2)).

### 2. The data processing agreement (DPA)

- ☐ Read the customer's DPA against Article 28(3): processing only on documented instructions, confidentiality, security, sub-processor conditions, help with data subject requests and with DPIAs, deletion or return at the end, and audit rights.
- ☐ Check the incident notice window. Processors must tell the controller of a breach without undue delay (Article 33(2)). Never accept a number of hours you cannot meet.
- ☐ Check the sub-processor list. It must include your model provider and your cloud.
- ☐ Check what you may do with customer data. Training your own models on it needs an explicit yes, and your model vendor should not train on it either.
- ☐ Prepare your own DPA template so you are not always negotiating from the customer's paper.
- ☐ Check the transfer basis. Personal data moves from the EEA to Israel under the EU's adequacy decision for Israel (Decision 2011/61/EU), which remains in force, so standard contractual clauses are normally not needed.
- ☐ Flow the duties down to your own vendors. Regulation 15 of the Data Security Regulations requires you to assess the risk before engaging a vendor with access to a database, and to fix in the contract what data they may process and for what purposes, which systems they may access, deletion or return at the end, security, confidentiality undertakings, sub-vendors, and an annual report and incident notice to you.

### 3. The 2023 Israeli regulations on data from the EEA

These regulations bind the database owner, not a mere processor. If you only process data for your customer, the duties usually reach you through the contract. They were phased in (regulation 9): from 7 August 2023 for EEA data received from that day, from 7 May 2024 for EEA data received earlier, and from 1 January 2025 for other data in the same database. All three phases have passed, so the regulations apply now.

- ☐ Find the database that holds EEA data. The regulations cover that data and any other data in the same database, except information a person gave directly about themselves (regulation 2(a)).
- ☐ Deletion on request. On a written request you must delete the data, or de-identify it, if it was collected unlawfully or is no longer needed. Refusal is allowed only on listed grounds, such as legal obligations or legal proceedings, and you must give a written decision (regulation 3).
- ☐ Retention and accuracy. Have mechanisms to avoid keeping data you no longer need and to keep data accurate and up to date (regulations 4 and 5).
- ☐ Notice within one month. The individual must be told, directly or through the party that transferred the data, as soon as possible and no later than one month after you receive it: who you are, why the data was transferred, what type of data, and their rights to deletion, access and correction (regulation 6(a)). If you pass the data to a third party, a further notice follows (regulation 6(b)). There are exceptions, for example where the person already knows, or where notice would be an unreasonable burden considering that the transferring party can help (regulation 6(c)).
- ☐ Write the notice mechanism into the DPA. Usually the customer sends it and you supply the text. If it is not written down, the gap is yours.

### 4. EU AI Act applicability check

- ☐ Are you a provider, a deployer, or both? The Act reaches providers placing systems on the EU market wherever they are based, and providers and deployers outside the EU when the system's output is used in the EU (Article 2(1)(a) and (c)).
- ☐ Does the product come near a prohibited practice (Article 5)?
- ☐ Does it fall into an Annex III high-risk area, such as hiring or credit scoring? If so, the obligations start on 2 December 2027, and you should be building toward them now.
- ☐ If you are the provider, design it so people are told they are dealing with AI, unless it is obvious (Article 50(1)).
- ☐ AI literacy. Take measures to support your staff's understanding of the AI they use. The Act does not require a specific level (Article 4).
- ☐ If you are a high-risk provider, prepare the instructions for use and documentation your customers will need (Article 13).

### 5. Security

- ☐ Update the database definition document (regulation 2).
- ☐ Have a written security procedure that covers access, incident handling and reporting (regulation 11(b)).
- ☐ Keep an incident log, automated where possible (regulation 11(a)). For a severe incident you must notify the Registrar immediately and report the steps you took (regulation 11(d)). Medium-level databases review incidents at least yearly, high-level ones at least quarterly (regulation 11(c)).
- ☐ Know your database's security level (basic, medium or high). It depends on the type and size of the database.
- ☐ Expect the customer to ask for SOC 2 or ISO 27001. Neither is required by law, but they shorten the questionnaire.

### 6. Build a DPIA support pack

A two-page document your customer can drop into its own DPIA:

- ☐ What the system does and what it is for.
- ☐ The personal data it uses, and where it comes from.
- ☐ The models and vendors involved, and where data is stored.
- ☐ Whether anyone trains on the data.
- ☐ Retention and deletion.
- ☐ Human oversight of outputs and decisions.
- ☐ Security measures.
- ☐ Known risks, such as wrong outputs, inferred sensitive data or leakage through a vendor, and how you reduce them.

## Three mistakes I would avoid

1. Signing the customer's DPA without checking that you can meet its incident window.
2. Leaving your model provider off the sub-processor list.
3. Assuming that because the EU treats Israel as adequate, nothing applies to you. Adequacy is about the transfer. Your processor duties still apply. The 2023 Israeli regulations bind the database owner, so if you only process data for your customer, those duties usually reach you through the contract.

## Where to go next

If you want a second pair of eyes before your first EU deal closes, email me at [yitzy@hlawco.com](mailto:yitzy@hlawco.com) with a few lines about the product and the customer. If that support should stay in place after the deal, I do it as a [fractional general counsel](/fractional-gc). If you are still setting up the basics, start with my [AI governance page](/ai-governance), the [EU AI Act guide](/eu-ai-act), and my [Hebrew AI usage policy template](/he/guides/ai-usage-policy-template-2026). For regular updates on AI, privacy and emerging tech, subscribe to the [Beyond the Code Brief](https://byndthecode.substack.com/).

This guide is general information, not legal advice. Last updated 7 December 2026.

## Sources

- [Privacy Protection Authority, draft guidance: application of the Privacy Protection Law to AI systems (28 April 2025), PDF, section 7.5](https://www.gov.il/BlobFolder/rfp/ai_reg/he/ai_regu_draft.pdf)
- [Privacy Protection Authority, guidance page on AI systems](https://www.gov.il/he/pages/ai_reg)
- [Privacy Protection Regulations (Data Security), 5777-2017, full text (Nevo)](https://www.nevo.co.il/law_html/law00/144811.htm)
- [Privacy Protection Regulations (Data Security), 5777-2017, official English translation (PPA)](https://www.gov.il/BlobFolder/legalinfo/data_security_regulation/en/5777%E2%80%932017.pdf)
- [Privacy Protection Regulations (Instructions for Data that was Transferred to Israel from the European Economic Area), 5783-2023](https://www.gov.il/en/pages/datatransferredisrael2023)
- [Official text of the 2023 EEA regulations, Kovetz HaTakanot 10637 (regulations 2 to 6 and 9)](https://olaw.org.il/takanot/takanot-10637.pdf)
- [GDPR, Regulation (EU) 2016/679, official text (Articles 28, 33, 35 and 36)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)
- [GDPR Article 35, annotated text](https://gdpr-info.eu/art-35-gdpr/)
- [GDPR Article 36, annotated text](https://gdpr-info.eu/art-36-gdpr/)
- [Article 29 Working Party, Guidelines on DPIA (WP248 rev.01), endorsed by the EDPB](https://ec.europa.eu/newsroom/article29/items/611236/en)
- [EU AI Act, Regulation (EU) 2024/1689, official text](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)
- [EU AI Act, Article 27: fundamental rights impact assessment](https://artificialintelligenceact.eu/article/27/)
- [Regulation (EU) 2026/1744 (Digital Omnibus on AI)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)
- [European Commission: AI Omnibus enters into force (27 July 2026)](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force)
- [AI Act Service Desk: Article 4, AI literacy](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4)
- [Commission Decision 2011/61/EU on the adequate protection of personal data in Israel](https://eur-lex.europa.eu/eli/dec/2011/61/oj/eng)
- [European Commission adequacy decisions, including Israel](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en)
- [Amendment 15 memorandum: proposed DPIA duty](https://dpolex.co.il/law/amendment-15/)
- [My Hebrew guide: Amendments 13 and 15 to the Privacy Protection Law and AI](https://www.hlawco.com/he/guides/amendment-13-ai)

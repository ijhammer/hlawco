---
title: "Yitzy Hammer | Israel Privacy Enforcement and AI: What to Fix"
description: "Yitzy Hammer explains how Israel's Privacy Protection Authority now fines directly under Amendment 13, what it has enforced so far, and a 30 day checklist for AI teams."
slug: "guides/israel-privacy-enforcement-ai-amendment-13"
kind: "guide"
h1: "Israel's Privacy Regulator Can Fine Directly Now. Here Is What It Checks When You Use AI"
serviceType: "Data privacy and AI governance guidance"
answer: "Since Amendment 13 took effect on August 14, 2025, Israel's Privacy Protection Authority can fine companies directly, without a court. Amounts are set by formula and capped at 5% of annual turnover. As of December 12, 2026 it has imposed four sanctions totaling ₪588,000, for late security incident reports, a missing privacy notice and an unlisted vendor, and none over AI. Yitzy Hammer's guide explains how enforcement works and gives a 30 day checklist for AI teams."
publishedAt: 2026-12-12
updatedAt: 2026-12-30
image: "israel-privacy-enforcement-ai-amendment-13"
imageAlt: "Editorial cartoon: a judge ape in a barrister wig and black robe, a cigarette in his mouth and a PPA clipboard under his arm, raises a gavel and holds up a hand to stop a steam locomotive marked AI, while two flustered founders clutch paperwork on the engine and a sign beside the ape reads Tickets, please."
heUrl: "https://www.hlawco.com/he/guides/amendment-13-enforcement-ai"
related:
  - label: "Data Privacy"
    href: "/data-privacy"
  - label: "AI Governance"
    href: "/ai-governance"
  - label: "DPIA for AI: Do You Need One, and What to Close Before Your First EU Customer"
    href: "/guides/dpia-ai-first-eu-customer"
  - label: "What Is a Fractional General Counsel?"
    href: "/fractional-gc"
  - label: "Israeli privacy law, Amendments 13 and 15 and AI (Hebrew guide)"
    href: "/he/guides/amendment-13-ai"
    lang: "he"
  - label: "AI usage policy template (Hebrew guide)"
    href: "/he/guides/ai-usage-policy-template-2026"
    lang: "he"
faqs:
  - question: "Can Israel's Privacy Protection Authority fine a company directly?"
    answer: "Yes. Since Amendment 13 took effect on August 14, 2025, the Privacy Protection Authority (PPA) can impose financial sanctions itself, without going to court, for breaches of the Privacy Protection Law, the Data Security Regulations and the 2023 regulations on data transferred from the EEA. Amounts are set by formula. For example, processing personal data unlawfully is ₪4 per person in the database (₪8 if it includes specially sensitive data), with a minimum of ₪200,000. The total cannot exceed 5% of annual turnover, and reductions of up to 70% are available."
  - question: "Has the PPA fined anyone over AI yet?"
    answer: "Not as of December 12, 2026, according to the public enforcement trackers I checked. The four financial sanctions so far, totaling ₪588,000, were about late reporting of serious security incidents, a sign-up form with no proper privacy notice, and a vendor missing from a database's documentation. AI deployments rely on the same basics, so those are the first things to fix."
  - question: "Is the PPA's AI guidance binding?"
    answer: "Not yet. The PPA's guideline on applying the Privacy Protection Law to AI systems was published as a draft on April 28, 2025, and I found no final version. A draft does not bind anyone, but it shows how the PPA reads the law and how it intends to apply it. It says the law applies to AI models that process personal data in training and in use, that inferences about people are personal data, and that organizations whose staff use outside AI tools need a dedicated internal policy."
  - question: "Do I need a data protection officer if I run an AI company in Israel?"
    answer: "Possibly. A DPO is mandatory for public bodies, for data brokers with databases of more than 10,000 people, for organizations whose core activity involves systematic monitoring of people at significant scale, and for organizations whose core activity involves large volumes of specially sensitive data. There is no fixed headcount for \"significant scale\", so document the decision either way. The PPA published final DPO guidance on July 15, 2026."
  - question: "Can my employees paste customer data into ChatGPT or another AI tool?"
    answer: "Only if the use fits the purpose the data was collected for and what people were told, and only through a tool the organization has approved under a proper vendor agreement. Check retention, whether the provider trains on the data, and where it is processed. Keep specially sensitive data out unless there is a clear need and someone responsible for privacy has signed off. A written internal AI use policy is what the PPA's draft guidance expects."
  - question: "Does Israeli privacy enforcement matter if my company is not based in Israel?"
    answer: "It may. The current law has no express territorial rule, so courts decide case by case. It is most likely to matter if you have an Israeli entity, team or database, or if you receive personal data from the EEA into Israel, which is covered by the 2023 regulations. Holding personal data of people in Israel may also be enough, depending on the facts. A separate draft, the Amendment 15 memorandum published on November 30, 2026, would extend the law to foreign companies that actively target customers in Israel or systematically monitor people in Israel at significant scale. It is a draft and not law."
---

Since Amendment 13 took effect on August 14, 2025, Israel's Privacy Protection Authority can impose administrative fines directly, without a court, and when a company uses AI it checks the same basics as anywhere else: database documentation, a security procedure, control over vendors with access to data, and prompt reporting of serious security incidents.

Picture a normal Tuesday. Your team has been using an AI assistant for customer support for six months. Nobody wrote a policy, because it was just a pilot. Then a customer writes in and asks what you do with their data, and what the AI has to do with it. Or a letter arrives from a regulator asking for your database definitions document, your security procedure and your list of vendors.

Until August 2025 that letter would have been a mild nuisance in Israel. Today it can end in a fine, issued by the regulator itself, with no court involved. That is the practical meaning of Amendment 13 to Israel's Privacy Protection Law, and it is why I wanted to write this guide.

I wrote a separate guide on what Amendment 13 changed and what the proposed Amendment 15 would add (it is [in Hebrew here](https://www.hlawco.com/he/guides/amendment-13-ai)). This one is about something narrower and, I think, more useful: how enforcement actually works, what the Privacy Protection Authority (PPA) has really fined so far, what it has said about AI, and what I would fix first if I were running your legal function.

### Who this is for

If you build or run AI products, and Israeli people, teams, vendors or databases touch any part of it, this is for you. That includes a US or EU company with an R&D team in Tel Aviv, a startup that sells to Israeli customers, and a company that receives personal data from Europe into Israel. If you only ever deal with the GDPR, I wrote a separate piece on [what to close before your first EU customer](https://www.hlawco.com/guides/dpia-ai-first-eu-customer).


### What changed on August 14, 2025

Amendment 13 took effect on August 14, 2025. The headline for enforcement is simple: the PPA can now impose financial sanctions directly, without going to court. The old administrative fine system, which was mostly symbolic, was replaced. The PPA can sanction breaches of the Privacy Protection Law itself, of the Data Security Regulations of 2017, and of the 2023 regulations covering personal data transferred to Israel from the European Economic Area.

Two details I would not skip:

- **Two tracks.** The PPA can open routine supervision with no suspicion of a breach. Or it can open an administrative inquiry when it has a reasonable basis to think a violation happened. Most of the published decisions so far came out of inquiries triggered by a breach notification or an individual complaint.
- **Suppliers and customers.** If a vendor that holds your data gets a sanction, you are notified and told to make it stop. If you do not act, the sanction can be imposed on you as if you had committed the violation. If you use AI vendors, read that twice.

### How the numbers work

The amounts are set by formula in the law, not by the mood of the regulator. These are the ones I use most when I talk to founders, taken from the Ministry of Justice's professional guide to Amendment 13:

| What went wrong | Sanction |
|---|---|
| Not registering or notifying a database when you must | ₪150,000, doubled for databases with more than one million people |
| Collecting data from people without the notice the law requires | ₪50 per person approached, ₪100 if the data is specially sensitive, at least ₪30,000 |
| Processing personal data unlawfully, or beyond the controller's authorization | ₪4 per person in the database, ₪8 if it includes specially sensitive data, at least ₪200,000 |
| Not honoring access or correction rights | ₪15,000 |
| Breaching the Data Security Regulations | Fixed amounts that depend on the provision and on the database's security level, up to ₪320,000 for a high level database, doubled where the database holds data on more than one million people |

The Ministry of Justice's own example: processing data beyond the controller's authorization in a database of 200,000 people that includes specially sensitive data comes to ₪1,600,000.

Then come the brakes. The total sanction cannot exceed 5% of the violator's annual turnover, with lower caps for small and very small businesses. Reductions are available on request, up to 70% in total. In the most detailed calculation published so far (the Menora Mivtachim matter), a ₪640,000 starting point was cut by 60% (20% for no violations in the past five years, 30% for stopping the violation on its own initiative and reporting it, 10% for having appointed a DPO) down to ₪256,000.

These are the amounts as enacted. They are linked to the CPI every January 1. The 2026 update raised them by about 2.4%, so ₪150,000 is now ₪153,540.

### What the PPA has actually fined so far

This is the part most people skip, and it is the most useful. As of December 12, 2026, the PPA had imposed four financial sanctions since Amendment 13 took effect, totaling ₪588,000, plus one older administrative fine. Here they are:

| Date | Who | Amount | What it was about |
|---|---|---|---|
| July 21, 2026 | Meuhedet Health Fund | ₪256,000 | Reporting a serious security event about two months after it learned of it |
| August 5, 2026 | A karting company | ₪12,000 | An online sign-up form that collected ID numbers and a minor's details with no proper privacy notice |
| September 16, 2026 | Beit Shemesh Municipality | ₪64,000 | A vendor with ongoing access to a database was never listed as a holder, and the security procedure did not govern third-party access |
| October 22, 2026 | Menora Mivtachim | ₪256,000 | Reporting a serious security event more than two weeks late |


Look at the pattern. Nobody was fined for using a clever technology badly. They were fined for not reporting an incident fast, for a form with no privacy notice, and for a vendor missing from a document. One thing to note: in the Menora matter the PPA rejected the argument that the report could wait until the internal investigation was finished, and also rejected the argument that data shown in a separate system carried a lower security level. The duty to report starts when you learn of the event, and an initial report can go out while the picture is still partial.

I will say this plainly. As of December 12, 2026, no PPA enforcement decision about an AI system, scraping for training or automated decision making had been published. I would not read that as comfort. The regulator tends to start with the basics, and AI deployments are made of the same basics: a database, a notice, a vendor, a security procedure and an incident process.

### The PPA is also looking at whole sectors

On November 29, 2026, the PPA announced in advance the sectors where it plans sector-wide supervision: government ministries, addiction rehabilitation centers, screening institutes and placement centers, survey institutes, car apps and car importers, shopping malls, delivery companies, non-bank credit providers, youth villages and boarding schools, and sports associations, with water corporations as a repeat review. In 2025 it ran the same exercise on local authorities, e-commerce companies, widely used apps, genetic testing institutes and after-school programs.

This kind of review starts without a complaint and without an incident. Expect questionnaires and requests for documents, and a published findings report at the end. The PPA says it will consider enforcement in appropriate cases. If you are in one of those sectors and you use AI on customer data, this is your window to get your paper in order.

### What the PPA has said about AI

Here I need to be careful about what is binding and what is not.

- **The AI guidance is still a draft.** On April 28, 2025 the PPA published a draft guideline on applying the Privacy Protection Law to AI systems. As of the sources I checked, it had not been finalized. A draft does not bind anyone, but it tells you how the regulator reads the law and how it intends to apply it.
- **The law applies to models.** The draft says the law applies to an AI model that stores or processes personal data, in training and in use. Personal data that an AI system generates, including inferences and assessments, is also covered.
- **Consent has to be informed.** The draft says processing personal data in an AI system requires informed consent, and that people should be told when they are dealing with a bot, when this materially affects consent. For uses beyond what people would reasonably expect, it points to a more explicit consent such as a separate opt-in.
- **Outside tools need a policy.** The draft expects organizations whose staff use outside generative AI tools to set a dedicated internal policy. Vendor rules apply too: a risk check before engaging, a written agreement covering purposes, retention and deletion, and supervision in proportion to the risk.
- **Correction rights reach the algorithm.** The PPA says the right to correct wrong personal data may, in an AI system, extend to correcting the algorithm that produced it.
- **A DPIA is recommended, not required.** Israeli law has no general duty to do one before processing personal data. The PPA recommends it before using AI, especially high-risk AI. I covered this in my [DPIA guide](https://www.hlawco.com/guides/dpia-ai-first-eu-customer).

Three other PPA documents matter. In December 2025 it published a guide to privacy-enhancing technologies in AI systems (anonymization, synthetic data, differential privacy and more). On February 25, 2026 it issued its final opinion on consent, which raises the bar for what counts as informed consent and says consent for one purpose does not cover another. And in July 2026 it published recommendations on personal use of AI agents, which are aimed at individuals, but show what the PPA thinks is sound practice: access only to the data the task needs, view-only permissions where possible, a human approval before consequential actions and logs of what the agent did.

### DPOs and registration: the two rules people mix up

**Registration** was cut back hard. It now applies to databases of public bodies (other than employee-only databases), and to databases whose main purpose is collecting personal data in order to pass it on for a fee or as a business, with 10,000 people or more. Separately, if you hold specially sensitive data on more than 100,000 people and you are not required to register, you must notify the PPA within 30 days, with your database definitions document. Not having to register does not remove any other duty.

**A DPO** is mandatory for public bodies, for data brokers and direct marketing providers with more than 10,000 people, for organizations whose core activity involves systematic monitoring of people at significant scale, and for organizations whose core activity involves large volumes of specially sensitive data. Banks, insurers, hospitals and health funds are named explicitly. There is no fixed headcount for "significant scale". The PPA published final DPO guidance on July 15, 2026, and says a processor serving many controllers is assessed on the aggregate across all of them. The PPA's grace period on enforcing the DPO duty ended on October 31, 2025.

Many AI companies will land in the "systematic monitoring" or "specially sensitive data" bucket without noticing. Make that call on paper, with reasons, even if the answer is no.

### My 30 day checklist for teams using AI

If an inspector or a customer's lawyer asked tomorrow, this is the paper I would want you to be able to put on the table.

1. **Map the AI.** List every AI tool and feature that touches personal data, including the ones employees adopted on their own. Shadow use counts.
2. **Write the internal AI use policy.** Who may use which tools, for what, with which types of data, never on personal accounts, with training opt-outs and minimum retention. I have a [template in Hebrew](https://www.hlawco.com/he/guides/ai-usage-policy-template-2026) and a broader view on my [AI governance page](https://www.hlawco.com/ai-governance).
3. **Build a vendor file for each AI provider.** Written agreement, purposes, retention, no training on your data, deletion at the end, location of processing. List the vendor as a holder in your database definitions document. That is exactly what tripped up the municipality.
4. **Fix your notices.** Every form and sign-up flow that collects personal data needs a proper notice, and it should say that AI will process the data if it will. A new or very different use of old data needs a fresh look at consent.
5. **Keep sensitive data out of tools that do not need it.** Mask it or leave it out. If the work needs it, the decision belongs to whoever is responsible for privacy.
6. **Run an incident drill.** Decide who sends an initial report to the PPA, and how fast. The rule is "immediately", and an initial report with gaps beats a perfect report that is late.
7. **Decide on a DPO, in writing.** Even a "not required, here is why" memo helps. If you are required to appoint one and do, that can cut a sanction by 10%.
8. **Do a DPIA for the high-risk uses.** Profiling, decisions about people, large scale processing, sensitive data. It is only a recommendation in Israel, but it is the cleanest way to prove you thought about it.
9. **Decide how you will answer access and correction requests** when the data sits in prompts, logs, embeddings or a model.
10. **Check the cross-border flows.** Where does the data go, what is the legal basis, and if it came from the EEA, do the 2023 regulations apply to you.
11. **Keep the three documents that are missing in most files:** the database definitions document, the data security procedure and the risk survey. If you can produce these on request, you are already ahead of most.

### Where I would start

If you only have an afternoon: do steps 3 and 6. A vendor file and an incident process address two of the four things the PPA has actually fined. Then move to the notices.

If you want a second pair of eyes, send me a few lines on what you are building, which AI tools you use and where your users and data sit. I work as a [fractional general counsel](/fractional-gc) for tech companies and I hold the CIPP/E certification, so I usually map this to the GDPR and the EU AI Act in the same pass. Write to [yitzy@hlawco.com](mailto:yitzy@hlawco.com). For regular updates, subscribe to the [Beyond the Code Brief](https://byndthecode.substack.com/).

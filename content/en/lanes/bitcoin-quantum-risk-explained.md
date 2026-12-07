---
title: "Yitzy Hammer | Bitcoin and Quantum Computing: What's Real and What's Hype"
description: "Yitzy Hammer explains the real quantum risk to bitcoin, what AI changed in December 2026, and what companies should check now in contracts and vendors."
slug: "guides/bitcoin-quantum-risk-explained"
kind: "guide"
h1: "Bitcoin and Quantum Computing: What's Real, What's Hype, and Who Decides What Happens to the Coins"
serviceType: "Crypto and emerging technology legal guidance"
answer: "Nobody has publicly broken bitcoin's cryptography, with a quantum computer or with AI. The long-term risk is real: a large enough quantum computer running Shor's algorithm could work out private keys from public keys that are already visible on the blockchain, and Glassnode estimated in May 2026 that about 6 million BTC, roughly 30% of the supply, sit in such addresses. The fixes exist, but bitcoin has not migrated yet. Deciding what happens to coins that can never move, including whether to freeze them, is a property rights and governance question. Yitzy Hammer's guide separates the facts from the hype and lists what companies should check now."
publishedAt: 2026-12-08
updatedAt: 2026-12-08
image: "bitcoin-quantum-risk-explained"
imageAlt: "Editorial cartoon: a giant judge ape in a barrister wig lies on the floor staring in alarm at a TV showing a cracked bitcoin and the word QUANTUM, with the caption Nobody has broken bitcoin... yet, while a small investor sits on a stool with his face in his hands."
heUrl: "https://www.hlawco.com/he/guides/bitcoin-quantum-risk-explained"
related:
  - label: "Listen: Steve Epstein on post-quantum cybersecurity, breaking RSA and saving blockchains (Beyond the Code, E80)"
    href: "https://www.beyondthecode.fm/ep/e80-steve-epstein"
  - label: "FinTech, Web3 and Financial Regulation"
    href: "/fintech-regulation"
faqs:
  - question: "Has bitcoin been broken by a quantum computer or by AI?"
    answer: "No. As of December 2026, nobody has publicly shown a quantum computer or an AI system breaking the cryptography that protects bitcoin. The US government said on December 2, 2026 that recent AI discoveries affecting some cryptography do not present an immediate and widespread threat, and the bitcoin developers who responded said they were not aware of any concrete attacks."
  - question: "Why did bitcoin fall so sharply in December 2026?"
    answer: "Fear about the future, not a hack. In one week the NSA, CISA and the White House's cyber office said AI companies had disclosed discoveries affecting some cryptography in use, big tech companies urged a fast move to post-quantum standards, and a false rumor about OpenAI went viral. Bitcoin fell below $41,000 on December 5, 2026, about half its price a month earlier."
  - question: "Which bitcoin is most exposed to a future quantum computer?"
    answer: "Coins whose public key is already visible on the blockchain. Glassnode estimated in May 2026 that this covers about 6.04 million BTC, around 30% of the supply. About 1.92 million BTC are exposed by address design, including the earliest coins from 2009 and 2010 and Taproot outputs. About 4.12 million BTC are exposed because of address reuse, which owners can fix by moving coins to a fresh address."
  - question: "What is BIP-361, and would it freeze bitcoin?"
    answer: "BIP-361 is a draft bitcoin proposal by Jameson Lopp and five co-authors. After a post-quantum address type exists, it would first stop new payments to quantum-vulnerable addresses and later restrict spending from them, which in practice freezes coins that were not moved in time, with a possible recovery path for some holders. It has no activation timeline, and critics call it confiscation."
  - question: "What are bitcoin developers doing about quantum risk?"
    answer: "On December 3, 2026, nine well-known bitcoin developers, including Pieter Wuille, Matt Corallo and Jonas Nick, said post-quantum signatures are their top priority and that they intend to draft proposals by the end of January for a post-quantum signature scheme, its integration into Bitcoin Script and at least one new output type. Adoption still depends on bitcoin's users."
  - question: "What should a company do now about post-quantum risk?"
    answer: "Start with an inventory of where you use cryptography and which vendors you rely on for it. Ask key vendors and custodians for their post-quantum roadmap, check what your contracts actually promise about encryption standards, and identify data that must stay confidential for many years, since attackers can store encrypted data today and decrypt it later."
  - question: "What is post-quantum cryptography?"
    answer: "Encryption and digital signature methods designed to resist attacks by future quantum computers. NIST published the first three standards in August 2024: ML-KEM (FIPS 203) for key exchange and ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for signatures. Much of web traffic already uses post-quantum key exchange, but signatures and certificates are further behind."
  - question: "Did OpenAI prove that ordinary computers can do what quantum computers do?"
    answer: "No. On December 4, 2026, a viral post on X claimed OpenAI had proved P = BQP, meaning ordinary computers could efficiently solve anything a quantum computer can. OpenAI's chief research officer Mark Chen replied publicly that OpenAI had not proved it."
---

In September 2025 I sat down with Steve Epstein for [episode 80 of Beyond the Code](https://www.beyondthecode.fm/ep/e80-steve-epstein). Steve is a cybersecurity and AI engineer who came up at Bell Labs alongside Peter Shor, the mathematician whose algorithm is at the center of this whole story. We talked about Q-Day, harvest now, decrypt later, and why blockchains are especially exposed. It was a pretty niche conversation at the time.

Then came the first week of December 2026, and quantum became the one-word explanation for bitcoin's worst week in years. Social media filled up with people saying bitcoin is finished, people saying it's all FUD, and a lot of claims nobody could check.

So this guide does three things. It explains the real risk in plain English, it separates what is confirmed from what is noise, and it gets to the part I think matters most and gets talked about least: who decides what happens to coins that can't protect themselves, and what companies should be doing now. I'm a lawyer, not a financial adviser, so nothing here is advice on what to buy or sell.

## What's real and what's hype

**Real:**

- A large enough quantum computer could break the cryptography that protects bitcoin and most of the internet. This has been known since 1994.
- Estimates of how big that machine needs to be keep coming down.
- In December 2026 the US government said AI companies had disclosed discoveries affecting some cryptography currently in use.
- About 30% of all bitcoin sits in addresses that would be exposed if such a machine existed.
- Bitcoin has not yet moved to quantum-resistant signatures, and its upgrades are slow by design.

**Hype or unconfirmed:**

- "Bitcoin has been hacked." It hasn't. No coins were stolen.
- "AI just broke bitcoin's encryption." Nobody has said which cryptography the AI findings affect.
- "OpenAI proved ordinary computers can do what quantum computers do." OpenAI publicly denied it.
- Anyone who tells you the exact year Q-Day arrives.

## Quantum computing in plain English

Bitcoin, like your banking app, runs on public key cryptography. You have a private key that only you hold and a public key you can show the world. In bitcoin, the private key is what lets you sign a transaction and move your coins. The whole system rests on one assumption: going backwards from the public key to the private key is practically impossible for any ordinary computer.

Quantum computers are not just faster laptops. For most tasks they're no better. But for a few specific math problems they can take a shortcut. In 1994, Peter Shor showed that a big enough quantum computer could efficiently solve exactly the problems behind RSA and elliptic curve cryptography, which protect most of the internet and bitcoin. The day a machine like that exists is called Q-Day.

Nobody has built one. What has changed is the estimate of what it would take. In March 2026, Google Quantum AI researchers, together with Justin Drake of the Ethereum Foundation and Dan Boneh of Stanford, published a whitepaper estimating that a future quantum computer with fewer than half a million physical qubits could break the elliptic curve bitcoin uses in minutes, under their stated assumptions. Earlier estimates were much higher. Google did not claim such a machine exists. When Steve and I spoke, he framed Q-Day as a 2029 to 2035 window. Serious people disagree in both directions, and that uncertainty is part of the problem.

## Where AI comes in

This is the new part, and the part that spooked the market.

On December 2, 2026, the NSA, CISA and the White House's Office of the National Cyber Director issued a joint statement. It said American AI companies (the statement calls them "SI", for superintelligence) "have disclosed discoveries that impact the security of some cryptography currently in use," and that the government's current assessment is that these advances "do not present an immediate and widespread threat to that cryptography." In separate guidance, the NSA told operators of national security systems to "immediately accelerate" their move to quantum-resistant cryptography.

Shortly afterward, a group of the biggest tech companies, including Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle, said in a joint statement that they "strongly support" the government's guidance to move to NIST's post-quantum standards and "accelerate the migration as soon as possible."

On December 5, OpenAI and Anthropic said they were behind the disclosures. In a joint statement they wrote that their researchers had separately found weaknesses "in some of the cryptography that protects the internet," that the findings "do not affect NIST's post-quantum standards," and that they "aren't an immediate threat to the public." They did not say which cryptography is affected. So nobody outside those companies and the government knows whether it touches the curve bitcoin uses. Anyone telling you confidently either way is guessing.

Two other things got mixed into the noise that week:

- **Anthropic's lattice papers.** On November 30, Anthropic published four theoretical papers on lattice cryptography, the math behind some of the new quantum-resistant standards. Anthropic said in a statement that the results "do not have practical, real-world consequences for today's security systems." The outside cryptographers who reviewed them recommended continuing the move to post-quantum cryptography. OpenAI and Anthropic later said the weaknesses they disclosed to the government are unrelated to these papers.
- **The P = BQP rumor.** On December 4, a viral post on X claimed OpenAI had proved that ordinary computers can efficiently solve anything a quantum computer can. If true, nobody would need to wait for quantum hardware. OpenAI's chief research officer Mark Chen replied, "@OpenAI hasn't proved P=BQP."

## What happened in December 2026

Here's the short timeline, so it doesn't get rewritten later.

Bitcoin was already well below its October 2025 record when the December 2 statements landed. Over the next few days it lost about a third of its value from that week's high, its steepest seven-day drop since at least June 2022 according to Yahoo Finance. Early on December 5 it fell below $41,000, its lowest level since January 2024 and roughly half its price a month earlier, according to CNBC.

Nothing was hacked and no coins were stolen. What moved was confidence. Prices will have moved again by the time you read this, which is exactly why the rest of this guide is about the things that don't change week to week.

## Why bitcoin is in a harder spot than your bank

Your bank uses much of the same math, so this is fair to ask. Three things make bitcoin different.

**There's no undo button.** If someone forges the signature on your coins, they're gone. No fraud department, no chargeback.

**Bitcoin upgrades slowly on purpose.** There's no CEO who can order a fix. Protocol changes need broad agreement from developers, miners, exchanges and users, and past upgrades have taken years. A lot of the internet has already started moving. Cloudflare says 73% of browser connections to its network now use post-quantum encryption. One thing to note, though: as I read Cloudflare's post, those connections still use classical certificates to prove who's on the other end. Signatures are the slower part of the migration everywhere, and signatures are exactly what bitcoin needs to change.

**Some coins can't be moved by anyone.** A quantum attacker needs your public key. In most modern address types the public key stays hidden until you spend. But a lot of coins sit where the key is already visible. Glassnode estimated in May 2026 that this covers about 6.04 million BTC, or 30.2% of the supply:

- about 1.92 million BTC are exposed by the address format itself. That includes the earliest "pay to public key" outputs from 2009 and 2010, many of them attributed to Satoshi Nakamoto and other early miners, and also modern Taproot outputs;
- about 4.12 million BTC are exposed because of address reuse, and owners can fix that by moving coins to a fresh address. Roughly 1.6 million of those are tied to exchanges.

The old coins are the hard part. Many belong to people who lost their keys years ago, or to Satoshi, who hasn't moved them. They can't be upgraded by their owners. Google's whitepaper puts the coins in early pay to public key outputs at over 1.7 million BTC, and says dormant quantum-vulnerable bitcoin may reach 2.3 million BTC across all script types.

## Freezing someone else's coins is a property rights question

This is the part I find most interesting as a lawyer.

If those dormant coins can't be upgraded, bitcoin has two uncomfortable options. Leave them alone and accept that whoever builds the first capable quantum computer may help themselves to millions of coins. Or change the rules so that old signatures stop working after a deadline, which freezes coins whose owners never moved them.

That second option is on the table. BIP-361, a draft proposal led by Jameson Lopp, would first stop new payments to quantum-vulnerable addresses and later restrict spending from them, with a possible recovery path for some holders. Critics call it confiscation. Lopp himself wrote, "I don't like it myself. I wrote it because I like the alternative even less."

The code can be written either way. The real questions are legal and political:

- **Who owns a coin?** Bitcoin has always treated a valid signature as proof of ownership. Once a quantum computer can produce that signature, the blockchain alone can't tell the owner apart from the attacker. Google's own researchers make this point in their whitepaper.
- **Who gets to decide?** No court and no regulator controls the bitcoin protocol. A freeze would be decided by rough consensus among developers, miners, exchanges and users. If they split, you could get a fork, with two versions of bitcoin and a real fight over which one exchanges, custodians and courts recognize.
- **What do existing property laws say?** The Google whitepaper floats a "digital salvage" framework that treats recovering dormant coins like recovering sunken treasure, and points to doctrines like escheatment (unclaimed property), treasure trove, adverse possession and maritime salvage, which differ from country to country. The authors also admit that none of these fits in its present form. In other words, nobody has the answer yet.

Bitcoin has never had to answer a question like this. I think lawyers, regulators and custodians should be part of that conversation now, before the market forces a decision in a panic.

## What bitcoin developers are doing about it

More than the price suggests, slower than the market wants.

- **BIP-360** proposes a new output type, Pay to Merkle Root, that keeps Taproot-style scripting but removes the quantum-exposed key path. It has a BIP number and sits in the official repository with Draft status. Draft means proposed, not activated. Its own text says it protects against long exposure attacks only, and that full protection may need post-quantum signatures.
- **BIP-361**, the phased sunset of old signatures described above, is also a Draft with no activation timeline.
- **On December 3, 2026**, nine well-known developers, Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille and Tim Ruffing, wrote, "We are making the availability of post-quantum signatures in Bitcoin our top priority." They said they intend to draft proposals by the end of January, including a post-quantum signature scheme, its integration into Bitcoin Script and at least one new output type. They also said they are "not aware of any concrete attacks" and have "no non-public information," and that adoption "will depend on Bitcoin's users like any other proposal."

Post-quantum signatures are much larger than today's, so every wallet, exchange and custodian will have real migration work to do. Proposals are a start, not a finished upgrade.

## What companies should check now

This is the practical part, and it applies well beyond crypto. The same math protects your SaaS logins, your customer data and your software updates.

1. **Make a crypto inventory.** List where your products and systems use cryptography (TLS, signing keys, certificates, wallets, HSMs, VPNs, data at rest) and which vendor provides each piece. You can't plan a migration you can't see.
2. **Ask vendors and custodians for their post-quantum roadmap.** Cloud providers, payment processors, KYC vendors and especially crypto custodians. For custodians, ask about address reuse and key exposure, and what they will do if bitcoin forks over a freeze proposal.
3. **Read what your contracts actually promise.** Many security schedules just say "industry standard encryption." Decide whether you want a commitment to migrate to NIST's post-quantum standards by a date, a duty to notify you if an algorithm they rely on is weakened, and clarity on who pays for forced upgrades and hardware replacement.
4. **Find your long-lived confidential data.** The NSA says adversaries are "already collecting encrypted information to decrypt once the capabilities become available." That's harvest now, decrypt later. Health records, trade secrets, source code and long-term deal documents are the priority. If you are under the GDPR, Article 32 already ties your security duty to "the state of the art," and that standard keeps moving.
5. **Check your regulatory posture.** If you sell to US federal agencies, Executive Order 14412 (June 2026) sets agency deadlines of 2030 and 2031 and orders a proposed procurement rule for contractors. The NSA's guidance covers national security systems. Crypto businesses should also expect questions from regulators, auditors and institutional customers about quantum readiness and fork policy, and should be careful that public statements match what they have actually done.
6. **Put someone in charge.** Give one owner a budget and a date, and get it in front of the board. Post-quantum migration is a multi-year project, and the companies that start with a boring inventory now will have a much easier time later.

## What we know and what we don't

**What we know:**

- Nobody has publicly shown a quantum computer or AI system breaking bitcoin's cryptography.
- The US government says the AI-related discoveries do not present an immediate and widespread threat, and OpenAI and Anthropic say the weaknesses they found do not affect NIST's post-quantum standards.
- The P = BQP rumor was denied by OpenAI.
- About 30% of bitcoin's supply sits in addresses with exposed public keys.
- Bitcoin developers have made post-quantum signatures a top priority.

**What we don't know:**

- Which cryptography the AI discoveries affect.
- When a quantum computer capable of breaking bitcoin's cryptography will exist.
- Whether bitcoin can agree on an upgrade in time, and what happens to the coins that may never move.

## Where to go next

My [conversation with Steve Epstein](https://www.beyondthecode.fm/ep/e80-steve-epstein) holds up really well. You can also listen on [Apple Podcasts](https://podcasts.apple.com/us/podcast/e80-steve-epstein-on-post-quantum-cybersecurity-breaking/id1673598418?i=1000729042282) or [Spotify](https://creators.spotify.com/pod/profile/byndthecode/episodes/E80-Steve-Epstein-on-Post-Quantum-Cybersecurity--Breaking-RSA--and-Saving-Blockchains-e38rec8), or watch it on [YouTube](https://www.youtube.com/watch?v=c4CQhl7X7E8). For the regulatory side of crypto, see my [FinTech and Web3 regulation page](/fintech-regulation). For regular updates on AI, crypto and emerging tech, subscribe to the [Beyond the Code Brief](https://byndthecode.substack.com/).

If you're working out what post-quantum migration means for your contracts, vendors or regulatory position, email me at [yitzy@hlawco.com](mailto:yitzy@hlawco.com).

This guide is general information, not legal or financial advice. Last updated December 8, 2026.

## Sources

- [ONCD, NSA and CISA: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities (December 2, 2026), PDF](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf)
- [The Record: the joint statement, the NSA guidance and the tech companies' statement (December 2 and 3, 2026)](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance)
- [Federal Register: Executive Order 14412, Securing the Nation Against Advanced Cryptographic Attacks (June 25, 2026)](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks)
- [Breaking Defense: NSA urges immediate shift to post-quantum encryption for national security systems](https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/)
- [Joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle (published by Google, December 3, 2026)](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/)
- [OpenAI and Anthropic: joint statement on recent advances in cryptography (December 5, 2026)](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [Cryptography Incident Review Group: initial assessment of Anthropic's lattice findings (November 30, 2026)](https://cirg.org/statements/1/)
- [NPR: Anthropic says its AI found a faster quantum attack on advanced encryption (November 30, 2026)](https://www.npr.org/2026/11/30/nx-s1-6058206/anthropic-ai-lattice-advanced-encryption)
- [Anthropic lattice cryptography research (formal-math repository)](https://github.com/anthropics/formal-math/tree/main/lattices)
- [Yahoo Finance: the P = BQP rumor, OpenAI's denial and the weekly price drop (December 5, 2026)](https://finance.yahoo.com/technology/article/bitcoin-crashes-below-42000-as-quantum-stocks-big-week-runs-into-an-openai-rumor-014623435.html)
- [CNBC: bitcoin below $41,000 and cut in half in one month (December 5, 2026)](https://www.cnbc.com/2026/12/05/bitcoin-ai-encryption-quantum-risk.html)
- [Google Quantum AI and co-authors: Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities (March 30, 2026), PDF](https://quantumai.google/static/site-assets/downloads/cryptocurrency-whitepaper.pdf)
- [Glassnode: Measuring Bitcoin's Quantum-Exposed Supply (May 20, 2026)](https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/)
- [BIP-360: Pay to Merkle Root (P2MR), bitcoin/bips repository](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- [BIP-361: Post Quantum Migration and Legacy Signature Sunset, bitcoin/bips repository](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)
- [Decrypt: BIP-361 and the debate over freezing coins (April 15, 2026)](https://decrypt.co/364450/new-bitcoin-proposal-would-freeze-coins-to-counter-quantum-threat)
- [ForkLog: the bitcoin developers' statement of December 3, 2026, quoted in full](https://forklog.com/en/?p=107854)
- [The bitcoin developers' statement on X, posted by Matt Corallo (December 3, 2026)](https://x.com/TheBlueMatt/status/2128598941738709310)
- [Cloudflare: Project Quantum Leap (December 3, 2026)](https://blog.cloudflare.com/project-quantum-leap)
- [NIST: FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (August 2024)](https://csrc.nist.gov/pubs/fips/203/final)
- [NIST: first three finalized post-quantum encryption standards (August 13, 2024)](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [P. W. Shor, "Algorithms for quantum computation: discrete logarithms and factoring," Proceedings of the 35th Symposium on Foundations of Computer Science (FOCS), 1994, pp. 124 to 134](https://doi.org/10.1109/SFCS.1994.365700)
- [Peter Shor: Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, expanded version (1995, SIAM J. Comput. 1997), arXiv](https://arxiv.org/abs/quant-ph/9508027)
- [GDPR, Regulation (EU) 2016/679, official text (Article 32)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)
- [Beyond the Code, E80: Steve Epstein on Post-Quantum Cybersecurity, Breaking RSA, and Saving Blockchains (September 29, 2025)](https://www.beyondthecode.fm/ep/e80-steve-epstein)

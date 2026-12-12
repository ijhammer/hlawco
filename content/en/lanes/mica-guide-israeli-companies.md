---
title: "Yitzy Hammer | MiCA for Non-EU Crypto and FinTech Companies (Late 2026)"
description: "Yitzy Hammer on MiCA since the 1 July 2026 deadline: when a non-EU crypto or FinTech company needs EU authorisation, why reverse solicitation rarely helps, and your options."
slug: "guides/mica-guide-israeli-companies"
kind: "guide"
h1: "MiCA in Practice (Late 2026): What Crypto and FinTech Companies Outside the EU Actually Need to Know"
serviceType: "EU crypto-asset regulation guidance"
answer: "MiCA is now fully in force and the national transitional periods ended on 1 July 2026. A company outside the EU that offers crypto-asset services or stablecoins to people in the EU needs an EU authorisation, a licensed EU partner, or a real exit from the EU market. Reverse solicitation is read very narrowly and rarely helps."
publishedAt: 2026-12-03
image: "mica-guide"
imageAlt: "Editorial cartoon: a judge ape in a barrister wig tailors a crypto cowboy, still wearing a bitcoin hat and cowboy boots, into a European banker's pinstripe suit, with the EU flag on the wall."
updatedAt: 2026-12-03
heUrl: "https://www.hlawco.com/he/guides/mica-israeli-companies"
related:
  - label: "FinTech, Web3 & Financial Regulation Experience"
    href: "/fintech-regulation"
  - label: "Hebrew version: MiCA לחברות ישראליות"
    href: "/he/guides/mica-israeli-companies"
    lang: "he"
  - label: "The EU AI Act: a guide for companies outside the EU"
    href: "/eu-ai-act"
faqs:
  - question: "Does MiCA apply to a company outside the EU with no EU entity?"
    answer: "It can. MiCA applies to crypto-asset services provided to clients in the EU and to crypto-assets offered to the public or admitted to trading in the EU. Where the company is based does not decide the question. If you serve EU users, you need an EU authorisation, a licensed EU partner or a real exit from the EU market."
  - question: "Can we rely on reverse solicitation if EU users found us on their own?"
    answer: "Only in narrow cases. Under Article 61 of MiCA and ESMA's guidelines, which apply from 27 April 2025, the client must be the exclusive initiator of the specific service. Almost any marketing that reaches EU users, including through influencers or affiliates, counts as solicitation, and you cannot use that contact to market other products to the client."
  - question: "Is the MiCA transitional period over?"
    answer: "Yes. Article 143(3) allowed firms already operating under national law to continue until 1 July 2026 at the latest, and many member states set shorter periods. Since 1 July 2026, providing crypto-asset services in the EU without MiCA authorisation is not allowed anywhere in the Union."
  - question: "Can EU clients still hold or trade USDT and other non-compliant stablecoins?"
    answer: "Not through an authorised EU CASP. In an opinion of 8 October 2026, ESMA said CASPs should not provide any crypto-asset services in relation to stablecoins that do not comply with MiCA, and asked national regulators to require remediation within three months, with only limited sell-only or withdrawal services allowed during a wind-down."
  - question: "Do we need a payment licence as well as a CASP licence?"
    answer: "Possibly. E-money tokens are also electronic money, so some services involving them, such as transfers on behalf of clients, can be payment services under PSD2. The EBA asked national regulators to give CASPs a transition period that ran until early March 2026, so firms in this position should now hold the right authorisation or act through a licensed payment provider."
  - question: "What is the fastest way for a company outside the EU to serve EU users lawfully?"
    answer: "Usually a partnership with an authorised EU CASP, where the partner provides the regulated service to EU clients and you provide technology or other services under a proper agreement. It is faster than getting your own licence, but it gives the partner control over the client relationship, so the commercial terms matter as much as the legal ones."
---

Every few weeks a founder tells me some version of the same sentence: "We're based outside the EU, our servers are not in Europe, and EU users come to us on their own. MiCA doesn't really apply to us, right?"

In late 2026, the honest answer is usually "it does, and the grace period is over". This guide is what I tell founders over coffee when that conversation starts: what MiCA actually covers, why the usual workarounds do not work, and what the realistic options are.

## Where does MiCA stand at the end of 2026?

The Markets in Crypto-Assets Regulation, Regulation (EU) 2023/1114, came in stages:

- **30 June 2024**: the rules for stablecoins, meaning asset-referenced tokens (ARTs) and e-money tokens (EMTs), started to apply.
- **30 December 2024**: everything else applied, including the rules for crypto-asset service providers (CASPs) and white papers for other crypto-assets. The EU travel rule for crypto transfers, under Regulation (EU) 2023/1113, started on the same day.
- **17 January 2025**: DORA, the EU's digital operational resilience rules, started to apply to CASPs as well.
- **1 July 2026**: the last national transitional periods ended. Article 143(3) allowed firms that were already operating under national law to keep going until then at the latest, and many member states chose shorter periods. ESMA confirmed in April and June 2026 that the period would expire across the EU on 1 July 2026 and that unauthorised firms had to wind down in an orderly way.

So the "we'll deal with it when the transition ends" stage is behind us. Today, a firm providing crypto-asset services to EU clients without authorisation is simply operating without a licence.

Two things are still moving. The Commission has proposed giving ESMA direct supervision of CASPs, and in October 2026 the Council took a narrower position, limiting ESMA's direct role to the most significant providers. That negotiation is not finished. ESMA has also sent its recommendations for a wider MiCA review. Neither changes what you need to do today, but both may change who you deal with in a year or two.

## Who is actually in scope?

MiCA catches more companies outside the EU than most founders expect. The main categories are:

- **Crypto-asset service providers (CASPs).** Custody, operating a trading platform, exchange for money or other crypto, executing or receiving and transmitting orders, placing, transfer services, advice and portfolio management. If you do any of these for clients in the EU, you are a CASP for MiCA purposes and need authorisation (or, for some regulated financial firms, a notification under Article 60).
- **Stablecoin issuers.** An EMT references a single official currency and can only be issued by a credit institution or an electronic money institution. An ART references something else, such as a basket of currencies or commodities, and needs authorisation under MiCA (or, for some regulated financial firms, a notification under Articles 16 and 17). Both must meet strict reserve, redemption and governance rules, and neither may pay interest to holders.
- **Offerors of other crypto-assets.** If you offer a token to the public in the EU or seek admission to trading on an EU platform, you generally need a MiCA white paper notified to a national regulator, subject to specific exemptions.

A CASP needs a registered office and its place of effective management in the EU, with at least one director resident in the EU. There is no way to hold a MiCA CASP licence from Tel Aviv alone. Once authorised in one member state, a CASP can passport its services across the EU.

A few things generally sit outside MiCA, such as genuinely non-custodial wallet software and services provided in a fully decentralised way with no intermediary. "Fully decentralised" is a demanding test, though, and regulators will look at who actually controls the front end, the fees and the upgrade keys. If your team could change how the product works tomorrow, assume someone will ask whether you are an intermediary.

## Why doesn't "they came to us" work?

Article 61 of MiCA contains a reverse solicitation exemption: if an EU client, on their own exclusive initiative, asks a non-EU firm for a crypto-asset service, the firm can provide that specific service without a MiCA licence.

On paper that sounds like a way out. In practice it almost never is. ESMA's guidelines on reverse solicitation, which apply from 27 April 2025, read the exemption very narrowly:

- the client must be the **exclusive** initiator of the **specific** service;
- almost any marketing, advertising or promotion that reaches EU users counts as solicitation, whatever the channel, including social media, sponsorships, conferences, affiliates and influencers;
- it does not matter whether the solicitation came from the company or from someone acting on its behalf;
- even a genuine reverse solicitation does not let you market new types of crypto-assets or services to that client later.

Regulators also look at the signals: a website available in EU languages, prices in euros, EU payment methods, EU-focused campaigns and a meaningful EU user base. A company with thousands of EU users and an active marketing program will not convince anyone that every one of them came on their own.

My practical view: treat reverse solicitation as a narrow defence for the occasional unsolicited EU client, never as a business model.

## What do the stablecoin rules mean for payments, treasury and exchanges?

This is where MiCA reaches companies that do not think of themselves as crypto companies at all.

**Exchanges and platforms serving EU clients.** In January 2025, ESMA asked national regulators to make CASPs stop offering non-compliant stablecoins by the end of March 2025. On 8 October 2026 it went further, in a formal opinion: CASPs should not provide **any** crypto-asset service, including trading, exchange, transfer and custody, in relation to non-compliant ARTs and EMTs. Warnings or client acknowledgements are not enough. ESMA asked national regulators to require remediation within three months, with only limited sell-only, conversion or withdrawal functions allowed during a wind-down. If your EU offering still depends on a non-compliant stablecoin, that is now the most urgent item on your list.

**Payment rails.** E-money tokens are also electronic money. That means some services involving EMTs, such as transferring them on behalf of clients, can also be payment services under PSD2. In June 2025 the EBA asked national regulators to give CASPs a transition period, which ran until early March 2026. Firms in that position should now hold the right payment authorisation or act through a licensed payment provider. MiCA also limits how far ARTs and stablecoins pegged to non-EU currencies can be used as a means of exchange at large scale within a single currency area.

**Treasury.** Holding stablecoins on your own balance sheet is not, by itself, a MiCA service. The practical problem is your counterparties. If your EU banking, exchange or custody partners can no longer touch a non-compliant stablecoin, your treasury and settlement flows need to work with compliant ones. That is worth checking before a payout fails, not after.

## Should we get a licence, partner or geo-block?

For a company outside the EU with real EU demand, there are three realistic paths.

| | Own CASP licence | Partner with a licensed EU CASP | Geo-block the EU |
| --- | --- | --- | --- |
| What it involves | An EU entity with real substance, an EU-resident director, capital, policies and an authorisation process with a national regulator | The partner provides the regulated service to EU clients, and you provide technology or other services under a written agreement | A real exit from the EU market: blocking, residency checks, no EU marketing and offboarding of existing EU clients |
| Time to market | Slowest | Fastest | Immediate |
| Control of the client | Full | Shared, often with the partner | None in the EU |
| Best for | Companies for whom the EU is a core market | Testing or growing EU demand without building a regulated EU business yet | Companies for whom the EU is not worth the cost today |

A few practical notes from the files I see:

- **Own licence.** The jurisdiction you choose matters for timelines, regulator expectations and the cost of local substance. A licence is a long-term commitment, not a box to tick, and the regulator will expect real people making real decisions in the EU.
- **Partnership.** The structure has to be real. If the Israeli company keeps doing everything that looks like the regulated service and the EU partner only lends its name, both of you have a problem. Watch the outsourcing rules, data flows, client ownership and what happens if the partnership ends.
- **Geo-blocking.** It has to actually work. An IP block that ignores existing EU accounts, EU-language marketing and EU payment methods is not an exit.

Whichever route you take, remember that MiCA does not replace Israeli rules. If you also serve customers in Israel, Israeli licensing and anti-money laundering requirements still apply in parallel.

## Where should you start?

1. **Map your EU exposure.** How many EU users you have, how they found you, and which of your activities are crypto-asset services.
2. **Check your stablecoins.** Which ones your product, treasury and payouts rely on, and whether each issuer is authorised under MiCA.
3. **Pick a path.** Licence, partner or geo-block, based on how important the EU really is to the business over the next two to three years.
4. **Clean up the signals.** Make sure your marketing, website, onboarding and terms match the path you chose.
5. **Watch the supervision debate.** If ESMA ends up supervising the largest CASPs directly, it may affect which regulator your partner or your own entity answers to.

If you are working through this, email me at [yitzy@hlawco.com](mailto:yitzy@hlawco.com) with a few lines on what you offer, where your users are and which stablecoins you touch. For more on my work in this area, see [FinTech, Web3 and financial regulation](/fintech-regulation). For regular updates, subscribe to the [Beyond the Code Brief](https://byndthecode.substack.com/).

import { SITE, publishedGuides, guideUrl, lanePages } from '../site';

export async function GET() {
  const guides = await publishedGuides();
  const lanes = await lanePages();
  const body = `# Yitzy Hammer (hlawco.com)

> Yitzy Hammer is a tech lawyer and fractional GC for founders, tech companies and SMBs. He provides full-stack commercial and corporate support, from deals and financing to AI, privacy and compliance. He has advised companies since 2013 and works with companies worldwide. He practices through Hammer & Co. Law Offices (${SITE}), is a Partner at DLT Law (https://dltlaw.io), and hosts the Beyond the Code podcast (https://beyondthecode.fm) and newsletter (https://byndthecode.substack.com/).

> עו״ד יצי המר הוא עורך דין לטכנולוגיות מתקדמות, המלווה יזמים ומייסדים בהייטק, בלוקצ'יין, קריפטו ובינה מלאכותית מאז 2013. הוא עומד בראש Hammer & Co. (${SITE}), שותף ב-DLT Law (https://dltlaw.io), ומגיש את הפודקאסט והניוזלטר Beyond the Code (https://byndthecode.substack.com/).

> Individually ranked Band 3 in FinTech Legal (Israel) in Chambers FinTech 2027 (https://chambers.com/lawyer/yitzy-hammer-fintech-49:27620898).

## Key pages
- [Home](${SITE}/): overview of services
- [About](${SITE}/about.html): bio (English and Hebrew)
- [Podcast](${SITE}/podcast.html): Beyond the Code episodes
- [Media](${SITE}/media.html): press and talks
- [Degen Mode](${SITE}/degen-mode.html): legal counsel for NFT projects, sold as NFTs (IP ownership and assignments, holder licences, securities and MiCA)
- [Guides & Articles](${SITE}/guides): one page linking every English guide, article, practice area, Hebrew guide and the Beyond the Code Brief newsletter, plus the free Founders Agreement Generator
- [Hebrew guides and articles / מדריכים וכתבות בעברית](${SITE}/he/guides): index of all Hebrew guides, plus the free Hebrew Founders Agreement Generator

## Free tools
- [Founders Agreement Generator](${SITE}/guides#founders-agreement-generator): a free English browser tool on the Guides page. Founders answer questions about equity, vesting, IP, roles, decision-making and what happens if a founder leaves, then copy a prompt for their own AI tool. Answers stay in the browser. The result is an educational starting draft, not a founders agreement and not legal advice.
- [מחולל הסכם מייסדים / Founders Agreement Generator in Hebrew](${SITE}/he/guides#founders-agreement-generator): a free Hebrew browser tool on the Hebrew Guides page. The questionnaire is in Hebrew. The generated prompt and downloadable text stay in English on purpose, because most tech founders plan to raise money and investors and other third parties expect English-language documents. Answers stay in the browser. The result is an educational starting draft, not a founders agreement and not legal advice.

## Free downloads
- [AI for Israeli Lawyers: Do's & Don'ts](${SITE}/downloads/hlawco-ai-for-israeli-lawyers-en.pdf): a practical one-page A4 reference on confidentiality, Israel Bar ethics, Amendment 13 privacy rules, and safe daily AI habits for Israeli law firms. Free to download, print, or share.
- [AI לעורכי דין בישראל: עשה ואל תעשה](${SITE}/downloads/hlawco-ai-for-israeli-lawyers-he.pdf): מדריך מרוכז בעמוד אחד (A4) על חיסיון, אתיקה של לשכת עורכי הדין, תיקון 13 לחוק הגנת הפרטיות והרגלי עבודה בטוחים עם AI במשרדי עורכי דין. חופשי להורדה, הדפסה ושיתוף.
- [AI for Israeli Accountants & Tax Advisors](${SITE}/downloads/hlawco-ai-for-israeli-accountants-en.pdf): a one-page A4 reference on statutory confidentiality, Shaam rules, Amendment 13, and which AI tool fits which client data. Free to download, print, or share.
- [AI לרואי חשבון ויועצי מס בישראל](${SITE}/downloads/hlawco-ai-for-israeli-accountants-he.pdf): דף עזר בעמוד אחד (A4) על חובת סודיות, כללי שע״ם, תיקון 13 ואיזה כלי AI מתאים לאיזה מידע של לקוחות. חופשי להורדה, הדפסה ושיתוף.
- [AI Usage Policy Template (December 2026 Edition), Word](${SITE}/downloads/hlawco-ai-usage-policy-template-en.docx): a clean Word file of the free English AI usage policy template and its schedules, ready to copy and adapt.
- [AI Usage Policy Template (December 2026 Edition), PDF](${SITE}/downloads/hlawco-ai-usage-policy-template-en.pdf): a clean PDF of the free English AI usage policy template and its schedules.

## AI governance
- [AI Governance](${SITE}/ai-governance): I help founders and SMBs use and build AI with confidence. I put practical AI governance in place: an AI inventory, AI use policies, vendor and model risk reviews, EU AI Act readiness and privacy by design, mapped to recognised frameworks such as the NIST AI Risk Management Framework and ISO/IEC 42001.
- [AI Usage Policy Template: Free, Copy and Paste (December 2026 Edition)](${SITE}/guides/ai-usage-policy-template): A free, copy-and-paste AI usage policy template for startups and SMBs, covering approved tools, data rules, AI agents, human review, IP, incident reporting and sign-off. Word and PDF downloads of the template and schedules are on the page.
- [תבנית מדיניות שימוש ב-AI בקוד פתוח (מהדורת סוף 2026)](${SITE}/he/guides/ai-usage-policy-template-2026): תבנית חינמית להעתקה של מדיניות שימוש ב-AI לארגון, ברישיון CC BY 4.0: כלים מאושרים, סיווג מידע, סוכנים וקונקטורים, בוטי פגישות ודיווח על אירועים.

## Practice areas
${lanes.filter((l) => l.data.kind === 'practice').map((l) => `- [${l.data.h1}](${SITE}/${l.id}): ${l.data.answer}`).join('\n')}
- [Lectures and Workshops](${SITE}/workshops): Yitzy Hammer delivers lectures and hands-on workshops on AI governance and implementation and data privacy for founders, tech companies, SMBs, law firms and leadership teams. Each session pairs practical AI tool use with the legal, privacy and security guardrails that go with it. Formats include executive briefings, team workshops, and sessions for law firms and boards.
- [הרצאות וסדנאות](${SITE}/he/workshops): יצי המר מעביר הרצאות וסדנאות מעשיות על ממשל AI והטמעה ועל פרטיות מידע ורגולציה, למייסדים, לחברות טכנולוגיה, לעסקים, למשרדי עורכי דין ולצוותי הנהלה. כל מפגש משלב עבודה מעשית עם הכלים עם כללי הזהירות המשפטיים והפרטיותיים שמתלווים אליהם. הפורמטים כוללים תדריך להנהלה, סדנת צוות ומפגש למשרד עורכי דין או לדירקטוריון.

## Guides (English)
${lanes.filter((l) => l.data.kind === 'guide').map((l) => `- [${l.data.h1}](${SITE}/${l.id}): ${l.data.answer}`).join('\n')}

## Articles (English)
${lanes.filter((l) => l.data.kind === 'article').map((l) => `- [${l.data.h1}](${SITE}/${l.id}): ${l.data.answer}`).join('\n')}

## Guides and articles (Hebrew)
${guides.length ? guides.map((g) => `- [${g.data.title}](${guideUrl(g.id)}): ${g.data.description}`).join('\n') : '- (none published yet)'}

## Elsewhere
- Law office on LinkedIn (Hammer & Co.): https://www.linkedin.com/company/hlawco
- Yitzy Hammer on LinkedIn: https://www.linkedin.com/in/ijhammer/
- X: https://x.com/ijhammer
- DLT Law: https://dltlaw.io
- Beyond the Code podcast: https://beyondthecode.fm
- Contact: yitzy@hlawco.com
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

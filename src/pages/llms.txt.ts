import { SITE, publishedGuides, guideUrl, lanePages } from '../site';

export async function GET() {
  const guides = await publishedGuides();
  const lanes = await lanePages();
  const body = `# Yitzy Hammer (hlawco.com)

> Yitzy Hammer is an emerging tech lawyer and fractional GC, advising founders and SMBs since 2013 on AI governance, AI usage policies, the EU AI Act, privacy, and FinTech and crypto. He works with companies anywhere, including Israeli companies selling into the US and EU and companies abroad that touch Israel. He practices through Hammer & Co. Law Offices (${SITE}), is a Partner at DLT Law (https://dltlaw.io), and hosts the Beyond the Code podcast (https://beyondthecode.fm) and newsletter (https://byndthecode.substack.com/).

> עו"ד יצי המר הוא עורך דין לטכנולוגיות מתקדמות, המלווה יזמים ומייסדים בהייטק, בלוקצ'יין, קריפטו ובינה מלאכותית מאז 2013. הוא עומד בראש Hammer & Co. (${SITE}), שותף ב-DLT Law (https://dltlaw.io), ומגיש את הפודקאסט והניוזלטר Beyond the Code (https://byndthecode.substack.com/).

> Individually ranked Band 3 in FinTech Legal (Israel) in Chambers FinTech 2027 (https://chambers.com/lawyer/yitzy-hammer-fintech-49:27620898).

## Key pages
- [Home](${SITE}/): overview of services
- [About](${SITE}/about.html): bio (English and Hebrew)
- [Podcast](${SITE}/podcast.html): Beyond the Code episodes
- [Media](${SITE}/media.html): press and talks
- [Degen Mode](${SITE}/degen-mode.html): legal counsel for NFT projects, sold as NFTs (IP ownership and assignments, holder licences, securities and MiCA)
- [Guides & Articles](${SITE}/guides): one page linking every English guide, article, practice area, Hebrew guide and the Beyond the Code Brief newsletter
- [Hebrew guides and articles / מדריכים וכתבות בעברית](${SITE}/he/guides): index of all Hebrew guides

## Practice areas
${lanes.filter((l) => l.data.kind === 'practice').map((l) => `- [${l.data.h1}](${SITE}/${l.id}): ${l.data.answer}`).join('\n')}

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

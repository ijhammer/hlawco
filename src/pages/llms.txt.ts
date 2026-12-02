import { SITE, publishedGuides, guideUrl } from '../site';

export async function GET() {
  const guides = await publishedGuides();
  const body = `# Yitzy Hammer — Hammer & Co. (hlawco.com)

> Yitzy Hammer is an Israeli emerging-technology lawyer advising founders and entrepreneurs in hi-tech, blockchain, crypto and AI since 2013. He runs Hammer & Co. (${SITE}), is a Founding Partner at DLT Law (https://dltlaw.io), a crypto-native law firm in Tel Aviv, and hosts the Beyond the Code podcast and newsletter (https://byndthecode.substack.com/).

> עו"ד יצי המר הוא עורך דין לטכנולוגיות מתקדמות, המלווה יזמים ומייסדים בהייטק, בלוקצ'יין, קריפטו ובינה מלאכותית מאז 2013. הוא עומד בראש Hammer & Co. (${SITE}), שותף מייסד במשרד DLT Law (https://dltlaw.io), ומגיש את הפודקאסט והניוזלטר Beyond the Code (https://byndthecode.substack.com/).

## Key pages
- [Home](${SITE}/): overview of services
- [About](${SITE}/about.html): bio (English and Hebrew)
- [Podcast](${SITE}/podcast.html): Beyond the Code episodes
- [Media](${SITE}/media.html): press and talks
- [Hebrew guides / מדריכים בעברית](${SITE}/he/guides): index of all guides

## Guides (Hebrew)
${guides.length ? guides.map((g) => `- [${g.data.title}](${guideUrl(g.id)}): ${g.data.description}`).join('\n') : '- (none published yet)'}

## Elsewhere
- LinkedIn: https://www.linkedin.com/in/ijhammer/
- X: https://twitter.com/ijhammer
- Chambers and Partners: https://chambers.com/lawyer/yitzy-hammer-fintech-49:27620898
- Contact: yitzy@hlawco.com
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

import Link from 'next/link';

const steps=[
 ['01 / RESEARCH','Map shopping intent','Group grocery, product, and Canadian location searches to identify the pages shoppers need.'],
 ['02 / STRUCTURE','Improve category paths','Connect important categories and products with clear navigation and contextual internal links.'],
 ['03 / ON-PAGE','Make pages relevant','Align titles, headings, and useful product or category copy with each page’s target queries.'],
 ['04 / TECHNICAL','Focus crawling','Review filtered URLs, duplicates, canonicals, and indexation so the intended catalogue pages can be found.'],
 ['05 / CONTENT','Support buying decisions','Answer common grocery questions and connect those answers to relevant store pages.'],
 ['06 / MEASUREMENT','Iterate from the data','Compare equal six-month periods and find pages gaining visibility where click-through can improve.'],
];
const shots=[
 ['Latest six months','gsc-current.png','Search Console: 9.58K clicks, 990K impressions, 0.97% CTR and average position 8'],
 ['Previous six months','gsc-previous.png','Search Console: 5.96K clicks, 385K impressions, 1.5% CTR and average position 10.2'],
 ['AI Overview appearance','ai-overviews.png','Search Console AI Overview appearance: 1.26K clicks, 267K impressions and 0.47% CTR'],
];
export default function GroceryCase(){return <main className="case-study">
 <nav><Link href="/">↖ Back to work</Link><span>REAL SEO WORK / CANADA / 2026</span></nav>
 <div className="case-hero"><p className="case-kicker">ONLINE GROCERY · ECOMMERCE SEO</p><h1>More visibility for a Canadian grocery store.</h1><p>Six months of search performance compared with the six months before. The client name is withheld; the results come from Google Search Console screenshots.</p></div>
 <section className="case-metrics" aria-label="Search performance comparison"><div><strong>9.58K</strong><span>CLICKS <b>+61%</b></span><small>Previously 5.96K</small></div><div><strong>990K</strong><span>IMPRESSIONS <b>+157%</b></span><small>Previously 385K</small></div><div><strong>8</strong><span>AVG. POSITION</span><small>Previously 10.2</small></div><div><strong>0.97%</strong><span>CTR</span><small>Previously 1.5%</small></div></section>
 <div className="case-body"><section><p className="case-kicker">THE OPPORTUNITY</p><h2>Make a large grocery catalogue easier to discover.</h2><p>Online grocery search spans broad categories, specific products, and local shopping needs. The SEO strategy addressed several paths by which shoppers could find the store.</p></section>
 <section><p className="case-kicker">THE APPROACH</p><h2>Multiple ways to build organic reach.</h2><div className="case-steps">{steps.map(([number,title,detail])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p></article>)}</div></section>
 <section><p className="case-kicker">THE RESULT</p><h2>Visibility grew faster than clicks.</h2><p>Clicks rose about 61% and impressions about 157%. Average position improved from 10.2 to 8. CTR moved from 1.5% to 0.97%, pointing to a clear opportunity to improve snippets and the relevance of newly visible queries. These are search metrics, not sales or revenue figures.</p><div className="case-ai"><strong>AI OVERVIEW APPEARANCE</strong><p>The latest six months show <b>1.26K clicks</b>, <b>267K impressions</b>, and <b>0.47% CTR</b>. This is a separate Search Console view and is not added to the overall totals.</p></div></section>
 <section><p className="case-kicker">SOURCE DATA</p><h2>The Search Console snapshots.</h2><p>Headline totals are rounded in the screenshots, so percentage changes are approximate.</p><div className="case-evidence">{shots.map(([label,file,alt])=><figure key={file}><figcaption>{label}</figcaption><a href={`/images/${file}`} target="_blank" rel="noopener noreferrer"><img src={`/images/${file}`} alt={alt}/></a></figure>)}</div></section></div><div className="case-end"><Link href="/">↖ Explore more work</Link></div>
 </main>}

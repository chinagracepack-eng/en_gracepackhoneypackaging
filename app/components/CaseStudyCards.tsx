import Link from 'next/link';
import cases from '../../content/honey-case-studies.json';
import {Photo} from './Common';
const homeSummaries:Record<string,string>={
 'honey-bottle-cap-and-delivered-cost-review':'Our factory team matched a PET honey bottle to the customer’s existing cap and defined the fit checks and supply plan.',
 'bear-bottle-size-selection':'We configured a coordinated two-size range using our 250 mL and 320 mL PET honey bear bottles.',
 'mini-glass-honey-jar-packing-review':'We supplied a 25 mL glass honey jar with a matching metal lid and protective export packaging.'
};
export function CaseStudyCards({home=false}:{home?:boolean}={}){return <div className="case-grid">{cases.map(c=><article className="case-card" key={c.slug}><Link href={`/case-studies/${c.slug}/`}><Photo name={c.image} alt={c.imageCaption}/></Link><div><p className="meta">{home?c.kind:c.displayKind}</p><h3><Link href={`/case-studies/${c.slug}/`}>{c.title}</Link></h3><p>{home?(homeSummaries[c.slug]||c.summary):c.summary}</p><p className="case-status">{home?c.status:c.displayStatus}</p><Link className="text-link" href={`/case-studies/${c.slug}/`}>View project details ↗</Link></div></article>)}</div>}
export function CaseStudySection({home=false}:{home?:boolean}={}){return <section className="section soft"><div className="wrap"><div className="section-heading"><div><p className="section-label">{home?'SELECTED HONEY PACKAGING PROJECTS':'CUSTOMER PACKAGING PROJECTS'}</p><h2>{home?'Honey Packaging Projects Completed by Gracepack':'Honey Packaging Case Studies'}</h2></div><div>{home&&<p>These projects show how our team supports customers with bottle and closure matching, capacity selection, labeling requirements and protective export packaging.</p>}<Link className="text-link" href="/case-studies/">View all case studies ↗</Link></div></div><CaseStudyCards home={home}/></div></section>}

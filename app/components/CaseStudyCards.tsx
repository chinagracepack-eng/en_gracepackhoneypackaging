import Link from 'next/link';
import cases from '../../content/honey-case-studies.json';
import {Photo} from './Common';
const homeSummaries:Record<string,string>={
 'honey-bottle-cap-and-delivered-cost-review':'Our factory team matched a PET honey bottle to the customer’s existing cap and defined the fit checks and supply plan.',
 'bear-bottle-size-selection':'We configured a coordinated two-size range using our 250 mL and 320 mL PET honey bear bottles.',
 'mini-glass-honey-jar-packing-review':'We supplied a 25 mL glass honey jar with a matching metal lid and protective export packaging.'
};
const projectCards:Record<string,{title:string;summary:string;result:string}>={
 'honey-bottle-cap-and-delivered-cost-review':{
  title:'Finding a PET Bottle for a Customer’s Existing Cap',
  summary:'Our customer already bought caps locally. We used their target honey weight to select a bottle and outlined how to check the fit of their cap.',
  result:'We quoted the bottle with and without a matching cap.'
 },
 'bear-bottle-size-selection':{
  title:'One Honey Bear Design in Two Sizes',
  summary:'Our customer wanted both sizes to look like part of the same range. We chose our 250 mL and 320 mL PET bear bottles, which share the same neck finish.',
  result:'We specified a different label size for each bottle.'
 },
 'mini-glass-honey-jar-packing-review':{
  title:'Packing 25 mL Glass Honey Jars for Export',
  summary:'For individual servings of honey, we paired a small round glass jar with a metal lid. We used the height of the jar with the lid on to plan the carton layout.',
  result:'We planned for 280 jars per carton with protective dividers.'
 }
};
export function CaseStudyCards({home=false}:{home?:boolean}={}){
 return <div className="case-grid">{cases.map(c=>{
  const project=home?undefined:projectCards[c.slug];
  const href=`/case-studies/${c.slug}/`;
  return <article className="case-card" key={c.slug}>
   <Link href={href}><Photo name={c.image} alt={c.imageCaption}/></Link>
   <div>
    <p className="meta">{project||home?c.kind:c.displayKind}</p>
    <h3><Link href={href}>{project?.title??c.title}</Link></h3>
    <p>{home?(homeSummaries[c.slug]||c.summary):(project?.summary??c.summary)}</p>
    <p className="case-status">{home?c.status:(project?.result??c.displayStatus)}</p>
    <Link className="text-link" href={href}>{home?'View project details':'Read the case study'} ↗</Link>
   </div>
  </article>
 })}</div>
}
export function CaseStudySection({home=false}:{home?:boolean}={}){return <section className="section soft"><div className="wrap"><div className="section-heading"><div><p className="section-label">{home?'SELECTED HONEY PACKAGING PROJECTS':'CUSTOMER PACKAGING PROJECTS'}</p><h2>{home?'Honey Packaging Projects Completed by Gracepack':'Honey Packaging Case Studies'}</h2></div><div>{home&&<p>These projects show how our team supports customers with bottle and closure matching, capacity selection, labeling requirements and protective export packaging.</p>}<Link className="text-link" href="/case-studies/">View all case studies ↗</Link></div></div><CaseStudyCards home={home}/></div></section>}

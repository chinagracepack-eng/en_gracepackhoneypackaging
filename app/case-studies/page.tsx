import {metadata as meta} from '../seo';
import {Breadcrumbs,Intro,CTA} from '../components/Common';
import {CaseStudyCards} from '../components/CaseStudyCards';
const description = 'See how we matched a PET honey bottle to an existing cap, paired two honey bear bottle sizes and planned export packing for mini glass jars.';
export const metadata=meta('Honey Packaging Case Studies',description,'/case-studies/','/assets/honey-cases/bottle-cap-review.webp');
export default function Page(){
 return <>
  <div className="wrap"><Breadcrumbs items={[{name:'Case studies',url:'/case-studies/'}]}/></div>
  <Intro title="Honey Packaging Case Studies" description="Can you keep the caps you already buy? Will one label fit two bottle sizes? How do you protect small glass jars in transit? Here’s how we helped three customers answer those questions." image="/assets/honey-cases/bottle-cap-review.webp"/>
  <section className="section"><div className="wrap">
   <div className="study-scope"><h2 style={{fontSize:'inherit',marginBottom:8}}>How we worked with each customer</h2><p>We started by asking what needed to stay the same and what could change. For one customer, the cap was already in use. For another, the bear shape had to be recognizable in both sizes.</p></div>
   <CaseStudyCards/>
  </div></section>
  <CTA title="Tell Us About Your Honey Packaging Project" description="Already have a cap, a label design or a jar in mind? Send us a photo or drawing along with the net weight of honey per bottle or jar, your order quantity and where to ship it. We’ll recommend options and help you arrange samples."/>
 </>
}

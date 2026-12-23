import Link from 'next/link';
import {Breadcrumbs, CTA} from './Common';
import FAQLibrary from './FAQLibrary';
import groups from '../../content/honey-faq.json';
import {JsonLd} from '../seo';

const photo = '/assets/honey/empty-honey-bottles-glass-jar-caps';
export default function HoneyFAQPage(){
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage',
      mainEntity:groups.flatMap(group=>group.items.map(([name,text])=>({
        '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}
      })))}}/>
    <div className="wrap"><Breadcrumbs items={[{name:'Resources',url:'/resources/'},{name:'Honey packaging FAQs',url:'/faq/'}]}/></div>
    <section className="intro with-image">
      <div className="wrap split">
        <div>
          <h1>Honey Packaging FAQs</h1>
          <p className="lead">How much honey will a bottle hold? Will your caps fit? We answer these questions and explain how to request samples, customize your packaging and place a wholesale order.</p>
        </div>
        <img className="faq-hero-photo" src={photo+'.webp'}
          srcSet={photo+'-480.webp 480w, '+photo+'-960.webp 960w, '+photo+'.webp 1536w'}
          sizes="(max-width: 700px) 94vw, (max-width: 1300px) 38vw, 467px"
          width={1536} height={1024} fetchPriority="high"
          style={{height:'auto',aspectRatio:'1.3',objectFit:'cover',maxHeight:'none'}}
          alt="Empty honey bear bottle, hexagonal glass jar and inverted squeeze bottle with a spare nozzle cap"/>
      </div>
    </section>
    <section className="section"><FAQLibrary/></section>
    <section className="section soft"><div className="wrap split">
      <div><h2>Need a Quote for Bottles or Jars?</h2><p>Tell us how much honey you plan to put in each container, how many you need and where to ship them. If you already have a cap or lid in mind, send us a photo or drawing.</p></div>
      <Link className="button" href="/contact/">Request a quote ↗</Link>
    </div></section>
    <CTA title="Still Have a Question?" description="Ask us about a specific bottle, jar or cap. If you’re unsure which size to choose, tell us how you fill and serve your honey and we’ll suggest samples to try."/>
  </>;
}

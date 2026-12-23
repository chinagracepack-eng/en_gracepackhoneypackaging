import CategoryInsights from '../components/CategoryInsights';
import {ProductFilter} from '../components/ProductFilter';
import HoneyFAQPage from '../components/HoneyFAQPage';
import CompanyPage from '../components/CompanyPages';
import {FactoryEvidence,OrderJourney,PackingSupport} from '../components/TrustSections';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {categories,products,guides,infoPages,siteUrl} from '../data';
import {information,InformationBody} from '../information';
import {metadata as meta,JsonLd} from '../seo';
import {Intro,Breadcrumbs,ProductGrid,FAQ,CTA} from '../components/Common';
import PlasticHoneyBottleCategory from '../components/PlasticHoneyBottleCategory';
import GlassHoneyJarCategory from '../components/GlassHoneyJarCategory';
import BearHoneyBottleCategory from '../components/BearHoneyBottleCategory';
import SqueezeHoneyBottleCategory from '../components/SqueezeHoneyBottleCategory';
import HexagonHoneyJarCategory from '../components/HexagonHoneyJarCategory';
import MiniHoneyJarCategory from '../components/MiniHoneyJarCategory';
import PlasticHoneyJarCategory from '../components/PlasticHoneyJarCategory';
import InvertedHoneyBottleCategory from '../components/InvertedHoneyBottleCategory';
import HoneyClosureCategory from '../components/HoneyClosureCategory';
const seoTitles:Record<string,string>={factory:'PET Honey Bottle Factory & Custom Bottle Design',quality:'Honey Packaging Quality Checks & SGS Test Reports',contact:'Contact Gracepack | Honey Bottle & Jar Quotes',faq:'Honey Packaging FAQs | Bottles, Jars & Caps','privacy-policy':'Privacy Policy','cookie-policy':'Cookie Policy'};
const categoryFaqs:Record<string,[string,string][]>= {
 plastic:[['Which plastic bottle shape is best for honey?','Bear and ribbed bottles suit upright squeeze dispensing, flat and oval bodies offer larger label panels, and inverted bottles keep honey at the outlet. Choose by target fill, serving method and line handling.'],['Are the listed honey weights exact?','They are reference fills. We set the production weight with your honey because density, temperature and required headspace affect the result.'],['Can Gracepack develop a custom plastic bottle?','Yes. Send the target capacity, shape, neck finish, closure and artwork area. We will prepare the tooling and sampling plan for a feasible custom format.']],
 glass:[['Which glass jar size should I choose?','Start with the net honey weight, then compare the jar opening, label face, assembled height and case weight. Our range includes mini portion jars through 1 kg-class formats.'],['Are lids included with the glass jars?','We quote the selected jar with its matching metal lid and any specified sealing component. Lid finish and packing arrangement are stated in the quotation.'],['How are glass jars packed for export?','We size dividers and inner protection around the selected jar and lid. Pallet requirements depend on the model, order quantity and shipping route.']],
 bear:[['How do I choose between honey bear bottles?','Compare target honey weight, grip, face design, label-panel dimensions and cap style. Each bear is a separate model rather than a scaled copy.'],['Can one label fit every bear size?','No. Molded faces, paws and panel curves vary. Size and proof the artwork on the exact bottle before printing.'],['Which cap works with a honey bear bottle?','The model specification identifies its neck finish and matched cap. Choose the dispensing outlet and any seal with the bottle rather than by cap diameter alone.']],
 squeeze:[['Should I use a flip-top or pointed nozzle?','A flip-top supports quick table use and reclosure; a pointed nozzle provides a narrower directional stream. Test both with your honey viscosity and serving quantity.'],['How is squeeze performance checked?','Use a filled sample to check grip, force, flow cut-off, bottle recovery and leakage after capping. Temperature can change honey flow and should be included in the trial.'],['Can squeeze bottles run on an automatic line?','Yes, when bottle stability, guides, nozzle position and capping setup suit the selected model. Share your line requirements when requesting samples.']],
 hexagon:[['Why choose a hexagonal honey jar?','Six flat faces create a distinctive honeycomb reference and defined label panels. The shape also needs corner protection and a label sized within one face.'],['Do hexagon jars hold the same honey weight as their ml capacity?','No. Millilitres describe volume; honey is sold by net weight. Use the listed reference fill, then confirm the exact weight and headspace with your honey.'],['Can different hexagon sizes share artwork?','The visual design can stay consistent, but each jar needs its own label dimensions and proof because face width and shoulder height change by model.']],
 mini:[['What are mini honey jars used for?','They are suited to commercial samples, hospitality portions and other small-fill programs. Choose the net honey weight before sizing the label and confirming the lid.'],['How do I label a very small jar?','Keep the label concise and test the artwork at actual print size. Confirm the usable label area on the exact jar before printing.'],['How are mini jars packed for export?','We confirm the carton quantity and protective separation for the selected jar and lid, then quote any pallet requirements for the shipping route.']],
 'plastic-jars':[['When should I use a PET jar instead of a squeeze bottle?','Choose a wide-mouth PET jar for spoon access, inclusions or a conventional jar presentation. Use a squeeze bottle when controlled dispensing is the main requirement.'],['How do I match a lid to a PET jar?','Use the complete neck finish, thread and sealing surface. We pair the selected PP, PE or aluminum cap and liner with the actual jar sample.'],['Which capacities are available?','The range covers small portion jars, 500 g and 1 kg-class formats, and larger handled jars. Compare the model specifications for dimensions, MOQ and carton count.']],
 inverted:[['What keeps an inverted honey bottle from leaking?','The bottle, wide supporting cap, outlet and optional valve work as one system. We test the filled assembly cap-down for stability, shut-off and leakage.'],['Is a silicone valve always included?','No. Valve inclusion depends on the selected closure. The quotation and sample identify whether the cap has a valve or open outlet.'],['How should labels be oriented?','Artwork should read correctly while the bottle stands on its cap. Check both front and rear label areas on the assembled sample.']],
 closures:[['Can I buy honey bottle caps and jar lids in wholesale quantities?','Yes. Send the selected bottle or jar reference, closure type and quantity. We will confirm compatible options, minimum order, packing and proposed lead time.'],['How do I confirm cap compatibility?','Provide the complete container neck finish or an approved bottle or jar sample. Diameter alone does not confirm the thread, lug pattern, sealing surface or liner.'],['What closure details can be customized?','Available color, liner, valve and finish options depend on the selected closure and quantity. Approve the assembled sample before ordering.']]
};
const categoryOrderText:Record<string,string>={
 plastic:'Send the bottle model, target honey weight, closure style, quantity and destination. Add your label dimensions or filling-line limits when these affect the shortlist.',
 glass:'Send the jar size, target honey weight, lid finish, quantity and destination. Include any divider or pallet requirements so export protection is quoted with the jars.',
 bear:'Send the bear model or target fill, preferred cap, label size, quantity and destination. We can provide the exact bottle sample for grip, artwork and dispensing trials.',
 squeeze:'Send the target fill, upright or inverted preference, required stream, quantity and destination. Tell us the serving temperature so we can shortlist suitable bottle-and-cap samples.',
 hexagon:'Send the preferred hexagon size, target honey weight, lid finish, label dimensions, order quantity and delivery destination.',
 mini:'Send the portion weight, jar shape, lid finish, quantity and delivery destination. We will quote the jars, lids and export carton arrangement for the selected model.',
 'plastic-jars':'Send the jar model, target fill, mouth and cap preference, quantity and destination. Include spoon access, liner, seal and label requirements in the brief.',
 inverted:'Send the target fill, bottle model, valve or open-outlet preference, quantity and destination. We will prepare the body and supporting cap as an assembled sample.',
 closures:'Send the bottle or jar reference, full neck finish, closure type, quantity, color and any outlet, valve, liner or seal requirement. We will match the complete closure assembly.'
};
export const dynamicParams=false;
export function generateStaticParams(){return [...categories.map(c=>({slug:c.slug})),...infoPages.map(slug=>({slug}))];}
const aboutTitle = 'About Gracepack | Honey Bottle Manufacturer in China';
export function generateMetadata({params}:{params:{slug:string}}){const c=categories.find(c=>c.slug===params.slug),i=information[params.slug];if(c)return meta(c.id==='plastic'?'Wholesale Plastic Honey Bottles':`${c.title} Wholesale`,c.id==='plastic'?'Wholesale plastic honey bottles in PET, LDPE, PE and PP, with matched closures, samples, custom colors and export packing from Gracepack.':c.description,`/${c.slug}/`,c.image);if(params.slug==='about'){
  const data=meta(aboutTitle,i.description,'/about/',i.image);
  return {...data,title:{absolute:aboutTitle}};
}
if(params.slug==='contact'){
  const title=seoTitles.contact;
  const description='Request a wholesale quote for plastic honey bottles, glass jars and matching caps or lids. Ask us about samples, minimum order quantities and lead times.';
  return {...meta(title,description,'/contact/',i.image),title:{absolute:title}};
}
return i?meta(seoTitles[params.slug]||i.title,i.description,`/${params.slug}/`,i.image):{};}
export default function Page({params}:{params:{slug:string}}){
 const c=categories.find(c=>c.slug===params.slug);
 if(c){
  const isClosures=c.id==='closures';
  const note=isClosures
   ?'Product images show closure families and compatible pack applications. Confirm the exact finish, outlet, liner or valve and color with an assembled sample.'
   :'Some product images show filled or decorated packaging. Final specifications and availability are confirmed with your quote.';
  const faq=categoryFaqs[c.id];
  return <><div className="wrap"><Breadcrumbs items={[{name:'Products',url:'/products/'},{name:c.title,url:`/${c.slug}/`}]}/></div><Intro title={c.heading} description={c.description} image={c.image} imageAlt={c.imageAlt}/><section className="section"><div className="wrap"><div className="section-heading"><h2>Explore {c.title.toLowerCase()}</h2><Link className="text-link" href="/products/">All honey packaging ↗</Link></div><ProductFilter slug={c.slug}/><p className="note" style={{marginTop:25}}>{note}</p></div></section>{c.id==='plastic'?<PlasticHoneyBottleCategory/>:c.id==='glass'?<GlassHoneyJarCategory/>:c.id==='bear'?<BearHoneyBottleCategory/>:c.id==='squeeze'?<SqueezeHoneyBottleCategory/>:c.id==='hexagon'?<HexagonHoneyJarCategory/>:c.id==='mini'?<MiniHoneyJarCategory/>:c.id==='plastic-jars'?<PlasticHoneyJarCategory/>:c.id==='inverted'?<InvertedHoneyBottleCategory/>:c.id==='closures'?<HoneyClosureCategory/>:<><CategoryInsights id={c.id}/><section className="section soft"><div className="wrap"><h2>{isClosures?'Closure Compatibility & Selection':'Container, Closure & Packing Selection'}</h2><div className="number-points">{c.points.map((x,i)=><div key={x}><strong>0{i+1}</strong><p>{x}</p></div>)}</div></div></section><section className="section"><div className="wrap split"><div><h2>Plan your wholesale order</h2><p>{categoryOrderText[c.id]}</p><Link className="text-link" href="/contact/">Request pricing and samples ↗</Link></div><FAQ items={faq}/></div></section><section className="section soft"><div className="wrap"><h2>Related Honey Packaging Guides</h2><div className="guide-grid">{guides.filter(g=>g.related.includes(c.id)).concat(guides.filter(g=>!g.related.includes(c.id))).slice(0,3).map(g=><Link className="guide-card" key={g.slug} href={`/resources/blog/${g.slug}/`}><h3>{g.title}</h3><p>{g.description}</p><span className="text-link">Read the guide ↗</span></Link>)}</div></div></section></>}<CTA/></>;
 }
if(params.slug==='faq')return <HoneyFAQPage/>;
const page=information[params.slug];if(!page)notFound();
if(params.slug==='custom-honey-packaging'){
 const url=siteUrl+'/custom-honey-packaging/';
 return <>
  <JsonLd data={{
   '@context':'https://schema.org','@type':'Service','@id':url+'#service',
   name:page.title,description:page.description,url,image:siteUrl+page.image,
   serviceType:'Custom honey packaging',provider:{'@id':siteUrl+'/#organization'}
  }}/>
  <CompanyPage slug={params.slug}/>
 </>;
}
if(params.slug==='about'){
  const url=siteUrl+'/about/';
  return <>
    <JsonLd data={{
      '@context':'https://schema.org','@type':'AboutPage','@id':url+'#webpage',
      url,name:aboutTitle,description:page.description,inLanguage:'en-US',
      about:{'@id':siteUrl+'/#organization'},image:siteUrl+page.image
    }}/>
    <CompanyPage slug="about"/>
  </>;
}
if(['quality','factory'].includes(params.slug))return <CompanyPage slug={params.slug}/>;return <><div className="wrap"><Breadcrumbs items={[{name:page.title,url:`/${params.slug}/`}]}/></div><Intro title={page.title} description={page.description} image={page.image}/><section className="section"><div className="wrap"><InformationBody slug={params.slug}/></div></section>{params.slug==='factory'&&<><FactoryEvidence/><OrderJourney/><PackingSupport/></>}{!['contact','privacy-policy','cookie-policy'].includes(params.slug)&&<CTA/>}</>;}

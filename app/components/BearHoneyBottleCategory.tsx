import Link from 'next/link';
import RelatedProductCategories from './RelatedProductCategories';

const moreLinks=[
 ['Honey Squeeze Bottles','Browse our upright, ribbed and nozzle-cap PET bottles for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Plastic Honey Bottles','Browse our wider PET range, including upright squeeze bottles, inverted bottles and wide-mouth jars.','/plastic-honey-bottles/'],
 ['Custom Mascot Bottles','Work with our factory team on a character-shaped bottle designed around your capacity, closure and label requirements.','/custom-honey-packaging/'],
 ['Quality Documents','View our ISO certificate and available SGS reports for PET bottles and PP caps.','/quality/'],
 ['Inverted Honey Bottles','Explore our cap-down PET bottles and model-specific closure options.','/inverted-honey-bottles/'],
 ['Caps, Valves & Seals','Match your selected bear bottle with a compatible flip-top, screw cap, liner or seal.','/honey-jar-lids-and-caps/']
];

const supply=[
 ['320 mL honey bear bottle','Our 320 mL clear PET honey bear bottle combines molded bear details with a defined front label panel and compatible flip-top cap options. An approximately 450 g honey fill can be used as a reference and must be confirmed with the customer’s honey.'],
 ['250 mL honey bear bottle','Our 250 mL clear PET bear format provides a compact grip, molded character details and a model-specific label panel. Dimensions, closure fit, fill level and label placement are confirmed on the exact model.'],
 ['175 mL honey bear bottle','Our 175 mL clear PET honey bear bottle is available with a compatible aluminum cap option. An approximately 227 g honey fill can be used as a reference and must be confirmed with the customer’s honey.'],
 ['Mini and molded bear options','Selected smaller-capacity and alternative character-shaped PET models are available for commercial samples, branded packaging and coordinated product ranges. Availability and tooling status are confirmed by model.'],
 ['Matched dispensing caps','Each bear body has a model-specific neck finish and compatible flip-top, screw-cap, liner or seal options. We confirm the bottle and complete closure together as one packaging assembly.'],
 ['Custom mascot bottle development','When a stock bear model does not meet the project brief, our factory can review a custom character-shaped body around the target fill, grip, label area, neck finish and closure.']
];

const documents=[
 ['ISO 22000:2018 certificate','Our Cixi Yangen manufacturing company is certified for plastic bottle and cap processing.','/documents/iso-22000-certificate.pdf'],
 ['PET bottle extractives report','SGS extractives testing for the submitted transparent PET bottle sample, with reference to US FDA 21 CFR 177.1630.','/documents/pet-extractives-test-2026.pdf'],
 ['PET BPA test report','An available SGS BPA report for the PET sample identified in the document.','/documents/pet-bpa-test-2026.pdf'],
 ['PET bottle PPWR report','Four-heavy-metal and total-fluorine results for the submitted transparent PET bottle sample.','/documents/sgs-ppwr-pet-2026.pdf'],
 ['PP cap PPWR report','Four-heavy-metal and total-fluorine results for the submitted PP cap sample.','/documents/sgs-ppwr-pp-2026.pdf']
];

const support=[
 ['Customers We Work With',['Honey brands','Contract packers','Importers','Packaging distributors']],
 ['Honey Bear Bottle Formats',['Mini bear bottles','175 mL bear bottles','250 mL bear bottles','320 mL bear bottles','Custom character-shaped PET bottles']],
 ['Bottle & Closure Materials',['Clear PET bottle bodies','PP and PE plastic caps','Aluminum cap options','Model-specific liners and seals','Bottle and cap color options']],
 ['Caps & Dispensing Closures',['Flip-top dispensing caps','Plastic screw caps','Aluminum caps','Model-specific neck finishes','Assembled bottle-and-closure samples']],
 ['Custom Packaging Support',['Custom mascot bottle development','Label-area planning','Custom bottle and cap colors','Bottle-and-closure matching','Prototype samples']]
] as const;

const choices=[
 ['Begin with the target honey weight','Tell us the intended net weight, honey condition and filling temperature. We use these details to identify suitable bear-bottle capacities.'],
 ['Choose the actual bear model','Each mold has its own face, paws, grip and label panel. We select the body by size, handling and the space needed for your artwork.'],
 ['Pair the bottle and cap','We match the model-specific neck finish with its dispensing cap and any liner or seal instead of choosing by cap diameter alone.'],
 ['Approve the filled sample','The approved bear bottle, cap, fill level and label proof become the reference for the order specification and packing.']
];

const questions=[
 ['Which honey bear bottle size should we choose?','Start with the target honey net weight, then consider grip, overall pack height, label area and the dispensing cap. A filled sample confirms the final level.'],
 ['Can one label fit every bear bottle?','No. The molded face, paws and panel curves change by model. Prepare and proof the artwork on the exact bear bottle being ordered.'],
 ['Which cap works with a honey bear bottle?','The product specification identifies the neck finish and compatible cap for each model. We supply and sample the bottle and closure as one assembly.'],
 ['Can Gracepack develop a custom mascot bottle?','Yes. Send the target capacity, character reference, grip, label area, closure requirement and expected quantity so we can define the tooling and sample route.']
];

const related=[
 ['Honey Squeeze Bottles','Upright, ribbed, nozzle and inverted bottle formats for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Plastic Honey Bottles','PET bear bottles, ribbed bottles, nozzle formats, inverted bottles and plastic jars.','/plastic-honey-bottles/'],
 ['Inverted Honey Bottles','Cap-down PET bottles with supporting closures and model-specific outlet options.','/inverted-honey-bottles/'],
 ['Honey Bottle Caps & Jar Lids','Flip-top caps, nozzles, valves, screw caps, liners and sealing options.','/honey-jar-lids-and-caps/']
];

export default function BearHoneyBottleCategory(){return <div className="plastic-category-content bear-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">MORE FROM OUR TEAM</p><h2>More Honey Packaging from Gracepack</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>PET Honey Bear Bottle Sizes &amp; Formats</h2><p>Our Cixi factory manufactures clear PET honey bear bottles in mini, 175 mL, 250 mL and 320 mL formats, with additional molded characters and custom development available by project. Each model is confirmed with its compatible cap, liner or seal, then sampled and packed around the approved bottle-and-closure combination.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Documents Available for Selected Honey Bear Bottles</h2><p>Our current downloads include manufacturing certification and reports for identified PET bottle and PP cap samples. Documentation is model- and material-specific, so send us the selected honey bear bottle, closure, color and destination market and we will confirm which documents apply to that pack.</p></div><div className="plastic-document-list">{documents.map(([title,text,href])=><a href={href} target="_blank" rel="noopener" key={href}><span className="plastic-doc-icon" aria-hidden="true">↗</span><div><h3>{title}</h3><p>{text}</p><b>Open document</b></div></a>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>How Our Factory Supports Your Order</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-choosing"><div className="wrap"><div className="plastic-centered-heading"><h2>Choosing Honey Bear Bottles with Gracepack</h2><p>We begin with the target honey weight and the way the bottle will be filled and used, then select the bear body, cap and label panel together.</p></div><div className="plastic-choice-grid">{choices.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Questions Customers Ask Us About Honey Bear Bottles</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <RelatedProductCategories items={related}/>
 </div>}

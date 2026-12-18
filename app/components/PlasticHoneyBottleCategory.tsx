import Link from 'next/link';

const moreLinks=[
 ['Honey Squeeze Bottles','Browse our upright, ribbed and nozzle-cap PET bottles for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Custom Plastic Bottles','Work with our factory team on a bottle designed around your capacity, closure and label requirements.','/custom-honey-packaging/'],
 ['Quality Documents','View our ISO certificate and available SGS reports for PET bottles and PP caps.','/quality/'],
 ['Honey Bear Bottles','Compare our PET bear bottle sizes, label panels and matched dispensing caps.','/honey-bear-bottles/'],
 ['Inverted Honey Bottles','Explore our cap-down PET bottles and model-specific closure options.','/inverted-honey-bottles/'],
 ['Caps, Valves & Seals','Match your selected bottle with a compatible flip-top, nozzle, valve or screw cap.','/honey-jar-lids-and-caps/']
];

const supply=[
 ['Upright squeeze bottles','Choose from ribbed, oval, flat-sided and round plastic bottles designed for flip-top, valve or pointed-nozzle closures. Most current models are PET, with selected flexible-plastic options available by model.'],
 ['Honey bear bottles','Our clear PET honey bear bottles are available in several capacities for retail and promotional honey lines. Each model has its own dimensions, label panel and matched closure options.'],
 ['Inverted honey bottles','Our cap-down PET bottles keep honey close to the outlet for convenient dispensing. Supporting caps, open outlets and silicone-valve options are matched to the selected bottle model.'],
 ['Pointed-nozzle honey bottles','Straight-sided and shaped PET bottles can be paired with narrow pointed-nozzle caps for directional, controlled dispensing. Outlet size and flow should be checked with your honey.'],
 ['Selected LDPE, PE and PP bottles','Selected flexible or semi-transparent bottle formats are available in LDPE, PE or PP. Confirm the exact resin, squeeze response, filling-temperature limits and supporting documents for the chosen model.'],
 ['Custom PET bottle development','When a stock model does not meet the project brief, our factory can review a custom PET bottle around the target fill, shape, neck finish, dispensing closure and usable label area. Other resin requirements need a separate feasibility review.']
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
 ['Plastic Bottle Formats',['Upright squeeze bottles','Inverted cap-down bottles','Narrow-nozzle bottles','Bear-shaped bottles','Small-format sample bottles']],
 ['Bottle & Closure Materials',['PET bottle bodies','Selected LDPE, PE and PP bottle bodies','PP and PE plastic caps','Silicone dispensing valves','Model-specific liners and seals']],
 ['Caps & Dispensing Closures',['Flip-top dispensing caps','Pointed-nozzle caps','Silicone-valve caps','Plastic screw caps','Liners and induction seals']],
 ['Custom Packaging Support',['New PET bottle development','Custom bottle and cap colors','Label-area planning','Bottle-and-closure matching','Prototype samples']]
] as const;

const questions=[
 ['Which plastic honey bottle materials do you supply?','Our Cixi factory primarily manufactures PET honey bottles. We also supply selected LDPE, PE and PP bottle models when they fit the required squeeze response, filling process and closure. Availability and material documents are confirmed for the exact model.'],
 ['How do we choose the right bottle capacity for our honey?','Send us your target net weight, honey condition and filling temperature. We will recommend a practical bottle capacity and headspace, which you can confirm by filling a sample with your own honey.'],
 ['Can you supply matched caps and samples?','Yes. We match each bottle with its model-specific flip-top, nozzle, valve or screw-cap options. Samples are available for checking cap fit, flow, cutoff, reclosure, label area and handling before a wholesale order.'],
 ['Can Gracepack develop a custom plastic honey bottle?','Our in-house development route is centered on PET bottles. Send us the target capacity, reference shape, neck finish, closure, label area, preferred resin and estimated quantity. We will confirm whether the project fits our PET tooling route or needs a separate material and process review.']
];

const related=[
 ['Honey Bear Bottles','PET bear bottles with molded character details, front label panels and dispensing caps.','/honey-bear-bottles/','/assets/honey-gallery/clear-pet-honey-bear-bottle-range/full.webp'],
 ['Honey Squeeze Bottles','Upright, ribbed, nozzle and inverted bottle formats for controlled honey dispensing.','/honey-squeeze-bottles/','/assets/honey-gallery/ribbed-honey-squeeze-bottle-180ml/full.webp'],
 ['Plastic Honey Jars','Browse wide-mouth PET jar formats separately when spoon access or a conventional jar presentation is required.','/plastic-honey-jars/','/assets/honey-gallery/clear-pet-plastic-honey-jar-range-with-lids/full.webp'],
 ['Inverted Honey Bottles','Cap-down PET bottles with supporting closures and model-specific outlet options.','/inverted-honey-bottles/','/assets/honey-gallery/oval-inverted-honey-bottle/full.webp']
];

export default function PlasticHoneyBottleCategory(){return <div className="plastic-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">MORE FROM OUR TEAM</p><h2>More Honey Packaging from Gracepack</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>Plastic Honey Bottle Materials & Formats</h2><p>Our Cixi factory primarily manufactures PET honey bottles in upright, nozzle-dispensing, bear-shaped and cap-down formats. We also supply selected LDPE, PE and PP bottle models. Each bottle is confirmed with its compatible cap, liner or valve, then sampled and packed around the approved bottle-and-closure combination.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Documents Available for Selected Plastic Bottles</h2><p>Our current downloads include manufacturing certification and reports for identified PET bottle and PP cap samples. Documentation is model- and material-specific, so send us the selected bottle, closure, color and destination market and we will confirm which documents apply to that pack.</p></div><div className="plastic-document-list">{documents.map(([title,text,href])=><a href={href} target="_blank" rel="noopener" key={href}><span className="plastic-doc-icon" aria-hidden="true">↗</span><div><h3>{title}</h3><p>{text}</p><b>Open document</b></div></a>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>How Our Factory Supports Your Order</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Plastic Honey Bottle FAQs</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-related"><div className="wrap"><div className="plastic-centered-heading"><h2>Related Product Categories</h2></div><div className="plastic-related-grid">{related.map(([title,text,href,image])=><Link href={href} key={href}><img src={image} width="768" height="512" loading="lazy" alt={title}/><div><p className="section-label">HONEY PACKAGING</p><h3>{title}</h3><p>{text}</p></div></Link>)}</div></div></section>
 </div>}

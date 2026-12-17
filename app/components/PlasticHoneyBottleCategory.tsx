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
 ['Upright squeeze bottles','We manufacture ribbed, oval and flat PET bottles for use with flip-top or pointed-nozzle caps. Each model is supplied with its compatible closure options.'],
 ['Honey bear bottle ranges','Our PET bear bottles are available in several capacities for branded honey lines. We provide the dimensions, label area and closure specification for each model.'],
 ['Inverted cap-down bottles','Our cap-down PET bottles use a wide supporting closure for gravity-fed dispensing. Available outlets and valve caps vary by bottle model.'],
 ['Nozzle dispensing bottles','We supply straight-sided and shaped PET bottles with narrow nozzles for controlled, more precise dispensing.'],
 ['Wide-mouth PET honey jars','Our wide-mouth PET jars provide easier filling and spoon access, with model-specific plastic cap options.'],
 ['Custom plastic bottle development','If a stock model does not meet your needs, our factory team can develop a new bottle around your capacity, neck finish, closure and label area.']
];

const documents=[
 ['ISO 22000:2018 certificate','Our Cixi Yangen manufacturing company is certified for plastic bottle and cap processing.','/documents/iso-22000-certificate.pdf'],
 ['PET bottle extractives report','SGS extractives testing for the submitted transparent PET bottle sample, with reference to US FDA 21 CFR 177.1630.','/documents/pet-extractives-test-2026.pdf'],
 ['PET BPA test report','An available SGS BPA report for the PET sample identified in the document.','/documents/pet-bpa-test-2026.pdf'],
 ['PET bottle PPWR report','Four-heavy-metal and total-fluorine results for the submitted transparent PET bottle sample.','/documents/sgs-ppwr-pet-2026.pdf'],
 ['PP cap PPWR report','Four-heavy-metal and total-fluorine results for the submitted PP cap sample.','/documents/sgs-ppwr-pp-2026.pdf']
];

const support=[
 ['Customers We Supply',['Honey brands','Contract packers','Importers','Packaging distributors']],
 ['Packaging Formats',['Upright squeeze bottles','Cap-down bottles','Nozzle bottles','Wide-mouth honey jars','Commercial sample packs']],
 ['Materials & Components',['PET bottle bodies','PP and PE plastic caps','Aluminum cap options','Silicone valve options','Model-specific liners and seals']],
 ['Closure Options',['Flip-top caps','Pointed nozzle caps','Silicone valve caps','Plastic screw caps','Liners and induction seals']],
 ['Custom Services',['New plastic bottle shapes','Custom bottle and cap colors','Label-panel planning','Bottle and closure matching','Prototype and sample development']]
] as const;

const choices=[
 ['Tell us your target fill','Send us the target net weight, honey condition and filling temperature. We use these details to recommend a practical bottle capacity and headspace.'],
 ['Describe the dispensing method','Tell us whether the bottle will stand upright, rest on its cap, dispense through a narrow nozzle or open as a wide-mouth jar.'],
 ['Start with an existing mold','We compare your requirements with our current PET range before recommending new tooling.'],
 ['Test and approve the complete pack','Fill the sample with your honey and confirm the bottle, cap, liner or valve before artwork and production.']
];

const questions=[
 ['What types of PET honey bottles do you manufacture?','At our Cixi factory, we manufacture upright squeeze bottles, ribbed bottles, bear-shaped bottles, nozzle bottles and inverted cap-down bottles. We also supply wide-mouth PET honey jars and compatible plastic closures.'],
 ['How do we choose the right bottle capacity for our honey?','Send us your target net weight, honey condition and filling temperature. We will recommend a practical bottle capacity and headspace, which you can confirm by filling a sample with your own honey.'],
 ['Can you supply matched caps and samples?','Yes. We match each bottle with its model-specific flip-top, nozzle, valve or screw-cap options. Samples are available for checking cap fit, flow, cutoff, reclosure, label area and handling before a wholesale order.'],
 ['Can Gracepack develop a custom PET honey bottle?','Yes. If our stock range does not meet your needs, send us the target capacity, reference shape, neck finish, closure, label area and estimated order quantity. Our factory team will confirm the tooling, sampling and production process.']
];

const related=[
 ['Honey Bear Bottles','PET bear bottles with molded character details, front label panels and dispensing caps.','/honey-bear-bottles/','/assets/honey-gallery/pet-honey-bear-bottle-250ml/full.webp'],
 ['Honey Squeeze Bottles','Upright, ribbed, nozzle and inverted bottle formats for controlled honey dispensing.','/honey-squeeze-bottles/','/assets/honey-gallery/ribbed-honey-squeeze-bottle-180ml/full.webp'],
 ['Plastic Honey Jars','Wide-mouth, round, square, ribbed and handled PET jar formats with matching caps.','/plastic-honey-jars/','/assets/honey-gallery/wide-mouth-pet-honey-jar-370ml/full.webp'],
 ['Inverted Honey Bottles','Cap-down PET bottles with supporting closures and model-specific outlet options.','/inverted-honey-bottles/','/assets/honey-gallery/oval-inverted-honey-bottle/full.webp']
];

export default function PlasticHoneyBottleCategory(){return <div className="plastic-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">MORE FROM OUR TEAM</p><h2>More Honey Packaging from Gracepack</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>PET Honey Bottles and Jars We Manufacture & Supply</h2><p>Our Cixi factory manufactures PET honey bottles and compatible plastic closures for upright, nozzle and cap-down dispensing. We also supply wide-mouth PET jars and help you match each selected container with the correct closure and export packing.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Documents Available for Plastic Honey Bottles</h2><p>We provide our manufacturing certificate and the material reports available for the bottle and cap in your quotation. Send us the selected product model, color and destination market so we can identify the documents held for that pack.</p></div><div className="plastic-document-list">{documents.map(([title,text,href])=><a href={href} target="_blank" rel="noopener" key={href}><span className="plastic-doc-icon" aria-hidden="true">↗</span><div><h3>{title}</h3><p>{text}</p><b>Open document</b></div></a>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>Who We Supply and What We Offer</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-choosing"><div className="wrap"><div className="plastic-centered-heading"><h2>How We Match a Plastic Bottle to Your Honey</h2><p>We start with your honey, target fill, filling process and dispensing method. Our team then recommends suitable models from our existing PET range or confirms whether a custom bottle is needed.</p></div><div className="plastic-choice-grid">{choices.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Plastic Honey Bottle FAQs</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-related"><div className="wrap"><div className="plastic-centered-heading"><h2>Related Product Categories</h2></div><div className="plastic-related-grid">{related.map(([title,text,href,image])=><Link href={href} key={href}><img src={image} width="768" height="512" loading="lazy" alt={title}/><div><p className="section-label">HONEY PACKAGING</p><h3>{title}</h3><p>{text}</p></div></Link>)}</div></div></section>
 </div>}

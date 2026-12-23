import Link from 'next/link';
import RelatedProductCategories from './RelatedProductCategories';

const moreLinks=[
 ['Honey Squeeze Bottles','Compare our upright and cap-down PET squeeze bottles and their dispensing options.','/honey-squeeze-bottles/'],
 ['Caps, Valves & Seals','Find flip-top caps, silicone valves and seals to fit your inverted honey bottle.','/honey-jar-lids-and-caps/'],
 ['Plastic Honey Bottles','Browse our oval, ribbed and bear-shaped PET bottles with matching caps.','/plastic-honey-bottles/'],
 ['Quality Documents','View our ISO 22000 certificate and SGS test reports for PET bottle and PP cap samples.','/quality/'],
 ['Custom Inverted Bottles','Work with us to choose the capacity, shape, cap and label area for your custom inverted bottle.','/custom-honey-packaging/'],
 ['Honey Bear Bottles','Explore our upright and inverted honey bear bottles by size, label area and cap style.','/honey-bear-bottles/']
];

const supply=[
 ['Compact inverted bottles','We offer 240 mL and 285 mL PET bottles with wide yellow caps. Both have flat panels for labels. We can help you check how your artwork fits each size.'],
 ['360 mL oval honey bottle','Our G-12 oval bottle stands on a yellow PP cap and holds about 500 g of honey. We recommend filling a sample with your honey to check the final weight.'],
 ['Bottles with a 28-400 neck finish','Our 320 mL G-104 bottle has a 28-400 neck finish. We pair it with a black PP cap and a silicone valve to control the flow of honey.'],
 ['Caps without valves','These caps dispense honey through a simple opening. We can supply a sample so you can check how quickly your honey flows and whether it drips after you stop squeezing.'],
 ['Silicone valve caps','The valve opens when you squeeze the bottle and closes when you release it. We offer this option on our 225 mL and 247 mL bottles with gold PP caps.'],
 ['Custom inverted PET bottles','Tell us your target fill weight, label dimensions and available shelf space. Our team can help you design a bottle that feels comfortable to squeeze and stands securely on its cap.']
];

const documents=[
 ['ISO 22000:2018 certificate','Our ISO 22000:2018 certificate covers plastic bottle and cap processing at our Cixi Yangen facility.','/documents/iso-22000-certificate.pdf'],
 ['PET bottle extractives report','We sent a clear PET bottle to SGS for extractives testing with reference to 21 CFR 177.1630.','/documents/pet-extractives-test-2026.pdf'],
 ['PET BPA test report','SGS tested our PET sample for bisphenol A (BPA). You’ll find the sample details and results in the report.','/documents/pet-bpa-test-2026.pdf'],
 ['PET bottle PPWR report','SGS tested our clear PET bottle sample for four heavy metals and total fluorine.','/documents/sgs-ppwr-pet-2026.pdf'],
 ['PP cap PPWR report','SGS tested our PP cap sample for four heavy metals and total fluorine.','/documents/sgs-ppwr-pp-2026.pdf']
];

const support=[
 ['Customers We Work With',['Honey brands','Contract packers','Importers','Packaging distributors']],
 ['Inverted PET Bottle Styles',['240 mL and 285 mL compact bottles','320 mL squeeze bottles','360 mL oval bottles','729 mL and 730 mL ribbed bottles']],
 ['Dispensing Caps & Seals',['Wide PP caps for cap-down storage','Flip-top caps','Caps with open spouts','Caps with silicone valves','Seals to match your bottle and cap']],
 ['Custom Packaging Support',['Custom PET bottle shapes','Bottle and cap colors','Label sizing and placement','Artwork orientation for cap-down storage','Samples based on your design']],
 ['What We Check with You',['Bottle stability when filled and inverted','Cap fit and closure','Squeeze pressure and honey flow','Dripping after each squeeze','Leaks during cap-down storage']]
] as const;

const choices=[
 ['Start with the honey and serving conditions','Send the target weight, honey viscosity and serving temperature. These affect capacity, squeeze force, stream speed and cutoff.'],
 ['Choose the cap-down body','Compare the compact and oval models by filled-pack stability, grip, recoverability, label area and the footprint of the supporting cap.'],
 ['Select the outlet and closure','Confirm whether the cap uses an open outlet or silicone valve. The bottle, neck finish, supporting cap and any seal are approved as one assembly.'],
 ['Test the finished pack cap-down','Fill the sample with your honey and check stability, startup force, flow, cutoff, reclosure and leakage through storage and handling.']
];

const questions=[
 ['What keeps an inverted honey bottle from leaking?','The matched neck finish, supporting cap, outlet and any valve or seal work as one system. The filled assembly must be tested cap-down with the intended honey.'],
 ['Is a silicone valve always included?','No. Some closures use an open outlet. A silicone valve is included only when the selected cap and quotation identify it.'],
 ['Can the 28-400 caps be interchanged between models?','Not automatically. The nominal finish is only part of the interface; cap geometry, support footprint, outlet, seal and bottle stability must be checked together.'],
 ['How should labels be oriented on a cap-down bottle?','Artwork should read correctly while the bottle stands on its cap. Confirm front and rear label areas on the filled, assembled sample before printing.']
];

const related=[
 ['Honey Squeeze Bottles','Upright, nozzle and inverted PET formats for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Plastic Honey Bottles','PET bear, ribbed, oval and wide-mouth formats with compatible closures.','/plastic-honey-bottles/'],
 ['Honey Bottle Caps & Jar Lids','Supporting caps, silicone valves, dispensing outlets, liners and seals.','/honey-jar-lids-and-caps/'],
 ['Honey Bear Bottles','Character-shaped PET bottles with model-specific label panels and dispensing caps.','/honey-bear-bottles/']
];

export default function InvertedHoneyBottleCategory(){return <div className="plastic-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">MORE FROM OUR TEAM</p><h2>More Honey Packaging from Gracepack</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>Inverted Honey Bottle Styles & Caps</h2><p>Our inverted PET honey bottles stand on their caps to keep honey close to the opening. We match each bottle with a polypropylene (PP) cap and help you choose between an open spout and a silicone valve based on how thick your honey is.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Quality Documents for Inverted Honey Bottles</h2><p>You can download our ISO 22000 certificate and SGS test reports here. Each report covers only the sample tested. Tell us which inverted bottle and cap you’re considering, whether you need a silicone valve and where you plan to sell your honey. We’ll confirm which documents apply to your order.</p></div><div className="plastic-document-list">{documents.map(([title,text,href])=><a href={href} target="_blank" rel="noopener" key={href}><span className="plastic-doc-icon" aria-hidden="true">↗</span><div><h3>{title}</h3><p>{text}</p><b>Open document</b></div></a>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>How Our Factory Supports Your Order</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-choosing"><div className="wrap"><div className="plastic-centered-heading"><h2>Choosing Inverted Honey Bottles with Gracepack</h2><p>We select a cap-down pack as a complete dispensing system: honey, bottle body, neck finish, supporting closure, outlet or valve, label orientation and filled-pack testing.</p></div><div className="plastic-choice-grid">{choices.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Questions Customers Ask Us About Inverted Honey Bottles</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <RelatedProductCategories items={related}/>
 </div>}

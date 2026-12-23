import Link from 'next/link';
import RelatedProductCategories from './RelatedProductCategories';

const moreLinks=[
 ['Plastic Honey Bottles','Explore our PET honey bottles in round, oval and bear shapes.','/plastic-honey-bottles/'],
 ['Honey Squeeze Bottles','Browse our upright and cap-down squeeze bottles for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Honey Jar Lids','Find matching lids, liners and seals for your PET honey jars.','/honey-jar-lids-and-caps/'],
 ['Glass Honey Jars','Compare our mini, hexagonal and beehive-shaped glass jars with matching metal lids.','/glass-honey-jars/'],
 ['Quality Documents','View our ISO 22000 certificate and SGS reports for PET bottle and PP cap samples.','/quality/'],
 ['Custom Jar Packaging','Work with us to choose a jar and lid for your filling line and size the label to fit.','/custom-honey-packaging/']
];

const supply=[
 ['Wide-mouth PET honey jars','The wide opening makes it easy to fill the jar and scoop out thick honey. Our 370 mL jar has a 63-400 neck finish and holds about 500 g of honey.'],
 ['Small wide-mouth jars','We offer compact PET jars from 180 mL to 200 mL. Tell us which size you need and we’ll confirm whether a PP or PE cap fits the jar.'],
 ['Square PET honey jars','Our square jars have flat front and side panels for labels. The 360 mL jar holds about 500 g of honey, and the 440 mL jar holds about 610 g.'],
 ['Round and ribbed PET jars','Choose from round and ribbed jars ranging from 360 mL to 850 mL. We can help you check how much space the shoulder and ribs leave for your label.'],
 ['PET jars with carry handles','We offer wide-mouth jars with carry handles in sizes from 500 mL to 2,200 mL. The handle makes heavier jars easier to lift and carry.'],
 ['PP, PE and aluminum lids','We match the lid to the neck finish of your jar. Your quote specifies the lid material and lists any liner or seal included with your order.']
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
 ['PET Honey Jar Styles',['Wide-mouth jars','Square jars with flat label panels','Round jars','Ribbed jars','Large jars with carry handles']],
 ['How We Help You Choose a Jar',['Match jar capacity to your target fill weight','Suggest jars for 500 g or 1 kg of honey','Check the opening against your filling nozzle','Allow space above the honey for sealing','Help you compare sizes for your range']],
 ['Lids & Seals',['PP screw caps','PE screw caps','Aluminum screw caps','Liners to fit your chosen lid','Induction sealing options for compatible jars']],
 ['Custom Packaging Support',['Custom jar and lid colors','Label sizing and placement','Checks against your reference sample','Carton sizes and packing quantities','New molds for custom PET jars']]
] as const;

const choices=[
 ['Start with the honey fill and use','Tell us the target net weight, filling temperature, spoon or serving method and required headspace. These details narrow the practical jar capacities.'],
 ['Choose the opening and body','Compare the filling nozzle and spoon access with the mouth opening, then review round, square, ribbed or handled bodies for label and packing needs.'],
 ['Match the complete cap assembly','We pair the full neck finish with its PP, PE or aluminum cap and identify the liner or seal required for the sample and quotation.'],
 ['Approve the finished jar pack','The filled sample, cap fit, label proof, carton quantity and protective packing become the reference for the confirmed order.']
];

const questions=[
 ['When should we choose a PET jar instead of a squeeze bottle?','Use a wide-mouth PET jar when spoon access, inclusions or a conventional jar format matters. Choose a squeeze bottle when controlled dispensing is the main requirement.'],
 ['Can a PP, PE or aluminum cap fit any PET jar?','No. Match the complete neck finish, thread and sealing surface. Cap diameter alone does not confirm compatibility, so approve the jar and cap together.'],
 ['Which capacities are available?','The range covers compact 180–200 ml jars, 360–440 ml and 500 g-class formats, 1 kg-class jars and larger handled models up to 2,200 ml.'],
 ['Can we test filling and sealing before an order?','Yes. Use assembled samples to confirm fill level, rim cleanliness, cap application, liner or induction-seal performance and carton handling.']
];

const related=[
 ['Plastic Honey Bottles','PET bear, ribbed, oval, nozzle and cap-down bottle formats with compatible closures.','/plastic-honey-bottles/'],
 ['Honey Squeeze Bottles','Upright and inverted PET bottles for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Glass Honey Jars','Mini, hexagonal and beehive-shaped glass jars with matched metal lids.','/glass-honey-jars/'],
 ['Honey Bottle Caps & Jar Lids','Plastic caps, metal lids, liners, seals and dispensing closure options.','/honey-jar-lids-and-caps/']
];

export default function PlasticHoneyJarCategory(){return <div className="plastic-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">MORE FROM OUR TEAM</p><h2>More Honey Packaging from Gracepack</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>Plastic Honey Jar Sizes, Shapes & Lids</h2><p>We supply PET honey jars with matching lids for wholesale orders. Whether you pack 500 g or 1 kg of honey, we can help you choose a jar that fits your filling line. The weights below are estimates. We recommend filling a sample with your own honey to check the final weight.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Quality Documents for Plastic Honey Jar Orders</h2><p>You can download our ISO 22000 certificate and SGS test reports here. Each report covers only the sample tested. Tell us which jar and lid you need, the colour of each and your destination market. We’ll confirm which documents we can provide for your order.</p></div><div className="plastic-document-list">{documents.map(([title,text,href])=><a href={href} target="_blank" rel="noopener" key={href}><span className="plastic-doc-icon" aria-hidden="true">↗</span><div><h3>{title}</h3><p>{text}</p><b>Open document</b></div></a>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>How Our Factory Supports Your Order</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-choosing"><div className="wrap"><div className="plastic-centered-heading"><h2>Choosing Plastic Honey Jars with Gracepack</h2><p>We begin with the intended honey weight, filling method and opening requirement, then match the jar body, complete cap assembly, label area and shipping pack.</p></div><div className="plastic-choice-grid">{choices.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Questions Customers Ask Us About Plastic Honey Jars</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <RelatedProductCategories items={related}/>
 </div>}

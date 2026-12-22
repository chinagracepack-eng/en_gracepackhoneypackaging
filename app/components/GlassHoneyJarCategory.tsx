import Link from 'next/link';
import RelatedProductCategories from './RelatedProductCategories';

const moreLinks=[
 ['Hexagon Honey Jars','Explore six-sided glass jars with flat label panels and compatible metal lids.','/hexagon-honey-jars/'],
 ['Mini Honey Jars','Browse compact round and shaped glass jars for samples, hospitality portions and small retail packs.','/mini-honey-jars/'],
 ['Plastic Honey Jars','Compare lightweight wide-mouth PET jars for larger fills and easy handling.','/plastic-honey-jars/'],
 ['Certificates & Product Documents','View the factory certificates, material reports and product documents we can provide for your selected packaging.','/quality/'],
 ['Custom Packaging Support','Ask us about labels, lid finishes, samples and export packing for your selected jar.','/custom-honey-packaging/'],
 ['Metal Lids & Closures','Compare compatible metal lids, liners and sealing options for Gracepack glass honey jars.','/honey-jar-lids-and-caps/']
];

const supply=[
 ['Mini round glass jars','Our mini round glass jars are available in selected capacities for honey samples, gift packs and hospitality portions. Each model has its own dimensions, label area and compatible metal lid.'],
 ['Hexagonal honey jars','Six-sided glass jars provide flat faces for front, back or multi-panel labels and a distinctive shelf presentation. Lid size, lug pattern and sealing component are matched to the selected jar model.'],
 ['Beehive-shaped honey jars','Our beehive-shaped glass jars combine molded rib details with a central label panel for retail honey lines. Available capacities and compatible lid options are confirmed by model.'],
 ['Compact shaped glass jars','Round, square and hexagonal glass formats are available for small retail fills and samples. Confirm the usable capacity, opening, label area and packed-carton weight for the chosen model.'],
 ['Metal lids and sealing options','Selected jars can be paired with compatible twist-off metal lids. Lid finish, lug pattern, liner or sealing compound and application requirements are confirmed with the complete jar-and-lid set.'],
 ['Protective export packing','Carton quantity, dividers, inner protection and pallet configuration are set around the approved jar, lid, order volume and shipping route.']
];

const documents=[
 ['Glass jar specification','Capacity, dimensions, opening, weight and available reference fill information for the selected glass jar model.','/glass-honey-jars/'],
 ['Matched lid specification','Metal lid size, finish, lug pattern and included liner or sealing compound for the approved jar-and-lid set.','/honey-jar-lids-and-caps/'],
 ['Export packing specification','Carton quantity, dividers, inner protection, carton dimensions and pallet configuration prepared for the approved pack.','/contact/'],
 ['Commercial order documents','Packing-list and commercial-invoice details prepared for the confirmed order and delivery arrangement.','/contact/'],
 ['Available supplier documents','Any supplier or material documents available for the exact jar, lid and destination market identified in the order.','/quality/']
];

const support=[
 ['Customers We Work With',['Honey brands','Contract packers','Importers','Packaging distributors']],
 ['Glass Jar Applications',['Retail honey lines','Commercial samples','Hospitality portions','Gift packs','Coordinated product ranges']],
 ['Glass Jar Formats',['Mini round glass jars','Hexagonal glass jars','Beehive-shaped glass jars','Compact square jars','Model-specific capacities']],
 ['Metal Lids & Sealing Options',['Twist-off metal lids','Gold and black finishes','Model-specific liners and compounds','Jar-and-lid fit confirmation','Approved assembly samples']],
 ['Custom Packaging Support',['Jar-sized label planning','Lid stickers','Artwork by label panel','Export carton markings','Protective dividers and pallet planning']]
] as const;

const questions=[
 ['Which glass honey jar shapes and sizes do you supply?','We supply mini round, hexagonal, beehive-shaped and compact square glass jars in selected capacities. Dimensions, usable capacity, label area and compatible lid options are confirmed for the exact model.'],
 ['How do we choose the right glass jar size for our honey?','Send us your target net weight, preferred jar shape and filling requirements. We will help you compare capacity, headspace, opening size, label area and packed-carton weight, which you can confirm by filling a sample with your own honey.'],
 ['Can you supply matched metal lids and samples?','Yes. We match the selected jar with its compatible twist-off metal lid and sealing component. Samples are available for checking lid fit, sealing, fill level, label area and handling before a wholesale order.'],
 ['How do you pack glass honey jars for export?','We plan the carton quantity, dividers, inner protection and pallet configuration around the approved jar-and-lid set, order volume and shipping route. Packing details are confirmed in the quotation or order specification.']
];

const related=[
 ['Hexagon Honey Jars','Six-sided glass honey jars with flat label faces and matching metal lids.','/hexagon-honey-jars/'],
 ['Mini Honey Jars','Compact glass jars for commercial samples, hospitality portions and other small fills.','/mini-honey-jars/'],
 ['Plastic Honey Jars','Wide-mouth, round, square, ribbed and handled PET jar formats with matching caps.','/plastic-honey-jars/'],
 ['Honey Bottle Caps & Jar Lids','Metal lids, plastic screw caps, dispensing caps, valves, liners and seals.','/honey-jar-lids-and-caps/']
];

export default function GlassHoneyJarCategory(){return <div className="plastic-category-content glass-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">GRACEPACK PRODUCT RANGE</p><h2>Explore More Honey Packaging from Gracepack</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>Glass Honey Jar Shapes &amp; Formats</h2><p>We supply glass honey jars in mini round, hexagonal, beehive-shaped and compact square formats for retail honey, samples and hospitality portions. Each jar is confirmed with its compatible metal lid and sealing component, then sampled and packed around the approved jar-and-lid combination.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Documents Available for Selected Glass Honey Jars</h2><p>We provide model-specific specifications and order documents for the approved glass jar, metal lid and export pack. Documentation varies by jar and lid supplier, so send us the selected model, lid finish and destination market and we will confirm which specifications, packing details and component documents apply to that pack.</p></div><div className="plastic-document-list">{documents.map(([title,text,href])=><Link href={href} key={title}><span className="plastic-doc-icon" aria-hidden="true">→</span><div><h3>{title}</h3><p>{text}</p><b>View details</b></div></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>How Our Team Supports Your Glass Honey Jar Order</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Glass Honey Jar FAQs</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <RelatedProductCategories items={related}/>
 </div>}

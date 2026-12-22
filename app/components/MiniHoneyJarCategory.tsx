import Link from 'next/link';
import RelatedProductCategories from './RelatedProductCategories';

const moreLinks=[
 ['Glass Honey Jars','Browse our round, hexagonal and beehive-shaped glass jars with matching metal lids.','/glass-honey-jars/'],
 ['Hexagonal Honey Jars','Compare our 85 mL, 100 mL and 180 mL jars to see how much space each flat side offers for your label.','/hexagon-honey-jars/'],
 ['Honey Jar Lids','Explore the metal lids, liners and seals we offer for glass honey jars.','/honey-jar-lids-and-caps/'],
 ['Plastic Honey Jars','Looking for a lighter jar? Browse our wide-mouth PET honey jars.','/plastic-honey-jars/'],
 ['Quality & Documents','See how we check our packaging and which documents we can provide for your order.','/quality/'],
 ['Custom Packaging','Work with us on label sizes, lid finishes and sample jars for your brand.','/custom-honey-packaging/']
];

const supply=[
 ['25 mL round glass jar','Our smallest round jar holds about 35 g of honey. We offer a matching metal lid for its 39-400 neck finish.'],
 ['80 mL square glass jar','Our 80 mL jar holds about 110 g of honey. The flat front gives you space for a brand label, and we supply it with a black screw lid.'],
 ['100 mL square glass jars','Choose a square jar with straight sides or rounded corners. Both hold about 140 g of honey, but the width of the flat label panel varies.'],
 ['Mini hexagonal glass jars','Our 85 mL and 100 mL hexagonal jars hold about 120 g and 140 g of honey, respectively. We can help you size a label to fit one flat side.'],
 ['Matching metal lids','We match the lid to the opening of your jar and confirm the finish and sealing options with you before you order.'],
 ['Protective export packaging','We size the carton dividers to keep jars apart in transit and allow room for the lids when we pack each layer.']
];

const documents=[
 ['Jar specifications','We can provide the model number, capacity, dimensions and estimated honey weight for your jar.','/contact/','Request jar specifications'],
 ['Lid specifications','We confirm the lid type, finish and seal for the jar you choose.','/honey-jar-lids-and-caps/','Explore lid options'],
 ['Label dimensions','We can check the width and height of your artwork against the space on the jar.','/custom-honey-packaging/','Explore custom packaging'],
 ['Carton packing details','We confirm how many jars fit in each carton and how we separate them for shipping.','/contact/','Request packing details'],
 ['Quality documents','Tell us which jar and lid you need and where you plan to ship them. We’ll confirm which documents are available.','/quality/','View quality documents']
];

const support=[
 ['Customers We Work With',['Honey brands','Contract packers','Hospitality suppliers','Importers','Packaging distributors']],
 ['Uses for Mini Jars',['Honey samples for buyers','Individual breakfast portions','Honey tasting sets','Branded sample packs']],
 ['Glass Jar Sizes & Shapes',['25 mL round jars','80 mL square jars','100 mL square and rounded square jars','85 mL and 100 mL hexagonal jars']],
 ['Lids & Seals',['Matching metal lids','Lid finishes','Liners and seals for selected jars','Jar samples with lids']],
 ['Labels & Export Packaging',['Labels sized to fit your jars','Lid stickers','Full-size artwork checks','Carton markings','Protective carton dividers']]
] as const;

const choices=[
 ['Tell us your target weight','How many grams of honey do you want in each jar? We’ll suggest sizes you can test with your own honey.'],
 ['Compare jar shapes','We’ll help you compare the opening, height with the lid on and space for your label so you can choose a jar that fits your filling line.'],
 ['Check the lid and label','Try the lid on a filled sample and apply a full-size print of your label. Check that the text is easy to read and the edges lie flat.'],
 ['Confirm the packing details','Once you approve the sample, we’ll confirm the number of jars per carton and the divider layout for your shipment.']
];

const questions=[
 ['How much honey fits in a 25 mL jar?','Our 25 mL round jar holds about 35 g of honey. The exact weight depends on the density of your honey and how much space you leave under the lid.'],
 ['Which jar should we use for honey samples?','We recommend the 25 mL round jar for a single tasting. For a larger sample with more room for your label, consider our 80 mL or 100 mL square jars.'],
 ['Can we use one label for different jar shapes?','Sometimes. A label that fits a square jar may cross a corner on a hexagonal jar of the same capacity. Send us your artwork and we’ll check the fit on each jar.'],
 ['How do you protect glass jars during shipping?','We use dividers to keep the glass jars from touching and leave enough clearance above the lids. We plan the carton and pallet layout around your order quantity and shipping route.']
];

const related=[
 ['Glass Honey Jars','Mini round, hexagonal, beehive-shaped and other glass jar formats with matching metal lids.','/glass-honey-jars/'],
 ['Hexagon Honey Jars','Six-sided glass jars with individual label faces and model-specific metal lids.','/hexagon-honey-jars/'],
 ['Plastic Honey Jars','Lightweight wide-mouth PET jars with matching caps for larger honey packaging formats.','/plastic-honey-jars/'],
 ['Honey Bottle Caps & Jar Lids','Metal lids, plastic screw caps, dispensing closures, liners and sealing options.','/honey-jar-lids-and-caps/']
];

export default function MiniHoneyJarCategory(){return <div className="plastic-category-content glass-category-content">
 <section className="plastic-category-section plastic-more"><div className="wrap plastic-more-layout"><div><p className="section-label">MORE FROM OUR TEAM</p><h2>Explore Our Honey Packaging Range</h2></div><div className="plastic-link-grid">{moreLinks.map(([title,text,href])=><Link href={href} key={href}><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">→</span></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-supply"><div className="wrap"><div className="plastic-centered-heading"><h2>Mini Glass Honey Jar Sizes & Lids</h2><p>Choose from our round, square and hexagonal glass jars for honey samples and individual servings. The honey weights below are estimates. We recommend filling a sample with your own honey to check the final weight.</p></div><div className="plastic-supply-grid">{supply.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-documents"><div className="wrap plastic-document-layout"><div><p className="section-label">DOCUMENTS WE PROVIDE</p><h2>Documents for Your Mini Honey Jar Order</h2><p>Send us the jar size, shape, order quantity and destination. We’ll confirm the jar and lid specifications, label dimensions and packing details for your quote.</p></div><div className="plastic-document-list">{documents.map(([title,text,href,action])=><Link href={href} key={title}><span className="plastic-doc-icon" aria-hidden="true">→</span><div><h3>{title}</h3><p>{text}</p><b>{action}</b></div></Link>)}</div></div></section>
 <section className="plastic-category-section plastic-support"><div className="wrap"><div className="plastic-centered-heading"><h2>How We Support Wholesale Orders</h2></div><div className="plastic-support-grid">{support.map(([title,items])=><article key={title}><span className="plastic-cube" aria-hidden="true">◇</span><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
 <section className="plastic-category-section plastic-choosing"><div className="wrap"><div className="plastic-centered-heading"><h2>How to Choose a Mini Honey Jar</h2><p>Tell us how you plan to fill and label your jars. We’ll help you narrow down the options and check a sample before you place a bulk order.</p></div><div className="plastic-choice-grid">{choices.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="plastic-category-section plastic-questions"><div className="wrap"><div className="plastic-centered-heading"><h2>Mini Honey Jar FAQs</h2></div><div className="plastic-question-grid">{questions.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <RelatedProductCategories items={related}/>
 </div>}

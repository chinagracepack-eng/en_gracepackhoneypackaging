import RelatedProductCategories from './RelatedProductCategories';

const related=[
 ['Plastic Honey Bottles','PET squeeze, bear, inverted and wide-mouth formats requiring model-specific closure matching.','/plastic-honey-bottles/'],
 ['Honey Squeeze Bottles','Upright, nozzle and cap-down bottles for controlled honey dispensing.','/honey-squeeze-bottles/'],
 ['Plastic Honey Jars','Wide-mouth PET jars with PP, PE and aluminum cap options.','/plastic-honey-jars/'],
 ['Glass Honey Jars','Mini, hexagonal and beehive-shaped glass jars with matched metal lids.','/glass-honey-jars/']
];

export default function HoneyClosureCategory(){return <div className="plastic-category-content">
 <RelatedProductCategories items={related}/>
 </div>}

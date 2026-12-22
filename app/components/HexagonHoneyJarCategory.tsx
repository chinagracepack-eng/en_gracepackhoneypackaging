import RelatedProductCategories from './RelatedProductCategories';

const related=[
 ['Glass Honey Jars','Mini round, hexagonal, beehive-shaped and other glass jar formats with matching metal lids.','/glass-honey-jars/'],
 ['Mini Honey Jars','Compact glass jars for commercial samples, hospitality portions and other small honey fills.','/mini-honey-jars/'],
 ['Plastic Honey Jars','Lightweight wide-mouth PET jar formats with matching caps for honey packaging lines.','/plastic-honey-jars/'],
 ['Honey Bottle Caps & Jar Lids','Metal lids, plastic screw caps, dispensing closures, liners and sealing options.','/honey-jar-lids-and-caps/']
];

export default function HexagonHoneyJarCategory(){return <div className="plastic-category-content glass-category-content">
 <RelatedProductCategories items={related}/>
 </div>}

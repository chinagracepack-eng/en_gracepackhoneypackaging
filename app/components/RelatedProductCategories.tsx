import Link from 'next/link';
import {categories} from '../data';
import {Photo} from './Common';

const categoryByHref=new Map(categories.map(category=>[`/${category.slug}/`,category]));

export default function RelatedProductCategories({items}:{items:string[][]}){
 return <section className="plastic-category-section plastic-related"><div className="wrap"><div className="plastic-centered-heading"><h2>Related Product Categories</h2></div><div className="plastic-related-grid">{items.map(([title,text,href])=>{
  const category=categoryByHref.get(href);
  if(!category)return null;
  return <Link href={href} key={href}><Photo name={category.image} alt={category.imageAlt||title}/><div><p className="section-label">HONEY PACKAGING</p><h3>{title}</h3><p>{text}</p></div></Link>;
 })}</div></div></section>;
}

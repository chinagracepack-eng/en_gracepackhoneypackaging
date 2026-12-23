import type {Metadata} from 'next';
import {siteUrl,imageUrl} from './data';

// Keep complete sentences, including a page number with its following description.
function snippet(description: string, target = 160) {
  const text = description.trim();
  if (text.length <= target) return text;
  const prefix = text.match(/^Page \d+\.\s+/)?.[0] ?? '';
  const sentences = text.slice(prefix.length).split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
  let result = prefix + sentences[0];
  for (const sentence of sentences.slice(1)) {
    if (result.length + 1 + sentence.length > target) break;
    result += ' ' + sentence;
  }
  return result;
}

export function metadata(title:string,description:string,path='/',image='mini-glass-scene'):Metadata{const summary=snippet(description);return {title,description:summary,alternates:{canonical:siteUrl+path},openGraph:{title,description:summary,url:siteUrl+path,siteName:'Gracepack Honey Packaging',locale:'en_US',type:'website',images:[{url:siteUrl+imageUrl(image,1440),alt:title}]},twitter:{card:'summary_large_image',title,description:summary,images:[siteUrl+imageUrl(image,1440)]}};}
export function JsonLd({data}:{data:unknown}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;}

'use client';

import {useState} from 'react';
import {responsiveImageSet} from './Common';

const containerViews = [
  {key:'full',label:'Full view',detail:'full container view'},
  {key:'closure',label:'Closure detail',detail:'cap and shoulder detail'},
  {key:'body',label:'Body detail',detail:'container body and label area detail'},
  {key:'application',label:'In use',detail:'honey packaging application'}
];

const closureViews = [
  {key:'full',label:'Product family',detail:'closure family view'},
  {key:'closure',label:'Top & side',detail:'top and side detail'},
  {key:'body',label:'Thread & liner',detail:'thread, liner or valve detail'},
  {key:'application',label:'Compatible pack',detail:'compatible honey packaging application'}
];

const closureProducts = new Set([
  'flip-top-honey-bottle-caps','pointed-nozzle-honey-caps','inverted-honey-bottle-valve-caps',
  'plastic-screw-caps-for-honey-jars','metal-twist-off-honey-jar-lids','aluminum-screw-caps-for-honey-jars'
]);

export default function ProductGallery({slug,title}:{slug:string;title:string}) {
  const isClosure=closureProducts.has(slug);
  const isA71=slug==='250ml-pet-honey-squeeze-bottle';
  const isF001=slug==='360ml-pet-honey-squeeze-bottle-tamper-evident-cap';
  const isLatestTemplate=isA71||isF001;
  const views=isA71
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned bottle and cap view'},
        {key:'closure',label:'Closure Detail',detail:'PP cap and silicone dispensing outlet detail'},
        {key:'application',label:'Honey Application',detail:'filled A71 250 mL clear PET honey squeeze bottle with red silicone dispensing cap in a serving scene'}
      ]
    : isF001
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned F-001 bottle and cap view'},
          {key:'closure',label:'Closure Detail',detail:'37 mm double-wall tamper-evident PP cap detail'},
          {key:'application',label:'Honey Application',detail:'filled F-001 360 mL clear PET honey squeeze bottle beside a breakfast bowl'}
        ]
    : isClosure?closureViews:containerViews;
  const [selected,setSelected]=useState(0);
  const active=views[selected];
  const source=(key:string)=>`/assets/honey-gallery/${slug}/${key}.webp`;
  const fullWidth=isF001?1024:1254;
  const imageSource=(key:string)=>isLatestTemplate?`${source(key)}?v=20261209c`:source(key);
  const imageSourceSet=(key:string)=>isLatestTemplate
    ? `/assets/honey-gallery/${slug}/${key}-480.webp?v=20261209c 480w, /assets/honey-gallery/${slug}/${key}-768.webp?v=20261209c 768w, ${source(key)}?v=20261209c ${fullWidth}w`
    : responsiveImageSet(source(key));
  return <div className="honey-gallery" aria-label={`${title} image gallery`}>
    <figure className="honey-gallery-stage">
      <img src={imageSource(active.key)} srcSet={imageSourceSet(active.key)} sizes="(max-width: 700px) 92vw, (max-width: 1000px) 52vw, 600px" alt={`${title} — ${active.detail}`} width={isLatestTemplate?fullWidth:1536} height={isLatestTemplate?fullWidth:1024} fetchPriority="high" decoding="async"/>
      <figcaption aria-live="polite">{active.label}</figcaption>
    </figure>
    <div className="honey-gallery-thumbnails" role="group" aria-label="Choose a product view">
      {views.map((view,i)=><button type="button" key={view.key} aria-label={`Show ${view.label.toLowerCase()}`} aria-pressed={selected===i} onClick={()=>setSelected(i)}>
        <img src={source(view.key).replace('.webp','-480.webp')} alt="" width={480} height={320} loading="lazy" decoding="async"/>
        <span>{view.label}</span>
      </button>)}
    </div>
    <p className="note product-image-caption">{isA71?`Model A71 is supplied as a matched bottle, PP cap, silicone dispensing outlet and liner assembly.`:isF001?`Model F-001 is supplied as a matched PET bottle, double-wall tamper-evident PP cap and induction-liner assembly.`:isClosure?`${title} is matched to the selected container by its complete finish, liner or valve and assembled fit.`:`The ${title} drawing and physical sample define the selected shape, dimensions and closure.`}</p>
  </div>;
}

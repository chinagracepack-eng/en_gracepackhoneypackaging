import Link from "next/link";

const related = [
  {href:"/products/180ml-pet-honey-jar-tamper-evident-cap/",image:"/assets/honey-gallery/180ml-pet-honey-jar-tamper-evident-cap/full.webp",meta:"PET · 180 mL",title:"180 mL Clear PET Honey Jar",text:"A compact clear jar for conventional liquid-honey retail packs."},
  {href:"/products/78ml-clear-pet-mini-honey-jar-clamp-lid/",image:"/assets/honey-gallery/78ml-clear-pet-mini-honey-jar-clamp-lid/full.webp",meta:"PET · 78 mL",title:"78 mL Clear PET Mini Honey Jar",text:"A small presentation jar with a swing-top clamp closure."},
  {href:"/products/mini-glass-honey-jar-shapes/",image:"/assets/honey-gallery/mini-glass-honey-jar-shapes/full.webp",meta:"Glass · Mini formats",title:"Mini Glass Honey Jar Shapes",text:"Small glass formats for samples, gifts and hospitality packs."},
] as const;

const info = [
  ["Model","H-07"],
  ["Sales Status","Open-sale item; no regional sales restriction recorded"],
  ["Recorded Content Reference","340 g; confirm with the actual honeycomb dimensions and pack-out"],
  ["Lower Box / Lid Material","Ivory ABS / clear PS"],
  ["Lower Box / Lid Weight","32 g ± 1 g / 29 g ± 0.5 g"],
  ["Lower Box Height","33 mm"],
  ["Lid Size","Approximately 113 × 96 × 9.6 mm; approve against the current drawing"],
  ["Assembled Size","Approximately 112 × 112 × 41 mm"],
  ["Component References","GZ-34 lower box / GZ-9 upper lid"],
  ["Closure","Clear PS snap-on lid"],
  ["Maximum Label Reference","95 × 95 mm; verify the final die line"],
  ["Recommended Contents","Honeycomb and compatible food products"],
  ["Filling / Storage","Not for hot filling; source recommends machine filling below 60°C and avoiding prolonged heat, direct sun and heavy pressure"],
  ["Case Pack","240 pieces"],
  ["Carton","68.5 × 46.5 × 44 cm"],
  ["Recorded Carton Weights","16.8 / 18.3 kg gross / net; source order appears inconsistent and must be reconfirmed"],
  ["Reference MOQ","5,000 pieces; confirm with quote"],
  ["Sample Lead Time","In-stock sample: approximately 3 days"],
  ["Customisation","Box or lid colour, silk-screen printing, labels, heat transfer and heat-shrink film"],
] as const;

const benefits = [
  "Square 112 mm footprint designed for cut honeycomb presentation",
  "Ivory ABS lower box provides a neutral frame for golden honeycomb",
  "Clear PS lid keeps the product visible from above",
  "Matched GZ-34 lower box and GZ-9 upper lid form a complete pack",
  "Up to 95 × 95 mm recorded label reference for branding or compliance information",
  "Box and lid colours plus several decoration routes are listed for custom projects",
] as const;

export default function AbsHoneycombBox112Detail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="h07-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="H-07 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="h07-specifications-heading">Product Specifications</h2><p>H-07 combines an ivory ABS lower box with a clear PS snap-on lid for presenting cut honeycomb and compatible foods. The assembled pack is approximately 112 × 112 × 41 mm.</p><p>The source specification records a 340 g content reference, but this is not a liquid volume or a guaranteed net fill. Final saleable weight must be confirmed with the customer&apos;s honeycomb dimensions, moisture, trimming pattern, headspace and approved pack-out.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ivory ABS Box and Branding Area</h3><p>The lower box is approximately 33 mm high and weighs 32 g ± 1 g. Its ivory colour provides a restrained presentation surface while the square footprint supports efficient display and carton planning.</p><p>The source lists a maximum label reference of 95 × 95 mm. Confirm the usable flat area, corner radius, label stock, adhesive, artwork orientation and final die line on an approved current sample before production release.</p></section>
      <section><h3>Clear PS Snap-On Lid</h3><p>The clear PS lid weighs 29 g ± 0.5 g and is recorded at approximately 113 × 96 × 9.6 mm. The drawing and specification use slightly different dimensional notation, so approve the current matched GZ-34 lower box and GZ-9 upper lid together rather than sourcing either component by a single dimension.</p><p>Confirm snap engagement, opening force, reclosure, product clearance, stacking and transport retention with the intended honeycomb. No leakproof, airtight or tamper-evident claim is stated in the source specification.</p></section>
      <section><h3>Pack-Out, Sampling and Customisation</h3><p>The reference case pack is 240 pieces in a 68.5 × 46.5 × 44 cm carton. The source records 16.8 / 18.3 kg as gross / net; because that order appears internally inconsistent, both values must be reconfirmed before freight calculation.</p><p>The reference MOQ is 5,000 pieces, subject to quotation. In-stock samples are listed at approximately three days. Available customisation routes include box or lid colour, silk-screen printing, labels, heat-transfer printing and heat-shrink film.</p></section>
      <section><h3>Filling and Storage Notes</h3><p>The pack is not suitable for hot filling. The source recommends machine filling below 60°C, records a maximum container heat reference near 67°C, and advises avoiding prolonged exposure above 35°C, direct sunlight and heavy pressure. Validate actual performance with the intended contents, process and distribution route.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honeycomb dimensions, target net weight, order quantity, label or print requirements and destination so we can confirm the complete H-07 pack and export carton.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Pack-Out</a></div></div>
    </article><aside className="a71-specification-table" aria-label="H-07 specifications"><h2>Additional Information</h2><dl>{info.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></aside></div>
  </div></section>
  <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">{related.map(x=><article key={x.href}><Link href={x.href}><img src={x.image} alt="" width="420" height="420" loading="lazy" decoding="async"/><span>{x.meta}</span><h3>{x.title}</h3><p>{x.text}</p></Link></article>)}</div></div></section>
</>}

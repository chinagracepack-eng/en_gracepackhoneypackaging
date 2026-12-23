import Link from "next/link";

const related = [
  {href:"/products/180ml-pet-honey-jar-tamper-evident-cap/",image:"/assets/honey-gallery/180ml-pet-honey-jar-tamper-evident-cap/full.webp",meta:"PET · 180 mL",title:"180 mL Clear PET Honey Jar",text:"A compact clear jar for conventional liquid-honey retail packs."},
  {href:"/products/78ml-clear-pet-mini-honey-jar-clamp-lid/",image:"/assets/honey-gallery/78ml-clear-pet-mini-honey-jar-clamp-lid/full.webp",meta:"PET · 78 mL",title:"78 mL Clear PET Mini Honey Jar",text:"A small presentation jar with a swing-top clamp closure."},
] as const;

const info = [
  ["Model","H-07"],
  ["Approximate Honeycomb Weight","About 340 g, depending on how you cut the comb"],
  ["Lower Box / Lid Material","Ivory ABS / clear PS"],
  ["Lower Box / Lid Weight","32 g ± 1 g / 29 g ± 0.5 g"],
  ["Lower Box Height","33 mm"],
  ["Lid Size","Approximately 113 × 96 × 9.6 mm; approve against the current drawing"],
  ["Assembled Size","Approximately 112 × 112 × 41 mm"],
  ["Component References","GZ-34 lower box / GZ-9 upper lid"],
  ["Closure","Clear PS snap-on lid"],
  ["Maximum Label Reference","95 × 95 mm; verify the final die line"],
  ["Recommended Contents","Honeycomb and compatible food products"],
  ["Filling / Storage","Not for hot filling; keep machine filling below 60°C and avoid prolonged heat, direct sun and heavy pressure"],
  ["Case Pack","240 pieces"],
  ["Carton","68.5 × 46.5 × 44 cm"],
  ["Carton Weights","We confirm gross and net weights before quoting freight"],
  ["Reference MOQ","5,000 pieces; confirm with quote"],
  ["Sample Lead Time","In-stock sample: approximately 3 days"],
  ["Customisation","Box or lid colour, silk-screen printing, labels, heat transfer and heat-shrink film"],
] as const;

const benefits = [
  "Square 112 mm footprint designed for cut honeycomb presentation",
  "Ivory ABS lower box provides a neutral frame for golden honeycomb",
  "Clear PS lid keeps the product visible from above",
  "Matched GZ-34 lower box and GZ-9 upper lid form a complete pack",
  "Label area up to 95 × 95 mm for branding or compliance information",
  "Ask us about custom box and lid colours, labels and printing",
] as const;

export default function AbsHoneycombBox112Detail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="h07-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="H-07 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="h07-specifications-heading">Product Specifications</h2><p>We supply the H-07 box for cut honeycomb. The clear lid lets customers see the comb, and the ivory base supports it from below.</p><p>Allow about 340 g of cut honeycomb as a guide. The actual weight depends on the size, thickness and trimming of each piece. Try a sample to check that the lid closes without pressing on the comb.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ivory ABS Box and Branding Area</h3><p>The ivory ABS base is about 33 mm high and weighs 32 g ± 1 g.</p><p>We can help you position a label up to 95 × 95 mm. Send us your artwork so we can check the corners and usable area before printing.</p></section>
      <section><h3>Clear PS Snap-On Lid</h3><p>The clear PS lid measures approximately 113 × 96 × 9.6 mm and weighs 29 g ± 0.5 g. We pair the GZ-9 lid with the GZ-34 base.</p><p>Try opening and closing the lid with your honeycomb inside and check that it stays in place during stacking and shipping. We do not guarantee an airtight, leakproof or tamper-evident seal.</p></section>
      <section><h3>Pack-Out, Sampling and Customisation</h3><p>We pack 240 boxes per 68.5 × 46.5 × 44 cm carton. We’ll confirm the gross and net carton weights before calculating freight.</p><p>Our indicative minimum order is 5,000 pieces, subject to quotation. Allow about three days for in-stock samples. Ask us about custom colours, labels, screen printing, heat transfers or shrink film.</p></section>
      <section><h3>Filling and Storage Notes</h3><p>Do not hot-fill this box. Keep machine filling below 60°C. The maximum container temperature is about 67°C. Avoid prolonged exposure to temperatures above 35°C, direct sunlight and heavy pressure.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Send us the length, width and thickness of your honeycomb, your target weight, quantity and destination. We’ll help you check the fit and quote any printing or labels you need.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Pack-Out</a></div></div>
    </article>
    <aside className="a71-additional-information" aria-labelledby="h07-additional-heading">
      <h2 id="h07-additional-heading">Additional Information</h2>
      <div className="a71-spec-table-wrap">
        <table>
          <tbody>
            {info.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside></div>
  </div></section>
  <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">{related.map(x=><article key={x.href}><Link href={x.href}><img src={x.image} alt="" width="420" height="420" loading="lazy" decoding="async"/><span>{x.meta}</span><h3>{x.title}</h3><p>{x.text}</p></Link></article>)}</div></div></section>
</>}

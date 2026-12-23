import Link from "next/link";

const related = [
  {href:"/products/490ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/490ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 490 mL",title:"490 mL Honey Squeeze Bottle",text:"A rounded clear PET honey bottle with a conventional hinged dispensing cap."},
  {href:"/products/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Honey Squeeze Bottle",text:"A broad ribbed clear PET bottle with a yellow hinged flip-top cap."},
  {href:"/products/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 369 mL",title:"369 mL Honey Squeeze Bottle",text:"A broad ribbed clear PET bottle with a yellow hinged flip-top cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1794"],["Water / Brimful Capacity","500 mL / 514 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","38 g ± 1 g / 8.4 g ± 1 g"],["Bottle / Shoulder Height","188.2 mm / 164 mm"],["Assembled Height","Approximately 207 mm"],["Assembled Envelope","Approximately H207 × D64 mm; confirm C37 reference"],
  ["Neck Finish","37 mm reference; confirm the complete finish against the approved drawing and sample"],["Neck Inner / Outer Diameter","35.5 / 42 mm; confirm against the approved drawing and sample"],["Closure","Clear-and-black PP tamper-evident beverage spout cap with protective cover and sealing ring"],["Closure Envelope","Approximately H33.1 × D42 mm"],
  ["Liner","Built-in sealing ring, no separate liner"],["Maximum Label Size","Approximately 200 × 125 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces or beverages"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","170 bottles / 71.5 × 49.5 × 38.5 cm / 7.5 / 6.5 kg gross / net"],["Closure Case Pack / Carton","1,000 closures / 50 × 40 × 30 cm / 9.5 / 8.5 kg gross / net"],
  ["Reference MOQ","5,000. We’ll confirm how bottles and caps are counted in your quote."],["New-Mould Sample Lead Time","Approximately 7–10 days"],
] as const;

const benefits = [
  "500 mL water capacity with approximately 514 mL brimful capacity",
  "Tall clear PET body presents honey colour and remaining fill level",
  "Protective clear cover helps shield the black dispensing spout between uses",
  "Tamper-evident beverage-cap structure includes an integrated sealing ring",
  "We check the 37 mm neck with the spout cap fitted",
  "Tall cylindrical panel supports labels up to 200 × 125 mm",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyBottle500TamperEvidentSpoutDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1794-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1794 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1794-specifications-heading">Product Specifications</h2><p>We measure the 500 mL capacity of YGS-SPP1794 with water. Filled to the brim, the bottle holds about 514 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Tall Cylindrical Bottle and Label Area</h3><p>The clear PET bottle is approximately 188.2 mm high and 164 mm to the shoulder. With the cap fitted, it is approximately 207 mm high and 64 mm in diameter. We’ll confirm the C37 neck dimensions on the drawing.</p><p>Use 200 × 125 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to keep the top edge below the shoulder.</p></section>
      <section><h3>Tamper-Evident Spout Cap and Sealing Ring</h3><p>The PP cap measures about 33.1 mm high and 42 mm across. It combines a translucent cover, a clear ribbed base and a black spout. The sealing ring is built in, so there is no separate liner.</p><p>We’ll check the 37 mm neck and cap together. Fill a sample with your honey to test the flow, check for leaks and see how securely the cover closes. Check the tamper-evident feature when you first open the bottle.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 38 g and the PP closure approximately 8.4 g. This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about 7–10 days for samples made with a new mould.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP1794, your target fill weight, order quantity and destination. Tell us how thick your honey is so we can discuss the spout.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Closure Testing</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1794-additional-heading"><h2 id="ygsspp1794-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1794-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1794-related-heading">Related PET Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

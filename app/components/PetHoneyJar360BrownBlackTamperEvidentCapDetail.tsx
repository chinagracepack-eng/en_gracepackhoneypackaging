import Link from "next/link";

const related = [
  {href:"/products/195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 195 mL",title:"195 mL Black PET Honey Jar",text:"A compact black PET jar with a black 57 mm tamper-evident cap and liner options."},
  {href:"/products/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Brown PET Honey Jar",text:"A smaller brown PET jar with a black 57 mm tamper-evident cap for light-sensitive contents."},
  {href:"/products/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/",image:"/assets/honey-gallery/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/full.webp",meta:"PET · 325 mL",title:"325 mL Clear PET Honey Jar",text:"A clear square-round PET jar with a wide 63-410 tamper-evident closure."},
] as const;

const info = [
  ["Part Number","YGS-SPP1968-Z"],["Water / Brimful Capacity","360 mL / 400 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","PET / PE"],
  ["Jar / Cap Weight","35 g ± 1 g / 10 g ± 1 g"],["Jar / Shoulder Height","107.4 mm / 85.5 mm"],["Assembled Height","Approximately 110 mm"],["Assembled Envelope","Approximately H110 × D68.5 × C63 mm"],
  ["Neck Finish","63 mm. We check the fit against the drawing and a sample"],["Neck Inner / Outer Diameter","58.6 / 63.8 mm"],["Closure","Black PE tamper-evident screw cap; ask us about white"],["Closure Envelope","Approximately H21 × D63.8 mm"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Size","Approximately 160 × 60 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible tablets or granules"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],
  ["Jar Case Pack / Carton","210 jars / 71.5 × 49.5 × 34.5 cm / 8.5 / 7.5 kg gross / net"],["Cap Case Pack / Carton","720 caps / 63.5 × 43.5 × 28 cm / 8.2 / 7.2 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "360 mL water capacity with approximately 400 mL brimful capacity",
  "Brown PET presentation for a warm retail appearance and reduced light exposure",
  "The wide mouth makes it easy to spoon out honey",
  "Black ribbed tamper-evident cap provides grip and a visible first-open feature",
  "Paper aluminium foil, foamed aluminium foil and compression gasket options",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyJar360BrownBlackTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1968z-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1968-Z product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1968z-specifications-heading">Product Specifications</h2><p>We measure the 360 mL capacity of YGS-SPP1968-Z with water. Filled to the brim, the jar holds about 400 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Brown PET Jar and Label Area</h3><p>The jar is approximately 107.4 mm high, with the shoulder at about 85.5 mm. With the cap fitted, it is approximately 110 mm high and 68.5 mm across, with a C63 reference. Its compact rectangular profile provides a broad presentation face while retaining a wide opening.</p><p>Use 160 × 60 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to allow room for the label seam.</p></section>
      <section><h3>Black 63 mm Tamper-Evident Cap</h3><p>The black ribbed PE cap is approximately 63.8 mm in diameter and 21 mm high. If you prefer a white cap, ask us to confirm availability.</p><p>We can help you choose between paper-backed foil, foam-backed foil and a compression gasket. Test the tightening and opening torque on a filled sample. Check for leaks and make sure the tamper band breaks when you first open the jar.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The brown PET jar weighs approximately 35 g and the PE cap approximately 10 g. Brown PET may let in less light than clear PET. Test a filled sample under your storage conditions to check how well it protects your honey.</p><p>This jar is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack jars and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP1968-Z, your target fill weight, order quantity and destination. Let us know which cap colour you prefer.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1968z-additional-heading"><h2 id="ygsspp1968z-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1968z-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1968z-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

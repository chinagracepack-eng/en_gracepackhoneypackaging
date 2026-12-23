import Link from "next/link";

const related = [
  {href:"/products/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Clear PET Honey Jar",text:"A compact clear PET jar with a black 57 mm tamper-evident cap and liner options."},
  {href:"/products/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Brown PET Honey Jar",text:"A compact brown PET jar with a black 57 mm tamper-evident cap for light-sensitive contents."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and liner options."},
] as const;

const info = [
  ["Part Number","YGS-SPP1967"],["Water / Brimful Capacity","195 mL / 225 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","PET / PP"],
  ["Jar / Cap Weight","22 g ± 1 g / 7.5 g ± 1 g"],["Jar / Shoulder Height","81.9 mm / 59.86 mm"],["Assembled Height","Approximately 84 mm"],["Assembled Envelope","Approximately H84 × D61 mm; C57 reference"],
  ["Neck Finish","57 mm. We check the fit against the drawing and a sample"],["Neck Inner / Outer Diameter","55.82 / 61.74 mm"],["Closure","Black PP tamper-evident screw cap; ask us about white"],["Closure Envelope","Approximately H21.92 × D61.74 mm"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Size","Approximately 130 × 40 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible tablets, granules or powders"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],
  ["Jar Case Pack / Carton","352 jars / 71.5 × 49.5 × 34.5 cm / 9 / 8 kg gross / net"],["Cap Case Pack / Carton","912 caps / 63.5 × 43.5 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "195 mL water capacity with approximately 225 mL brimful capacity",
  "Ask us for a colour sample to check the shade and opacity",
  "Compact cylindrical body supports honey, powders, granules and tablet applications",
  "The wide mouth makes it easy to spoon out honey",
  "Black ribbed tamper-evident cap provides grip and a visible first-open feature",
  "Paper aluminium foil, foamed aluminium foil and compression gasket options",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyJar195BlackTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1967-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1967 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1967-specifications-heading">Product Specifications</h2><p>We measure the 195 mL capacity of YGS-SPP1967 with water. Filled to the brim, the jar holds about 225 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Jar and Label Area</h3><p>The jar is approximately 81.9 mm high, with the shoulder at about 59.86 mm. With the cap fitted, it is approximately 84 mm high and 61 mm across, with a C57 finish reference. This compact profile suits small retail portions, samples and ingredient packs.</p><p>Use 130 × 40 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to check contrast against the jar colour.</p></section>
      <section><h3>Black 57 mm Tamper-Evident Cap</h3><p>The black ribbed PP cap is approximately 61.74 mm in diameter and 21.92 mm high. If you prefer a white cap, ask us to confirm availability.</p><p>We can help you choose between paper-backed foil, foam-backed foil and a compression gasket. Test the tightening and opening torque on a filled sample. Check for leaks and make sure the tamper band breaks when you first open the jar.</p></section>
      <section><h3>Colour, Material and Temperature Limits</h3><p>Ask us about clear and brown PET options. If light protection matters for your honey, test the colour sample under your storage conditions. The PET jar weighs about 22 g and the PP cap about 7.5 g.</p><p>This jar is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack jars and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP1967, your target fill weight, order quantity and destination. Include a colour reference for the jar.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1967-additional-heading"><h2 id="ygsspp1967-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1967-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1967-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

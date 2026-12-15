import Link from "next/link";

const related = [
  {href:"/products/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Clear PET Honey Jar",text:"A compact clear PET jar with a black 57 mm tamper-evident cap and listed liner routes."},
  {href:"/products/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Brown PET Honey Jar",text:"A compact brown PET jar with a black 57 mm tamper-evident cap for light-sensitive contents."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and selectable liner routes."},
] as const;

const info = [
  ["Part Number","YGS-SPP1967"],["Water / Brimful Capacity","195 mL / 225 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","PET / PP"],
  ["Jar / Cap Weight","22 g ± 1 g / 7.5 g ± 1 g"],["Jar / Shoulder Height","81.9 mm / 59.86 mm"],["Assembled Height","Approximately 84 mm"],["Assembled Envelope","Approximately H84 × D61 mm; C57 reference"],
  ["Neck Finish","57 mm reference; approve against the drawing and physical sample"],["Recorded Neck Inner / Outer Diameter","55.82 / 61.74 mm"],["Closure","Black PP tamper-evident screw cap; white also listed"],["Closure Envelope","Approximately H21.92 × D61.74 mm"],
  ["Liner Routes Listed","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Reference","Approximately 130 × 40 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible tablets, granules or powders"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],
  ["Jar Case Pack / Carton","352 jars / 71.5 × 49.5 × 34.5 cm / recorded 9 / 8 kg gross / net"],["Cap Case Pack / Carton","912 caps / 63.5 × 43.5 × 28 cm / recorded 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "195 mL water capacity with approximately 225 mL brimful capacity",
  "Black presentation shown in the supplied product and application images",
  "Compact cylindrical body supports honey, powders, granules and tablet applications",
  "57 mm wide-mouth reference supports filling, spoon access and product removal",
  "Black ribbed tamper-evident cap provides grip and a visible first-open feature",
  "Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed for validation",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneyJar195BlackTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1967-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1967 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1967-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1967 is a compact 195 mL PET honey jar shown in black with a black PP tamper-evident screw cap. Its wide-mouth cylindrical format is intended for honey and compatible powders, granules or tablet products.</p><p>The stated 195 mL capacity is measured with water and brimful capacity is approximately 225 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Jar and Label Area</h3><p>The jar is approximately 81.9 mm high, with the shoulder at about 59.86 mm. The assembled pack is approximately 84 mm high and 61 mm across, with a C57 finish reference. This compact profile suits small retail portions, samples and ingredient packs.</p><p>The listed maximum label reference is approximately 130 × 40 mm. Confirm the usable panel, seam allowance, label stock, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Black 57 mm Tamper-Evident Cap</h3><p>The black ribbed PP cap is approximately 61.74 mm in diameter and 21.92 mm high. The source records a 57 mm finish reference and neck inner / outer diameter values of 55.82 / 61.74 mm. White is listed as another cap colour.</p><p>Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed. Test the complete jar, cap and selected liner with the intended honey, filling process and shelf-life requirement. Confirm thread fit, application torque, opening torque, tamper-band break, seal formation and leakage resistance before production.</p></section>
      <section><h3>Colour, Material and Temperature Limits</h3><p>The supplied product images show a black jar, while the source colour field references transparent and brown. Confirm the production colour, opacity and light-barrier requirement against the approved colour sample before ordering. The PET jar weighs approximately 22 g and the PP cap approximately 7.5 g.</p><p>This pack is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum jar-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET jars from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference jar packing is 352 pieces per 71.5 × 49.5 × 34.5 cm carton, with 9 / 8 kg recorded as gross / net. Caps are packed 912 pieces per 63.5 × 43.5 × 28 cm carton, with 8 / 7 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. The source lists approximately three days for in-stock samples. For a quote, include the intended contents, target net weight, liner route, quantity, colour, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight, colour and sealing process so we can validate the complete YGS-SPP1967 jar, tamper-evident cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1967-additional-heading"><h2 id="ygsspp1967-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1967-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1967-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

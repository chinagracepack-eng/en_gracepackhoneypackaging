import Link from "next/link";

const related = [
  {href:"/products/180ml-pet-honey-jar-tamper-evident-cap/",image:"/assets/honey-gallery/180ml-pet-honey-jar-tamper-evident-cap/full.webp",meta:"PET · 180 mL",title:"180 mL PET Honey Jar",text:"A compact wide-mouth jar with a matched tamper-evident cap and selectable liner."},
  {href:"/products/wide-mouth-pet-honey-jar-370ml/",image:"/assets/honey-gallery/wide-mouth-pet-honey-jar-370ml/full.webp",meta:"PET · 370 mL",title:"370 mL Wide-Mouth PET Honey Jar",text:"A larger clear PET jar format for honey and compatible foods."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and selectable liner routes."},
] as const;

const info = [
  ["Part Number","FD-85"],["Water / Brimful Capacity","325 mL / 378 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","Clear PET / PE"],
  ["Jar / Cap Weight","36.7 g ± 1 g / 9.78 g ± 1 g"],["Jar / Shoulder Height","105 mm / 85.8 mm"],["Assembled Height","Approximately 106.6 mm"],["Assembled Envelope","Approximately H106.6 × Ø66.3 mm; C63 finish reference"],
  ["Neck Finish","63-410"],["Recorded Neck Inner / Outer Diameter","64 / 66.3 mm"],["Closure","White PE GZ-90 tamper-evident screw cap"],["Closure Envelope","Approximately H20.74 × Ø66.2 mm"],
  ["Liner Options","Compression, foamed-foil or paperboard-backed foil routes; select and validate one"],["Label Reference","Single face: W40 × H57 mm; four-face / wrap record: H57 × L220 mm"],["Recommended Contents","Honey, compatible solid foods and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack / Carton","250 jars / 68.5 × 34.5 × 65.5 cm"],["Jar Carton Gross / Net","10.7 / 9.2 kg"],["Cap Case Pack / Carton","1,400 caps / 61 × 49.5 × 49 cm"],
  ["Cap Carton Gross / Net","15.2 / 13.7 kg"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "325 mL water capacity with approximately 378 mL brimful capacity",
  "Clear PET walls present honey colour and fill level",
  "Compact square-round profile provides broad label faces and stable shelf presentation",
  "Wide 63-410 opening supports filling, spoon access and compatible solid foods",
  "GZ-90 tamper-evident cap provides a visible first-open feature",
  "Compression, foamed-foil and paperboard-backed foil liner routes can be evaluated",
  "Jar or cap colours, labels, silk screen, heat transfer and shrink decoration are listed options",
] as const;

export default function PetHoneyJar325WhiteTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="fd85-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="FD-85 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="fd85-specifications-heading">Product Specifications</h2><p>Model FD-85 is a 325 mL clear PET honey jar supplied with a white PE GZ-90 tamper-evident screw cap and a selected liner. Its compact square-round body, broad label faces and wide 63-410 opening suit honey, compatible solid foods and powders.</p><p>The stated 325 mL capacity is measured with water and brimful capacity is approximately 378 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Wide-Mouth Jar and Label Area</h3><p>The assembled pack is approximately 106.6 mm high and 66.3 mm across. The jar itself is approximately 105 mm high, with the shoulder at about 85.8 mm. Gently rounded corners and broad faces give the clear jar a practical retail shape while keeping the honey visible.</p><p>The source records a single-face label reference of 40 mm wide by 57 mm high and a four-face / wrap reference of 57 mm high by 220 mm long. Confirm the usable panel, corner radius, seam allowance, label stock, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>White 63-410 Tamper-Evident Cap</h3><p>The white PE GZ-90 cap is approximately 66.2 mm in outside diameter and 20.74 mm high. The source records a 63-410 finish and neck inner / outer diameter values of 64 / 66.3 mm. Black caps are listed as a standard alternative, while custom cap colours start from the supplier&apos;s stated quantity threshold.</p><p>Compression, foamed-foil and paperboard-backed foil liner routes are listed. Select and test one complete cap-and-liner assembly with the intended honey, filling process and shelf-life requirement. Confirm thread fit, application torque, opening torque, tamper-band break and leakage resistance before production.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 36.7 g and the PE cap approximately 9.78 g. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum jar-temperature reference is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET jars from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference jar packing is 250 pieces per 68.5 × 34.5 × 65.5 cm carton, recorded at 10.7 kg gross / 9.2 kg net. Cap packing is 1,400 pieces per 61 × 49.5 × 49 cm carton, recorded at 15.2 kg gross / 13.7 kg net. Reconfirm current packing data with the quotation.</p><p>Listed customisation routes include jar or cap colours, labels, silk-screen printing, heat-transfer printing and shrink decoration. For a quote, include the intended contents, target net weight, liner route, quantity, decoration, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and sealing process so we can validate the complete FD-85 jar, tamper-evident cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="fd85-additional-heading"><h2 id="fd85-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="fd85-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="fd85-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

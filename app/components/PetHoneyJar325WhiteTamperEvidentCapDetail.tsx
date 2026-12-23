import Link from "next/link";

const related = [
  {href:"/products/180ml-pet-honey-jar-tamper-evident-cap/",image:"/assets/honey-gallery/180ml-pet-honey-jar-tamper-evident-cap/full.webp",meta:"PET · 180 mL",title:"180 mL PET Honey Jar",text:"A compact wide-mouth jar with a matched tamper-evident cap and selectable liner."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and liner options."},
] as const;

const info = [
  ["Part Number","FD-85"],["Water / Brimful Capacity","325 mL / 378 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","Clear PET / PE"],
  ["Jar / Cap Weight","36.7 g ± 1 g / 9.78 g ± 1 g"],["Jar / Shoulder Height","105 mm / 85.8 mm"],["Assembled Height","Approximately 106.6 mm"],["Assembled Envelope","Approximately H106.6 × Ø66.3 mm; C63 finish reference"],
  ["Neck Finish","63-410"],["Neck Inner / Outer Diameter","64 / 66.3 mm"],["Closure","White PE GZ-90 tamper-evident screw cap"],["Closure Envelope","Approximately H20.74 × Ø66.2 mm"],
  ["Liner Options","Compression, foamed-foil or paperboard-backed foil liners. Test one at a time"],["Label Reference","Single face: W40 × H57 mm; wraparound label: H57 × L220 mm"],["Recommended Contents","Honey, compatible solid foods and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack / Carton","250 jars / 68.5 × 34.5 × 65.5 cm"],["Jar Carton Gross / Net","10.7 / 9.2 kg"],["Cap Case Pack / Carton","1,400 caps / 61 × 49.5 × 49 cm"],
  ["Cap Carton Gross / Net","15.2 / 13.7 kg"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "325 mL water capacity with approximately 378 mL brimful capacity",
  "Clear PET walls present honey colour and fill level",
  "Compact square-round profile provides broad label faces and stable shelf presentation",
  "Wide 63-410 opening supports filling, spoon access and compatible solid foods",
  "GZ-90 tamper-evident cap provides a visible first-open feature",
  "Compression, foamed-foil and paperboard-backed foil liner options can be evaluated",
  "Jar or cap colours, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetHoneyJar325WhiteTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="fd85-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="FD-85 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="fd85-specifications-heading">Product Specifications</h2><p>We measure the 325 mL capacity of FD-85 with water. Filled to the brim, the jar holds about 378 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Wide-Mouth Jar and Label Area</h3><p>With the cap fitted, the jar is approximately 106.6 mm high and 66.3 mm across. The jar itself is approximately 105 mm high, with the shoulder at about 85.8 mm. Gently rounded corners and broad faces give the clear jar a practical retail shape while keeping the honey visible.</p><p>Use 40 × 57 mm per face or 220 × 57 mm for a wraparound label as a starting point for your label. We’ll check your artwork against the shape of the jar before printing.</p></section>
      <section><h3>White 63-410 Tamper-Evident Cap</h3><p>The white PE GZ-90 cap is approximately 66.2 mm in outside diameter and 20.74 mm high. We also offer black caps. Ask us about the minimum quantity for a custom colour.</p><p>Ask us about compression, foam-backed foil and paperboard-backed foil liners. Test the seal and tamper band on your filling line. We do not recommend pressure-sensitive liners for liquids such as honey, edible oils or seasonings with a high oil content.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 36.7 g and the PE cap approximately 9.78 g. Do not hot-fill this jar. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 250 jars per carton and 1,400 caps per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number FD-85, your target fill weight, quantity and destination. Tell us how you seal your jars so we can recommend a suitable liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="fd85-additional-heading"><h2 id="fd85-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="fd85-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="fd85-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

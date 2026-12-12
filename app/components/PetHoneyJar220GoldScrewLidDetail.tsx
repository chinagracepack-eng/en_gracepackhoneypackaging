import Link from "next/link";

const related = [
  {href:"/products/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/",image:"/assets/honey-gallery/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/full.webp",meta:"PET · 223 mL",title:"223 mL Round PET Honey Jar",text:"A rounded clear PET jar with a white 57-410 ribbed screw lid and selectable liner routes."},
  {href:"/products/wide-mouth-pet-honey-jar-370ml/",image:"/assets/honey-gallery/wide-mouth-pet-honey-jar-370ml/full.webp",meta:"PET · 370 mL",title:"370 mL Wide-Mouth PET Honey Jar",text:"A larger clear PET jar format for honey and compatible foods."},
  {href:"/products/round-pet-honey-jars/",image:"/assets/honey-gallery/round-pet-honey-jars/full.webp",meta:"PET · Multiple sizes",title:"Round PET Honey Jars",text:"Compare round jar formats with model-specific capacities, finishes and PP caps."},
  {href:"/products/screw-cap-pet-honey-jars/",image:"/assets/honey-gallery/screw-cap-pet-honey-jars/full.webp",meta:"PET · Multiple sizes",title:"Screw-Cap PET Honey Jars",text:"Explore clear PET jars with matched screw-cap and liner options."},
] as const;

const info = [
  ["Part Number","AD-4"],["Water / Brimful Capacity","220 mL / 255 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Lid Material","Clear PET / gold PP"],
  ["Bottle / Lid Weight","29 g ± 1 g / 6.5 g ± 0.5 g"],["Bottle / Shoulder Height","94 mm / 74 mm"],["Assembled Height","Approximately 96 mm"],["Assembled Envelope","Approximately H96 × Ø70 mm; C57 finish reference"],
  ["Finish Reference","57 mm"],["Recorded Neck Inner / Outer Diameter","59 / 60 mm"],["Closure","Gold PP GZ-75 screw lid"],["Closure Envelope","Approximately H16 × Ø60 mm"],
  ["Liner Options","Pressure-sensitive or foamed-foil routes; select and validate one"],["Label Reference","Maximum H55 × L34 mm; verify the usable panel and die line"],["Recommended Contents","Honey, sauces, compatible solid foods, granules and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack","240 bottles"],["Bottle Case Dimensions","71 × 48 × 31 cm"],["Bottle Carton Weight Record","8 / 9.5 kg; confirm gross / net mapping"],
  ["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "220 mL water capacity with approximately 255 mL brimful capacity",
  "Clear PET body presents honey colour and fill level",
  "Compact rounded profile creates a distinctive premium shelf silhouette",
  "Wide 57 mm finish supports filling access and spoonable or solid contents",
  "Gold low-profile lid gives the jar a premium retail presentation",
  "GZ-75 screw-lid route is recorded for the matched AD-4 pack",
  "Pressure-sensitive or foamed-foil liner routes can be evaluated by application",
  "Bottle colour, lid colour, labels, silk screen, heat transfer and shrink decoration are listed options",
] as const;

export default function PetHoneyJar220GoldScrewLidDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ad4-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="AD-4 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ad4-specifications-heading">Product Specifications</h2><p>Model AD-4 is a compact 220 mL clear PET honey jar supplied with a low-profile gold PP screw lid. Its rounded panelled body, wide 57 mm finish and premium gold closure suit honey, sauces and compatible solid, granular or powdered foods.</p><p>The stated 220 mL capacity is measured with water and brimful capacity is approximately 255 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Rounded Jar and Label Area</h3><p>The clear PET jar is approximately 94 mm high and 70 mm across at the assembled pack, with the shoulder at about 74 mm. Broad curved faces and vertical panel lines give the compact jar a distinctive presentation while keeping honey colour visible.</p><p>The source lists a maximum label reference of approximately 55 mm high by 34 mm long. Because the panel is curved, confirm the usable area, label stock, corner radius, seam allowance, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Gold 57 mm GZ-75 Screw Lid</h3><p>The gold PP GZ-75 lid is approximately 60 mm in outside diameter and 16 mm high. The source records a 57 mm finish reference and neck inner / outer diameter values of 59 / 60 mm. Confirm the approved thread profile, application torque, opening torque and assembled fit with current bottle and lid samples.</p><p>Pressure-sensitive and foamed-foil liner routes are listed as alternatives. Pressure-sensitive liners are not recommended for liquid honey, edible oils or high-oil seasonings. Select and validate the liner, sealing process, leakage resistance and shelf-life performance with the intended contents before production.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 29 g and the PP lid approximately 6.5 g. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET jars from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 240 pieces per 71 × 48 × 31 cm carton. The source records a carton weight pair of 8 / 9.5 kg; confirm which value is gross and which is net before issuing shipping documents. Lid packing quantities and carton data should also be reconfirmed with the quotation.</p><p>Listed customisation routes include bottle or lid colours, labels, silk-screen printing, heat-transfer printing and shrink decoration. For a quote, include the intended contents, target net weight, liner route, quantity, decoration, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and sealing process so we can validate the complete AD-4 jar, gold lid and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ad4-additional-heading"><h2 id="ad4-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ad4-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ad4-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

import Link from "next/link";

const related = [
  {href:"/products/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/",image:"/assets/honey-gallery/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/full.webp",meta:"PET · 223 mL",title:"223 mL Round PET Honey Jar",text:"A rounded clear PET jar with a white 57-410 ribbed screw lid and liner options."},
] as const;

const info = [
  ["Part Number","AD-4"],["Water / Brimful Capacity","220 mL / 255 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Lid Material","Clear PET / gold PP"],
  ["Jar / Lid Weight","29 g ± 1 g / 6.5 g ± 0.5 g"],["Jar / Shoulder Height","94 mm / 74 mm"],["Assembled Height","Approximately 96 mm"],["Assembled Envelope","Approximately H96 × Ø70 mm; C57 finish reference"],
  ["Finish Reference","57 mm"],["Neck Inner / Outer Diameter","59 / 60 mm"],["Closure","Gold PP GZ-75 screw lid"],["Closure Envelope","Approximately H16 × Ø60 mm"],
  ["Liner Options","Pressure-sensitive or foamed-foil liners. Test one at a time"],["Label Reference","Maximum H55 × L34 mm; verify the usable panel and die line"],["Recommended Contents","Honey, sauces, compatible solid foods, granules and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack","240 jars"],["Jar Case Dimensions","71 × 48 × 31 cm"],["Jar Carton Weight","We’ll confirm gross and net weights before shipment"],
  ["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "220 mL water capacity with approximately 255 mL brimful capacity",
  "Clear PET body presents honey colour and fill level",
  "Compact rounded profile creates a distinctive premium shelf silhouette",
  "Wide 57 mm finish supports filling access and spoonable or solid contents",
  "Gold low-profile lid gives the jar a premium retail presentation",
  "We pair the AD-4 jar with a GZ-75 screw lid",
  "Pressure-sensitive or foamed-foil liner options can be evaluated by application",
  "Bottle colour, lid colour, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetHoneyJar220GoldScrewLidDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ad4-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="AD-4 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ad4-specifications-heading">Product Specifications</h2><p>We measure the 220 mL capacity of AD-4 with water. Filled to the brim, the jar holds about 255 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Rounded Jar and Label Area</h3><p>With the lid fitted, the jar measures about 94 mm high and 70 mm across. The shoulder sits about 74 mm above the base.</p><p>Use 34 mm wide by 55 mm high as a starting point for your label. We’ll check your artwork against the shape of the jar before printing.</p></section>
      <section><h3>Gold 57 mm GZ-75 Screw Lid</h3><p>The gold PP GZ-75 lid is approximately 60 mm in outside diameter and 16 mm high. We’ll check the 57 mm thread and the fit of the lid on a sample.</p><p>We can help you test a foam-backed foil liner with your honey. Check the seal and opening torque on a sample. A pressure-sensitive liner is also an option for suitable dry products. We do not recommend pressure-sensitive liners for liquids such as honey, edible oils or seasonings with a high oil content.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 29 g and the PP lid approximately 6.5 g. Do not hot-fill this jar. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 240 jars per carton. We’ll confirm gross and net carton weights for your shipment. We’ll include lid quantities and packing details in your quote.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number AD-4, your target fill weight, quantity and destination. Tell us how you seal your jars so we can recommend a suitable liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ad4-additional-heading"><h2 id="ad4-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ad4-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ad4-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

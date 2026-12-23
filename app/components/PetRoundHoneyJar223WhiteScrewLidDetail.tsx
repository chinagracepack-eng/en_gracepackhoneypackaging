import Link from "next/link";

const related=[
  {href:"/products/180ml-pet-honey-jar-tamper-evident-cap/",image:"/assets/honey-gallery/180ml-pet-honey-jar-tamper-evident-cap/full.webp",meta:"PET · 180 mL",title:"180 mL PET Honey Jar",text:"A compact clear PET jar with a tamper-evident closure and wider filling opening."},
  {href:"/products/78ml-clear-pet-mini-honey-jar-clamp-lid/",image:"/assets/honey-gallery/78ml-clear-pet-mini-honey-jar-clamp-lid/full.webp",meta:"PET · 78 mL",title:"78 mL PET Mini Honey Jar",text:"A small clear PET jar with a transparent clamp lid for samples and gift packs."},
  {href:"/products/250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap/",image:"/assets/honey-gallery/250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap/full.webp",meta:"PET · 250 mL",title:"250 mL PET Honey Bear Bottle",text:"A character-shaped retail bottle with a yellow flip-top dispensing cap."},
  {href:"/products/247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap/",image:"/assets/honey-gallery/247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap/full.webp",meta:"PET · 247 mL",title:"247 mL Inverted PET Honey Bottle",text:"A compact cap-down alternative with a silicone valve for convenient dispensing."},
] as const;

const info=[
  ["Part Number","A42-1"],["Water / Brimful Capacity","223 mL / 271 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Lid Material","Clear PET / white PP"],
  ["Jar / Lid Weight","22.2 g ± 1 g / 7.18 g ± 0.05 g"],["Jar / Shoulder Height","84.35 mm / 63 mm"],["Assembled Height","Approximately 86.5 mm"],["Assembled Envelope","Approximately H86.5 × W82 × D62 mm; C57 reference"],
  ["Neck Finish","57-410"],["Neck Inner / Outer Diameter","58.6 / 60.6 mm"],["Closure","White PP ribbed screw lid"],["Closure Envelope","Approximately H18.4 × Ø60.6 mm"],
  ["Liner Options","Paperboard foil, pressure-sensitive or foamed foil; choose one for testing"],["Label Reference","Approximately Ø40 mm round label; verify the usable panel"],["Recommended Contents","Honey and compatible solid foods"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack","200 jars"],["Jar Case Dimensions","51 × 42.5 × 45 cm"],["Jar Carton Gross / Net","6 / 4.5 kg"],
  ["Lid Case Pack","1,683 lids"],["Lid Case Dimensions","71 × 49 × 31.5 cm"],["Lid Carton Weight","12.08 kg net; reconfirm gross weight"],["Reference MOQ","5,000 sets"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits=["223 mL water capacity with approximately 271 mL brimful capacity","Clear PET body provides strong honey visibility with lower weight than glass","Rounded profile and circular front panel create a distinctive presentation","Wide 57-410 finish supports easier filling and spoonable-product access","White ribbed PP lid improves grip during opening and closing","Ask us to help you choose a liner","Jar and lid colours plus labels, silk screen and heat transfer"] as const;

export default function PetRoundHoneyJar223WhiteScrewLidDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="a421-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="A42-1 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="a421-specifications-heading">Product Specifications</h2><p>We measure the 223 mL capacity of A42-1 with water. Filled to the brim, the jar holds about 271 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Rounded Clear PET Jar and Label Area</h3><p>The jar is approximately 84.35 mm high and 63 mm to the shoulder. With the cap fitted, the jar is approximately 86.5 mm high with an overall width of about 82 mm and depth of about 62 mm. Its clear rounded body frames a circular front panel for a compact label or printed graphic.</p><p>Use 40 mm in diameter as a starting point for your label. We’ll check your artwork against the shape of the jar before printing.</p></section>
      <section><h3>White 57-410 Ribbed Screw Lid</h3><p>The white PP lid is approximately 60.6 mm in outside diameter and 18.4 mm high. The ribs give you a better grip when opening the jar.</p><p>Choose a liner to suit your sealing equipment. Options include paperboard-backed foil, foam-backed foil and pressure-sensitive liners. We do not recommend pressure-sensitive liners for liquids such as honey, edible oils or seasonings with a high oil content.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 22.2 g and the PP lid approximately 7.18 g. Do not hot-fill this jar. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 200 jars per carton and 1,683 lids per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number A42-1, your target fill weight, quantity and destination. Tell us how you seal your jars so we can recommend a suitable liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Selection</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="a421-additional-heading"><h2 id="a421-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="a421-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="a421-related-heading">Related Honey Jars and Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

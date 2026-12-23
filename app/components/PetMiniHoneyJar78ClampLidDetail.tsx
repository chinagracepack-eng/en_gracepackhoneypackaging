import Link from "next/link";

const related=[
  {href:"/products/45ml-pet-mini-honey-bear-bottle-yellow-screw-cap/",image:"/assets/honey-gallery/45ml-pet-mini-honey-bear-bottle-yellow-screw-cap/full.webp",meta:"PET · 45 mL",title:"45 mL PET Mini Honey Bear Bottle",text:"A compact clear PET bear bottle with a yellow screw cap for small honey portions and samples."},
  {href:"/products/180ml-pet-honey-jar-tamper-evident-cap/",image:"/assets/honey-gallery/180ml-pet-honey-jar-tamper-evident-cap/full.webp",meta:"PET · 180 mL",title:"180 mL PET Honey Jar",text:"A clear PET honey jar with a tamper-evident closure and a wider filling opening."},
  {href:"/products/247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap/",image:"/assets/honey-gallery/247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap/full.webp",meta:"PET · 247 mL",title:"247 mL Inverted PET Honey Bottle",text:"A compact cap-down bottle with a silicone valve for convenient retail dispensing."},
  {href:"/products/250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap/",image:"/assets/honey-gallery/250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap/full.webp",meta:"PET · 250 mL",title:"250 mL PET Honey Bear Bottle",text:"A character-shaped clear PET pack with a yellow flip-top cap for retail honey."},
] as const;

const info=[
  ["Part Number","YGS-SPP1642"],["Water / Brimful Capacity","78 mL / 99 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Lid Material","Clear PET / transparent PET with metal wire bail"],
  ["Bottle Weight","66 g ± 1 g"],["Jar / Shoulder Height","92.6 mm / 80.6 mm"],["Assembled Height","Approximately 92.4 mm"],["Assembled Envelope","Approximately H92.4 × D45 × C45 mm"],
  ["Finish Reference","45 mm"],["Neck Inner / Outer Diameter","27.3 / 45.5 mm"],["Closure","Dedicated transparent swing-top clamp lid with metal wire bail"],["Closure Size Reference","Approximately 16.25 × 45.5 mm"],
  ["Separate Liner","Confirm with us before ordering"],["Label Reference","Up to L130 × H50 mm; verify usable wrap and hardware clearance"],["Recommended Contents","Honey, granules, powders and compatible dry or viscous foods"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Case Pack","288 sets"],["Case Dimensions","58 × 32 × 36 cm"],["Carton Gross / Net","20.5 / 19 kg"],
  ["Reference MOQ","Confirm with quotation"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits=["Compact 78 mL water capacity for samples, gifts and portion packs","Clear PET body provides high product visibility without the weight of glass","Transparent swing-top clamp lid creates a distinctive presentation","Metal wire bail keeps the dedicated lid attached during opening and closing","99 mL brimful capacity provides a clear fill-development reference","Ask us to confirm whether you need a separate liner","Labels, silk-screen printing and heat-transfer printing"] as const;

export default function PetMiniHoneyJar78ClampLidDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="spp1642-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1642 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="spp1642-specifications-heading">Product Specifications</h2><p>We measure the 78 mL capacity of YGS-SPP1642 with water. Filled to the brim, the jar holds about 99 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Clear PET Jar and Decoration Area</h3><p>The clear PET jar is approximately 92.6 mm high, 80.6 mm to the shoulder and 45 mm in diameter. The assembled height is approximately 92.4 mm. Its compact cylindrical profile makes the product easy to merchandise in tasting sets, hospitality portions and small-format gift packs.</p><p>Use 130 × 50 mm as a starting point for your label. Leave space for the wire bail when you position the label.</p></section>
      <section><h3>Transparent Swing-Top Clamp Lid</h3><p>The clear PET lid measures about 16.25 × 45.5 mm and fits the 45 mm neck. A metal wire bail secures the lid.</p><p>Open and close the clamp on a filled jar to check how much force it takes. Check for leaks and let us know if you need a separate liner.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 66 g with a ±1 g tolerance. Do not hot-fill this jar. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 288 complete sets per carton. We’ll confirm protection for the wire clasps and pallet arrangements for your order.</p><p>Ask us about labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP1642, your target fill weight, quantity and destination. Include any artwork you’d like us to check.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Closure Validation</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="spp1642-additional-heading"><h2 id="spp1642-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="spp1642-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp1642-related-heading">Related Mini Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

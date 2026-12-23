import Link from "next/link";

const related=[
  {href:"/products/730ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/730ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 730 mL",title:"730 mL PET Honey Squeeze Bottle",text:"A similar-capacity upright bottle with a conventional flip-top cap."},
  {href:"/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",image:"/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",meta:"PET · 320 mL",title:"320 mL Inverted PET Honey Bottle",text:"A smaller inverted format with a silicone valve closure."},
  {href:"/products/oval-inverted-honey-bottle/",image:"/assets/honey-gallery/oval-inverted-honey-bottle/full.webp",meta:"PET · 360 mL",title:"360 mL Oval Inverted Honey Bottle",text:"An oval cap-down alternative with a matched supporting closure."},
  {href:"/products/490ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/490ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 490 mL",title:"490 mL PET Honey Squeeze Bottle",text:"A mid-size bottle with a matched flip-top dispensing cap."},
] as const;

const info=[
  ["Part Number","G-107"],["Water Capacity","729 mL"],["Brimful Capacity","744 mL"],["Reference Honey Fill","Approximately 1 kg; confirm with the actual honey and fill level"],
  ["Container Style","Ribbed inverted squeeze bottle"],["Bottle Colour","Clear"],["Bottle / Closure Material","PET / orange-red PP"],["Bottle / Closure Weight","47 g ± 1 g / 19 g ± 1 g"],
  ["Neck Finish","42 mm reference; confirm fit on a sample"],["Neck Inner Diameter / Cap Width","Approx. 36 mm / 96 mm. We’ll confirm the dimensions on a sample."],["Bottle / Shoulder Height","186 mm / 169 mm"],["Assembled Height","194 mm"],
  ["Assembled Profile","Approximately 105 mm wide × 194 mm high"],["Closure Dimensions","Approximately 96 mm wide × 36 mm high"],["Closure","Orange-red PP stand-up flip-top cap"],
  ["Liner","Ask us to confirm liner requirements"],["Label Reference","Single contoured panel; approx. 13 cm high with 4.5 / 7 / 6.5 cm width references"],["Recommended Contents","Honey and other compatible high-viscosity liquids"],
  ["Recommended Filling Temperature","Below 60°C / 140°F"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle / Cap Case Pack","126 bottles / 500 caps"],
  ["Bottle / Cap Case Dimensions","74 × 57 × 40 cm / 70 × 47.5 × 28 cm"],["Bottle / Cap Carton Gross / Net","7.2 / 6 kg; 11 / 9.5 kg"],
  ["Reference Container Loading","20GP: 17,640 sets; 40HQ: 44,100 sets"],["Reference MOQ","5,000 matched sets"],["Sample Lead Time","Approximately 7–15 days if samples are in stock"],
] as const;
const benefits=["729 mL water capacity for approximately 1 kg of honey","Clear PET presents honey colour and fill level","Ribbed walls and honeycomb-textured base create a distinctive cap-down silhouette","Wide stand-up closure supports stable inverted display","Hinged outlet cover keeps the dispensing area protected between uses","Ask us to confirm liner requirements","Custom colours, labels and printing","We can help you plan carton quantities and shipping"] as const;
const quote=["Target net weight, product type and expected viscosity","Required quantity and delivery schedule","Filling temperature and production-line details","Outlet flow, closure retention and leak-resistance requirements","Destination port"] as const;

export default function PetInvertedHoneyBottle729RestrictedDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="g107-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="G-107 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="g107-specifications-heading">Product Specifications</h2><p>We measure the 729 mL capacity of G-107 with water. The bottle holds about 744 mL when filled to the brim.</p><p>Allow about 1 kg of honey per bottle. To confirm the net weight, fill a sample at your usual temperature and leave the same space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ribbed Inverted Retail Format</h3><p>The bottle is approximately 186 mm high, 169 mm to the shoulder and 194 mm high with the closure fitted. With the cap fitted, the bottle is approximately 105 mm wide. Ribbed sides and a honeycomb-textured lower panel create a distinctive cap-down retail silhouette.</p><p>The curved label panel is about 13 cm high, with widths of about 4.5, 7 and 6.5 cm along its outline. We’ll check the shape on a sample before you print.</p></section>
      <section><h3>Wide Orange-Red Stand-Up Flip-Top Cap</h3><p>The PP closure is approximately 96 mm wide and 36 mm high. The hinged lid covers the outlet when the bottle stands cap-down.</p><p>The cap is 96 mm wide at its base. We’ll check the 42 mm neck finish and the fit of the complete cap on a sample. Please tell us if you need a liner.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 47 g and the PP closure approximately 19 g.</p><p>Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Store empty bottles away from direct sunlight and avoid prolonged exposure to temperatures above 35°C (95°F).</p></section>
      <section><h3>Decoration and Export Planning</h3><p>We can discuss custom colours, labels, screen printing, heat transfers and shrink sleeves.</p><p>We pack 126 bottles per carton and 500 caps per separate carton. We’ll confirm carton weights and container loads for your shipment.</p><p>For a quote, please send us the following details.</p><ul>{quote.map(x=><li key={x}>{x}</li>)}</ul></section>
      <div className="a71-detail-cta" id="ordering"><p>Tell us your target fill weight, order quantity and delivery destination. We’ll confirm pricing and sample lead times for your order.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Closure Performance</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="g107-additional-heading"><h2 id="g107-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="g107-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g107-related-heading">Related Products</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

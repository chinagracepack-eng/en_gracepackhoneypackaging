import Link from "next/link";

const relatedProducts = [
  {href:"/products/290ml-pet-honey-squeeze-bottle-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/290ml-pet-honey-squeeze-bottle-silicone-valve-flip-top-cap/full.webp",meta:"PET · 290 mL",title:"290 mL PET Honey Squeeze Bottle",text:"A slim alternative with a silicone-valve flip-top closure."},
  {href:"/products/230ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/230ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 230 mL",title:"230 mL PET Honey Squeeze Bottle",text:"A compact upright pack with a yellow flip-top cap."},
  {href:"/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 365 mL",title:"365 mL PET Honey Squeeze Bottle",text:"A larger rounded format with a hinged dispensing cap."},
  {href:"/products/pointed-nozzle-honey-caps/",image:"/assets/honey-gallery/pointed-nozzle-honey-caps/full.webp",meta:"PP · Nozzle caps",title:"Pointed Nozzle Honey Caps",text:"Compare tapered dispensing caps for compatible honey bottles."},
] as const;

const info = [
  ["Part Number","YGS-SPP0819"],["Water Capacity","300 mL"],["Brimful Capacity","310 mL"],["Reference Honey Fill","Approximately 420 g; confirm with the actual honey and fill level"],
  ["Container Style","Tall cylindrical honey squeeze bottle"],["Bottle Colour","Clear"],["Bottle / Closure Material","PET / PP"],["Bottle / Closure Weight","25 g ± 1 g / 17 g ± 0.5 g"],
  ["Neck Finish","38-400"],["Neck Inner / Outer Diameter","38 mm / 51 mm"],["Bottle / Shoulder Height","126 mm / 112 mm"],["Assembled Height","159 mm"],
  ["Assembled Profile","Approximately 61 mm diameter × 159 mm high"],["Closure Dimensions","Approximately 61 mm diameter × 51 mm high"],["Closure","Pointed nozzle with removable protective cover; white standard, black option available"],
  ["Liner","Ask us to check the seal and liner requirements"],["Maximum Label Reference","Approximately 185 mm wide × 99 mm high; verify the final die line"],["Recommended Contents","Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature","Below 60°C / 140°F"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle / Cap Case Pack","297 bottles / 700 caps"],
  ["Bottle / Cap Case Dimensions","71.5 × 49.5 × 38.5 cm / 63.5 × 43.5 × 28 cm"],["Carton Weights","We’ll confirm gross and net weights before calculating freight."],
  ["Reference Container Loading","20GP: 46,000 sets; 40HQ: 111,000 sets"],["Minimum Order Quantity","5,000 matched sets"],["Sample Lead Time","Approximately 3 days for an available current sample"],
] as const;

const benefits=["300 mL water capacity for approximately 420 g of honey","Clear PET body presents honey colour and fill level","Tall cylindrical profile provides a generous wraparound label area","Covered nozzle supports targeted dispensing and hygienic storage","38-400 bottle finish is coordinated with the complete PP closure","Compact 159 mm assembled height suits retail and food-service packs","Bottle or cap colours, labels, printing and shrink sleeves available on request","We can help you plan carton quantities and shipping"] as const;
const quote=["Target net weight, honey type and expected viscosity","Required quantity and delivery schedule","Filling temperature and production-line details","Nozzle opening, cover colour and sealing requirements","Label, printing or shrink-sleeve artwork","Destination port and delivery requirements"] as const;

export default function PetHoneySqueezeBottle300NozzleDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="spp0819-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP0819 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="spp0819-specifications-heading">Product Specifications</h2><p>We measure the 300 mL capacity of YGS-SPP0819 with water. The bottle holds about 310 mL when filled to the brim.</p><p>Allow about 420 g of honey per bottle. To confirm the net weight, fill a sample at your usual temperature and leave the same space under the cap as you would in production.</p><p>Test the nozzle with your honey to see whether the stream is fine enough for your product.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Tall Cylindrical Retail Profile</h3><p>The bottle is approximately 126 mm high, 112 mm to the shoulder and 159 mm high with the closure fitted. Its assembled diameter is approximately 61 mm, creating a compact footprint with a straight label panel.</p><p>Allow up to about 185 × 99 mm for a wraparound label. We can check the overlap and barcode position on a sample.</p></section>
      <section><h3>Covered Pointed-Nozzle Closure</h3><p>The PP closure is approximately 61 mm in diameter and 51 mm high. We offer white as standard. Ask us about a black cap if you prefer.</p><p>Try the removable cover after dispensing and check for leaks. If you need a separate liner, tell us about your sealing equipment.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 25 g and the complete PP closure approximately 17 g.</p><p>Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Store empty bottles away from direct sunlight and avoid prolonged exposure to temperatures above 35°C (95°F).</p></section>
      <section><h3>Decoration and Export Planning</h3><p>Ask us about custom bottle and cap colours, labels and screen printing. We can also discuss shrink sleeves.</p><p>We pack 297 bottles per carton and 700 caps per separate carton. We’ll confirm carton weights and container loads for your shipment.</p><p>Please include these details when you request a quote.</p><ul>{quote.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Test a Sample with Your Honey</h3><p>Fill a sample with your honey and check the net weight, cap fit and seal. After storage and transport, check for leaks and make sure the label stays in place.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Ask us for a sample of YGS-SPP0819. Tell us how you want the honey to pour so we can help you assess the nozzle.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss the Nozzle Closure</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="spp0819-additional-heading"><h2 id="spp0819-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="spp0819-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp0819-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

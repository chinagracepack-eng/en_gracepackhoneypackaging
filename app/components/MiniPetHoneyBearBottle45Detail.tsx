import Link from "next/link";

const related=[
  {href:"/products/160ml-pet-honey-bear-bottle-flip-top-cap/",image:"/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",meta:"PET · 160 mL",title:"160 mL PET Honey Bear Bottle",text:"A larger bear-shaped bottle with a hinged dispensing cap."},
  {href:"/products/250ml-pet-honey-bear-bottle-flip-top-cap/",image:"/assets/honey-gallery/250ml-pet-honey-bear-bottle-flip-top-cap/full.webp",meta:"PET · 250 mL",title:"250 mL PET Honey Bear Bottle",text:"A retail-size bear bottle for larger honey fills."},
] as const;

const info=[
  ["Part Number","YGS-SPP1651"],["Water Capacity","45 mL"],["Brimful Capacity","50 mL"],["Reference Honey Fill","Approximately 60 g; confirm with the actual honey and fill level"],
  ["Container Style","Mini molded honey bear bottle"],["Bottle Colour","Clear"],["Bottle / Closure Material","PET / PP"],["Bottle / Closure Weight","11 g ± 1 g / 2 g ± 0.5 g"],
  ["Neck Finish","24-410; confirm the complete finish with a sample"],["Neck Inner / Outer Diameter","24 mm / 27 mm"],["Bottle / Shoulder Height","76 mm / 59 mm"],["Assembled Height","77 mm"],
  ["Assembled Profile","Approximately 42 mm maximum width × 77 mm high"],["Closure Dimensions","Approximately 27 mm diameter × 17 mm high"],["Closure","PP screw cap; product image shows yellow, white and black options available"],
  ["Liner","We’ll confirm the liner material and dimensions with you"],["Maximum Label Reference","Approximately 18 mm wide × 24 mm high; verify the final die line"],["Recommended Contents","Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature","Below 60°C / 140°F"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle / Cap Case Pack","1,500 bottles / 10,000 caps"],
  ["Bottle / Cap Case Dimensions","61 × 49 × 51 cm / 61 × 49 × 51 cm"],["Carton Weights","We’ll confirm gross and net weights before calculating freight."],
  ["Reference Container Loading","20GP: 230,000 sets; 40HQ: 550,000 sets"],["Minimum Order Quantity","5,000 matched sets"],["Sample Lead Time","Approximately 3 days for an available current sample"],
] as const;
const benefits=["45 mL water capacity for approximately 60 g of honey","Clear PET presents the honey colour and molded bear details","Compact character shape suits gifts, samples, events and hospitality","Yellow PP screw cap provides a simple reclosable format","Small 77 mm assembled height supports portion-size packs","We can recommend a liner for your filling process","Bottle or cap colours, labels and printing available on request","We can help you plan carton quantities and shipping"] as const;
const quote=["Target net weight, honey type and expected viscosity","Required quantity and delivery schedule","Filling temperature and production-line details","Cap colour, liner material and sealing requirements","Label or printing artwork","Destination port and delivery requirements"] as const;

export default function MiniPetHoneyBearBottle45Detail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="spp1651-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1651 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="spp1651-specifications-heading">Product Specifications</h2><p>We measure the 45 mL capacity of YGS-SPP1651 with water. The bottle holds about 50 mL when filled to the brim.</p><p>Allow about 60 g of honey per bottle. To confirm the net weight, fill a sample at your usual temperature and leave the same space under the cap as you would in production.</p><p>We’ll help you select a liner for your filling and sealing process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Mini Bear Format</h3><p>The bottle is approximately 76 mm high, 59 mm to the shoulder and 77 mm high with the closure fitted. Its maximum body width is approximately 42 mm, providing a compact footprint while keeping the molded bear face and body clearly visible.</p><p>The front panel fits a small label up to about 18 × 24 mm. We can check your design on the curved surface before printing.</p></section>
      <section><h3>Screw Cap and Liner Options</h3><p>The yellow PP screw cap shown measures approximately 27 mm in diameter and 17 mm high. Ask us about white or black caps. We’ll check the 24-410 fit on a sample.</p><p>Tell us how you seal your bottles. We’ll confirm the liner material and size before you test the screw cap with your honey.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 11 g and the PP closure approximately 2 g.</p><p>Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Store empty bottles away from direct sunlight and avoid prolonged exposure to temperatures above 35°C (95°F).</p></section>
      <section><h3>Decoration and Export Planning</h3><p>Ask us about custom bottle and cap colours, labels and screen printing.</p><p>We pack 1,500 bottles per carton and 10,000 caps per separate carton. We’ll confirm carton weights and container loads for your shipment.</p><p>Please include these details when you request a quote.</p><ul>{quote.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Test a Sample with Your Honey</h3><p>Fill a sample with your honey and check the net weight, cap fit and seal. After storage and transport, check for leaks and make sure the label stays in place.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Ask us for a sample of YGS-SPP1651. Tell us whether you’re planning a gift set, a tasting or individual portions.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="spp1651-additional-heading"><h2 id="spp1651-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="spp1651-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp1651-related-heading">Related Products</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

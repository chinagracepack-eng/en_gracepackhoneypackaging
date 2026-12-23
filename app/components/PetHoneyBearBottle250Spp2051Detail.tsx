import Link from "next/link";

const related=[
  {href:"/products/250ml-pet-honey-bear-bottle-flip-top-cap/",image:"/assets/honey-gallery/250ml-pet-honey-bear-bottle-flip-top-cap/full.webp",meta:"PET · 250 mL",title:"G-111 250 mL PET Honey Bear Bottle",text:"Compare another 250 mL bear profile with a 37-400 cap."},
  {href:"/products/160ml-pet-honey-bear-bottle-flip-top-cap/",image:"/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",meta:"PET · 160 mL",title:"160 mL PET Honey Bear Bottle",text:"A smaller bear-shaped bottle with a yellow dispensing cap."},
  {href:"/products/45ml-pet-mini-honey-bear-bottle-yellow-screw-cap/",image:"/assets/honey-gallery/45ml-pet-mini-honey-bear-bottle-yellow-screw-cap/full.webp",meta:"PET · 45 mL",title:"45 mL Mini Honey Bear Bottle",text:"A miniature bear bottle for samples, gifts and hospitality."},
] as const;

const info=[
  ["Part Number","YGS-SPP2051"],["Water Capacity","250 mL"],["Brimful Capacity","260 mL"],["Reference Honey Fill","Approximately 350 g; confirm with the actual honey and fill level"],
  ["Container Style","Molded honey bear bottle"],["Bottle Colour","Clear"],["Bottle / Closure Material","PET / PP"],["Bottle / Closure Weight","22 g ± 1 g / 6 g ± 0.5 g"],
  ["Neck Finish","38-400"],["Neck Inner / Outer Diameter","38 mm / 40 mm"],["Bottle / Shoulder Height","135 mm / 120 mm"],["Assembled Height","145 mm"],
  ["Assembled Profile","Approximately 62 mm maximum width × 145 mm high"],["Closure Dimensions","Approximately 40 mm diameter × 21 mm high"],["Closure","Yellow PP hinged flip-top cap; black and white options available"],
  ["Liner","37 mm foamed aluminium induction liner"],["Maximum Label Reference","Approximately 30 mm wide × 45 mm high; verify the final die line"],["Recommended Contents","Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature","Below 60°C / 140°F"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle / Cap Case Pack","336 bottles / 1,200 caps"],
  ["Bottle / Cap Case Dimensions","77 × 48 × 42.5 cm / 50 × 40 × 30 cm"],["Carton Weights","We’ll confirm gross and net weights before calculating freight."],
  ["Reference Container Loading","20GP: 52,000 sets; 40HQ: 124,000 sets"],["Minimum Order Quantity","5,000 matched sets"],["Sample Lead Time","Approximately 3 days for an available current sample"],
] as const;
const benefits=["250 mL water capacity for approximately 350 g of honey","Clear PET presents the honey colour and molded bear details","Character-shaped body supports retail, gift and speciality honey packs","Yellow PP flip-top cap supports controlled dispensing and reclosure","38-400 neck is paired with a 37 mm induction liner","Bottle or cap colours, labels and printing available on request","Compact 145 mm assembled height suits shelf and gift-pack presentation","We can help you plan carton quantities and shipping"] as const;
const quote=["Target net weight, honey type and expected viscosity","Required quantity and delivery schedule","Filling temperature and induction-sealing process","Cap colour, outlet performance and liner requirements","Label or printing artwork","Destination port and delivery requirements"] as const;

export default function PetHoneyBearBottle250Spp2051Detail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="spp2051-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2051 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="spp2051-specifications-heading">Product Specifications</h2><p>We measure the 250 mL capacity of YGS-SPP2051 with water. The bottle holds about 260 mL when filled to the brim.</p><p>Allow about 350 g of honey per bottle. To confirm the net weight, fill a sample at your usual temperature and leave the same space under the cap as you would in production.</p><p>Try the bottle on your filling line to check the cap fit and induction seal.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Bear-Shaped Retail Format</h3><p>The bottle is approximately 135 mm high, 120 mm to the shoulder and 145 mm high with the closure fitted. Its maximum body width is approximately 62 mm, giving the bear profile a clear shelf presence while retaining a compact footprint.</p><p>Allow up to about 30 × 45 mm for the front label. Send us your artwork so we can check that the edges clear the moulded paws.</p></section>
      <section><h3>Flip-Top Cap and Induction Liner</h3><p>The yellow PP hinged flip-top cap shown measures approximately 40 mm in diameter and 21 mm high. We can also supply black or white caps for the 38-400 neck.</p><p>We pair the cap with a 37 mm foam-backed aluminium induction liner. Check the seal with your equipment and test a filled bottle for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 22 g and the PP closure approximately 6 g.</p><p>Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Store empty bottles away from direct sunlight and avoid prolonged exposure to temperatures above 35°C (95°F).</p></section>
      <section><h3>Decoration and Export Planning</h3><p>Ask us about custom bottle and cap colours, labels and screen printing.</p><p>We pack 336 bottles per carton and 1,200 caps per separate carton. We’ll confirm carton weights and container loads for your shipment.</p><p>Please include these details when you request a quote.</p><ul>{quote.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Test a Sample with Your Honey</h3><p>Fill a sample with your honey and check the net weight, cap fit and seal. After storage and transport, check for leaks and make sure the label stays in place.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Ask us for a sample of YGS-SPP2051. Include your artwork if you’d like us to check the front label.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="spp2051-additional-heading"><h2 id="spp2051-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="spp2051-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp2051-related-heading">Related Products</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

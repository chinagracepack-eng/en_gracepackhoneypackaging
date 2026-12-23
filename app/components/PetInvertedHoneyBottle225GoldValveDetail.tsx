import Link from "next/link";

const related = [
  {href:"/products/247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap/",image:"/assets/honey-gallery/247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap/full.webp",meta:"PET · 247 mL",title:"247 mL Inverted Honey Bottle",text:"A compact clear PET cap-down bottle with a deep-gold silicone-valve stand-up cap."},
  {href:"/products/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 225 mL",title:"225 mL Honey Squeeze Bottle",text:"A slim upright bottle with a protected dual-colour silicone-valve dispensing cap."},
  {href:"/products/250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 250 mL",title:"250 mL Honey Squeeze Bottle",text:"A similar-capacity upright bottle with a transparent dual-colour silicone-valve closure."},
] as const;

const info = [
  ["Part Number","YGS-SPP1229"],["Water / Brimful Capacity","224.6 mL / 230 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","20 g ± 1 g / 8.1 g ± 1 g"],["Bottle / Shoulder Height","138.37 mm / 126 mm"],["Assembled Height","Approximately 143.7 mm"],["Assembled Envelope","Approximately H143.7 × W72.3 × D41.5 mm; confirm C28 reference"],
  ["Neck Finish","28 mm. We check the fit with the cap and valve"],["Neck Inner Diameter / Cap Width","26.6 / 67.7 mm; confirm against the approved drawing and sample"],["Closure","Deep-gold PP stand-up cap with silicone dispensing valve"],["Closure Envelope","Approximately H29.6 × W67.7 mm"],
  ["Other Cap Colours","Black, yellow or white; confirm availability"],["Separate Liner","Ask us to confirm liner requirements"],["Maximum Label Size","Approximately 58 × 95 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","432 bottles / 71 × 51 × 43 cm / 10 / 9 kg gross / net"],["Closure Case Pack / Carton","990 closures / 41 × 41 × 42 cm / 9 / 8 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits = [
  "Compact cap-down format keeps honey close to the dispensing valve",
  "224.6 mL water capacity with approximately 230 mL brimful capacity",
  "Clear PET body presents honey colour and remaining fill level",
  "Deep-gold stand-up cap gives the pack a premium retail appearance",
  "Silicone valve supports controlled flow and cleaner cut-off when matched to the honey viscosity",
  "Front panel supports labels up to 58 × 95 mm",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetInvertedHoneyBottle225GoldValveDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1229-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1229 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1229-specifications-heading">Product Specifications</h2><p>We call this our 225 mL bottle. Model YGS-SPP1229 holds 224.6 mL of water at the nominal fill level and about 230 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Curved Cap-Down Bottle and Label Area</h3><p>The clear PET bottle is approximately 138.37 mm high and 126 mm to the shoulder. With the cap fitted, the bottle is approximately 143.7 mm high, 72.3 mm wide and 41.5 mm deep.</p><p>Allow up to about 58 × 95 mm for your label. Send us your artwork so we can check the orientation with the cap at the bottom.</p></section>
      <section><h3>Deep-Gold Stand-Up Cap and Silicone Valve</h3><p>The deep-gold PP closure is designed to support the pack cap-down and incorporates a silicone dispensing valve. The closure is approximately 29.6 mm high and 67.7 mm wide. For black, yellow or white caps, ask us to confirm material availability and minimum quantities.</p><p>The neck finish is 28 mm. The 67.7 mm width includes the wide stand-up cap. We’ll check the neck, cap and valve together before you set up your filling line.</p><p>Ask us to confirm whether you need a separate liner. Test a filled sample cap-down for stability and leaks, then check how securely the cap stays in place as you squeeze.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 20 g and the PP closure approximately 8.1 g. This bottle is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 432 bottles per carton and 990 caps per separate carton. See the table below for carton dimensions and weights.</p><p>Ask us about labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP1229, your target honey weight, order quantity and destination. Tell us how thick your honey is so we can discuss the valve.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Performance</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1229-additional-heading"><h2 id="ygsspp1229-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1229-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1229-related-heading">Related Inverted Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

import Link from "next/link";

const related = [
  {href:"/products/ribbed-honey-squeeze-bottle-180ml/",image:"/assets/honey-gallery/ribbed-honey-squeeze-bottle-180ml/full.webp",meta:"PET · 183 mL",title:"183 mL PET Honey Squeeze Bottle",text:"A ribbed clear PET bottle with a yellow 31-400 silicone-valve flip-top cap."},
  {href:"/products/91ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/91ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/full.webp",meta:"PET · 91 mL",title:"91 mL PET Honey Squeeze Bottle",text:"A compact clear PET bottle with a protected yellow silicone-valve flip-top closure."},
  {href:"/products/250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 250 mL",title:"250 mL PET Honey Squeeze Bottle",text:"A clear PET squeeze bottle with a dual-colour silicone-valve dispensing cap."},
] as const;

const info = [
  ["Part Number","GF-025"],["Water / Brimful Capacity","264 mL / 269 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / yellow PP"],
  ["Bottle / Cap Weight","24.8 g ± 1 g / 4.5 g ± 0.5 g"],["Bottle / Shoulder Height","160.8 mm / 148 mm"],["Assembled Height","Approximately 172.4 mm"],["Assembled Envelope","Approximately H172.4 × W79.1 × F40.2 mm; C31 finish reference"],
  ["Neck Finish","31-400"],["Recorded Neck Inner / Outer Diameter","31.1 / 33.4 mm"],["Closure","Yellow PP flip-top cap with silicone dispensing valve"],["Closure Envelope","Approximately H20 × D33.4 mm"],
  ["Listed Liner","PET foamed-foil liner; confirm suitability for the intended contents"],["Label Reference","Irregular panel; final usable area and die line require sample approval"],["Recommended Contents","Honey, sauces and compatible high-viscosity liquids"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","330 bottles / 69 × 50 × 40 cm"],["Cap Case Pack / Carton","2,000 caps / 50 × 40 × 28 cm"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "264 mL water capacity with approximately 269 mL brimful capacity",
  "Silicone valve supports controlled dispensing and cleaner cut-off",
  "31-400 neck finish for the matched yellow flip-top closure",
  "Clear PET body presents honey colour and fill level",
  "Pear-shaped profile creates a distinctive grip and shelf silhouette",
  "Hinged overcap protects the dispensing outlet between uses",
  "Bottle or cap colours, labels, silk screen, heat transfer and shrink decoration are listed options",
] as const;

export default function PetHoneySqueezeBottle264YellowSiliconeValveDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="gf025-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="GF-025 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="gf025-specifications-heading">Product Specifications</h2><p>Model GF-025 is a 264 mL clear PET honey squeeze bottle supplied with a yellow PP 31-400 flip-top cap, silicone dispensing valve and listed PET foamed-foil liner. The pear-shaped body combines a broad presentation panel with a narrow shoulder and controlled dispensing format for honey and compatible viscous sauces.</p><p>The stated 264 mL capacity is measured with water and brimful capacity is approximately 269 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Bottle Profile and Label Area</h3><p>The assembled pack is approximately 172.4 mm high, 79.1 mm wide and 40.2 mm deep. The bottle itself is approximately 160.8 mm high, with the shoulder at about 148 mm. Its broad lower body and tapered shoulder support hand control while giving the filled honey pack a distinctive retail silhouette.</p><p>The source identifies the label area as irregular rather than supplying a rectangular maximum size. Confirm the usable panel, curvature, label orientation, seam allowance, material, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Yellow Silicone-Valve Flip-Top Cap</h3><p>The matched yellow PP closure is approximately 20 mm high and 33.4 mm in outside diameter. It is listed for the 31-400 neck finish and includes a silicone dispensing valve. A PET foamed-foil liner route is also listed on the source card.</p><p>Confirm complete thread fit, cap application, hinge cycling, valve opening pressure, outlet flow, cut-off and filled-pack leakage with the intended honey viscosity and temperature before production. Confirm the selected liner is suitable for the product, filling method and storage orientation.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 24.8 g and the closure approximately 4.5 g. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 330 pieces per 69 × 50 × 40 cm carton. Reference cap packing is 2,000 pieces per 50 × 40 × 28 cm carton, recorded at approximately 9 kg net and 10.5 kg gross. Confirm final carton weights and packing method in the quotation.</p><p>Listed customisation routes include bottle or cap colours, labels, silk-screen printing, heat-transfer printing and shrink decoration. For a quote, include the intended contents, target net weight, quantity, decoration, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and dispensing requirements so we can validate the complete GF-025 bottle, valve cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="gf025-additional-heading"><h2 id="gf025-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="gf025-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="gf025-related-heading">Related Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}

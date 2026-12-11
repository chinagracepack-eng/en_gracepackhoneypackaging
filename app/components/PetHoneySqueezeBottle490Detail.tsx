import Link from "next/link";

const relatedProducts = [
  { href: "/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/", image: "/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp", meta: "PET · 365 mL", title: "365 mL PET Honey Squeeze Bottle", text: "A smaller rounded format with a yellow flip-top cap and induction liner." },
  { href: "/products/730ml-pet-honey-squeeze-bottle-flip-top-cap/", image: "/assets/honey-gallery/730ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp", meta: "PET · 730 mL", title: "730 mL PET Honey Squeeze Bottle", text: "A larger family-size format with the same convenient dispensing direction." },
  { href: "/products/230ml-pet-honey-squeeze-bottle-flip-top-cap/", image: "/assets/honey-gallery/230ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp", meta: "PET · 230 mL", title: "230 mL PET Honey Squeeze Bottle", text: "A compact upright pack for smaller reference honey fills." },
  { href: "/products/honey-bottle-360ml/", image: "/assets/honey-gallery/honey-bottle-360ml/full.webp", meta: "PET · 360 mL", title: "360 mL PET Honey Bottle", text: "A clear retail bottle for approximately 500 g reference honey fills." },
] as const;

const additionalInformation = [
  ["Part Number", "YGS-SPP0519"],
  ["Water Capacity", "490 mL"],
  ["Brimful Capacity", "500 mL"],
  ["Reference Honey Fill", "Approximately 700 g; confirm with the actual honey and fill level"],
  ["Container Style", "Rounded shoulder honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle / Closure Material", "PET / PP"],
  ["Bottle / Closure Weight", "42 g ± 1 g / 6 g ± 0.5 g"],
  ["Neck Finish", "38-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle / Shoulder Height", "145 mm / 130 mm"],
  ["Assembled Height", "157 mm"],
  ["Assembled Profile", "Approximately 61 mm depth × 88.6 mm maximum width × 157 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21 mm high"],
  ["Closure", "Hinged flip-top cap; yellow standard, black or white options recorded"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Maximum Label Reference", "Approximately 45 mm wide × 91 mm high; verify the final die line"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle / Cap Case Pack", "192 bottles / 1,200 caps"],
  ["Bottle / Cap Case Dimensions", "75 × 48 × 50 cm / 50 × 40 × 30 cm"],
  ["Recorded Packing Weights", "Bottle carton: 9.6 / 8.1 kg; cap carton: 8.7 / 7.2 kg — order shown in the source sheet must be reconfirmed"],
  ["Reference Container Loading", "20GP: 27,000 sets; 40HQ: 65,000 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "490 mL water capacity for approximately 700 g reference honey fills",
  "Clear PET body presents the honey colour and fill level",
  "Rounded shoulder profile provides grip and a broad front display panel",
  "Yellow hinged flip-top cap supports convenient reclosable dispensing",
  "38-400 neck is coordinated with the cap and 37 mm induction liner",
  "Compact 157 mm assembled height suits retail and food-service packs",
  "Bottle or cap colours, labels, printing and shrink sleeves can be reviewed",
  "Recorded carton and loading data supports wholesale export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, dispensing performance and induction-liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle490Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="spp0519-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="YGS-SPP0519 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="spp0519-specifications-heading">Product Specifications</h2>
              <p>Model YGS-SPP0519 combines a clear 490 mL PET honey squeeze bottle with a matched yellow PP hinged flip-top cap and Ø37 mm foamed aluminium induction liner. Its rounded shoulder profile gives a generous front panel while keeping the assembled pack approximately 157 mm high.</p>
              <p>The stated 490 mL capacity is measured with water and brimful capacity is approximately 500 mL. Approximately 700 g is a useful reference honey fill, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
              <p>Approve the bottle, cap and liner as one assembled pack so thread fit, flow, clean cutoff, induction sealing and transport performance can be checked before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Rounded Retail Profile</h3>
              <p>The YGS-SPP0519 bottle is approximately 145 mm high, 130 mm to the shoulder and 157 mm high with the closure fitted. Its recorded profile is approximately 61 mm deep by 88.6 mm at the widest point, creating a stable, easy-to-handle honey pack.</p>
              <p>The source sheet records a maximum label reference of approximately 45 × 91 mm. Confirm the final die line, panel curvature, barcode position and label adhesion on a current production sample before artwork approval.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The yellow PP hinged flip-top cap measures approximately 40 mm in diameter and 21 mm high. Black and white colour options are also recorded. The bottle uses a 38-400 neck finish with recorded inner and outer diameters of approximately 38 mm and 40 mm.</p>
              <p>A Ø37 mm foamed aluminium induction liner is the recorded sealing route. Establish cap application, induction settings, seal integrity, flow, cutoff, reclosure and leakage performance with the actual bottle, cap, liner and honey.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 42 g and the PP closure approximately 6 g. This pack is designed for honey and other high-viscosity liquids where product visibility and controlled reclosure are important.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Customisation routes may include bottle or cap colours, pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Approve the complete decorated pack before mass production.</p>
              <p>Bottles and caps are packed separately: 192 bottles per carton and 1,200 caps per carton. Reference loading is 27,000 matched sets in a 20GP container or 65,000 sets in a 40HQ container. The source table&apos;s net/gross weight order appears inconsistent, so carton weights must be reconfirmed before freight calculation.</p>
              <p>For an accurate quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section><h3>Confirm the Complete Filled Pack</h3><p>Trials should cover net weight, headspace, squeeze force, flow, cutoff, reclosure, induction-seal integrity, label adhesion, storage and transport using the intended honey.</p></section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your target fill, honey viscosity, quantity, cap colour, decoration and destination so we can confirm the complete YGS-SPP0519 pack.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="spp0519-additional-heading"><h2 id="spp0519-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="spp0519-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp0519-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

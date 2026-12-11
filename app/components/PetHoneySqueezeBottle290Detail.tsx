import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact clear PET option with a silicone-controlled dispensing cap.",
  },
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL PET Inverted Honey Bottle",
    text: "A cap-down bottle with a black stand-up silicone valve closure.",
  },
  {
    href: "/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 365 mL",
    title: "365 mL PET Honey Squeeze Bottle",
    text: "A rounded upright bottle with a yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/230ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/230ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 230 mL",
    title: "230 mL PET Honey Squeeze Bottle",
    text: "A smaller upright format with a yellow flip-top dispensing cap.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "GF-037"],
  ["Water Capacity", "290 mL"],
  ["Brimful Capacity", "300 mL"],
  ["Reference Honey Fill", "Approximately 400 g; confirm with the actual honey and fill level"],
  ["Container Style", "Tall straight-sided honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP with T3 silicone valve"],
  ["Bottle Weight", "30.75 g ± 1 g"],
  ["Closure Weight", "13 g ± 0.5 g"],
  ["Neck Reference", "38 mm closure route"],
  ["Neck Inner / Outer Diameter", "50 mm / 53 mm recorded reference"],
  ["Bottle Height", "159 mm"],
  ["Height to Shoulder", "146 mm"],
  ["Assembled Height", "171 mm"],
  ["Assembled Profile", "Approximately 52 mm maximum diameter × 171 mm high"],
  ["Closure Dimensions", "Approximately 53.42 mm diameter × 24.68 mm high"],
  ["Closure Style", "White hinged flip-top cap with T3 silicone dispensing valve"],
  ["Liner", "Ø37 mm foamed aluminium induction-liner route; confirm the final component stack"],
  ["Recommended Contents", "Honey and other liquid or viscous food products"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "363 pieces"],
  ["Bottle Case Dimensions", "61.5 × 52.5 × 48.5 cm"],
  ["Bottle Case Net / Gross Weight", "11.25 kg / 12.75 kg"],
  ["Cap Case Pack", "500 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 26 cm"],
  ["Cap Case Net / Gross Weight", "6.5 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 52,272 sets; 40HQ: 126,687 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "290 mL water capacity for approximately 400 g reference honey fills",
  "Clear PET body presents the honey colour and fill level",
  "Tall straight-sided profile provides a clean label and display panel",
  "Wide white flip-top cap supports convenient reclosable dispensing",
  "T3 silicone valve helps control flow and reduce drips",
  "171 mm assembled height creates a slim shelf-efficient format",
  "Custom labels, printing, colour and shrink-sleeve options",
  "Recorded carton and container data supports wholesale export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, silicone-valve and liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle290Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="gf037-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="GF-037 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="gf037-specifications-heading">Product Specifications</h2>
              <p>Model GF-037 combines a clear 290 mL PET honey squeeze bottle with a matched white PP hinged flip-top cap and T3 silicone dispensing valve. Its slim straight-sided profile provides a clean presentation panel for retail honey and other controlled-dispensing food products.</p>
              <p>The stated 290 mL capacity is measured with water; brimful capacity is approximately 300 mL. Approximately 400 g is a useful reference honey fill, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
              <p>The bottle, cap, valve and any selected liner should be approved as one assembled pack so thread fit, dispensing, sealing and transport performance can be checked before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Slim Straight-Sided Retail Format</h3>
              <p>The assembled GF-037 is approximately 171 mm high with a maximum bottle diameter of about 52 mm. Its cylindrical profile offers a generous vertical decoration area while keeping the pack easy to grip, dispense and arrange in retail cartons.</p>
              <p>The recorded maximum label reference is approximately 134 mm high × 153 mm wide. Confirm the final die line, seam position and barcode orientation on a current production sample before artwork approval.</p>
            </section>
            <section>
              <h3>White Flip-Top Cap with T3 Silicone Valve</h3>
              <p>The white PP hinged flip-top cap measures approximately 53.42 mm in diameter and 24.68 mm high. The integrated T3 silicone valve is intended to support controlled dispensing and cleaner cutoff with honey and other viscous products.</p>
              <p>A Ø37 mm foamed aluminium induction-liner route is also recorded. Because valve and liner performance depend on the selected component stack, confirm the complete cap, valve, liner and bottle assembly by filled-pack trials before placing a production order.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 30.75 g. Bottle height is approximately 159 mm, shoulder height is 146 mm and assembled height is 171 mm.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Customisation routes may include bottle or cap colours, pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Approve artwork dimensions, label adhesion and barcode scanning on a current assembled sample.</p>
              <p>Bottles and caps are packed separately: 363 bottles per carton and 500 caps per carton. Reference loading is 52,272 matched sets in a 20GP container or 126,687 sets in a 40HQ container. Final quantities depend on the approved cap, valve, liner, carton arrangement and loading plan.</p>
              <p>For an accurate quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, cap, silicone valve, optional liner and decoration as one filled package. Trials should cover net weight, headspace, squeeze force, flow, cutoff, reclosure, leakage, label adhesion, storage and transport.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, cap colour, decoration and destination so we can confirm the complete GF-037 pack.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Valve and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="gf037-additional-heading"><h2 id="gf037-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="gf037-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="gf037-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/720ml-ldpe-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/720ml-ldpe-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "LDPE · 720 mL",
    title: "720 mL LDPE Honey Squeeze Bottle",
    text: "A flexible large-format option with a yellow flip-top dispensing cap.",
  },
  {
    href: "/products/720ml-pet-inverted-honey-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/720ml-pet-inverted-honey-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 720 mL",
    title: "720 mL PET Inverted Honey Bottle",
    text: "A cap-down format with a wide stand-up tamper-evident closure.",
  },
  {
    href: "/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 365 mL",
    title: "365 mL PET Honey Squeeze Bottle",
    text: "A smaller rounded bottle with a yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/honey-bottle-360ml/",
    image: "/assets/honey-gallery/honey-bottle-360ml/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Bottle",
    text: "A compact upright option for approximately 500 g reference honey fills.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "GF-019"],
  ["Water Capacity", "730 mL"],
  ["Brimful Capacity", "747 mL"],
  ["Reference Honey Fill", "Approximately 1 kg; confirm with the actual honey and fill level"],
  ["Container Style", "Large rounded honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "48 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 1 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Height", "184 mm"],
  ["Height to Shoulder", "163 mm"],
  ["Assembled Height", "194 mm"],
  ["Assembled Profile", "Approximately 100 mm maximum width × 194 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21.37 mm high"],
  ["Closure Styles", "38 mm flip-top cap; selected tamper-evident or larger flip-top routes"],
  ["Standard Closure Colours", "Yellow or white"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "140 pieces"],
  ["Bottle Case Dimensions", "74 × 52.5 × 47.5 cm"],
  ["Bottle Case Net / Gross Weight", "8.1 kg / 9.6 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 20,440 sets; 40HQ: 49,700 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "730 mL water capacity for approximately 1 kg reference honey fills",
  "Clear PET body presents the honey colour and fill level",
  "Large rounded panelled profile provides grip and shelf presence",
  "Yellow hinged flip-top cap supports convenient reclosable dispensing",
  "37-400 neck is coordinated with the cap and 37 mm induction liner",
  "194 mm assembled height suits family-size retail honey packs",
  "Custom labels, printing, colour and shrink-sleeve options",
  "Recorded carton and container data supports wholesale export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, closure style and induction-liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle730Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="gf019-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="GF-019 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="gf019-specifications-heading">Product Specifications</h2>
              <p>Model GF-019 combines a clear 730 mL PET honey squeeze bottle with a matched yellow PP flip-top cap and Ø37 mm foamed aluminium induction liner. Its large rounded panelled profile suits family-size retail honey packs and other high-viscosity products.</p>
              <p>The stated 730 mL capacity is measured with water; brimful capacity is approximately 747 mL. Approximately 1 kg is a useful reference honey fill, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
              <p>The bottle, cap and liner should be approved as one assembled pack so thread fit, dispensing, induction sealing and transport performance can be checked before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Large Family-Size Retail Format</h3>
              <p>The assembled GF-019 is approximately 194 mm high with a maximum body width of about 100 mm. Rounded shoulders, recessed side panels and a stable base create a familiar squeeze-bottle format with comfortable handling and strong shelf visibility.</p>
              <p>Confirm the final label die line, orientation and barcode position on a current production sample before artwork approval. Decoration routes can be reviewed for the selected bottle and cap combination.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The yellow PP hinged flip-top cap measures approximately 40 mm in diameter and 21.37 mm high. White is also recorded as a standard colour direction. The bottle uses a 37-400 neck finish with recorded inner and outer diameters of approximately 38 mm and 40 mm.</p>
              <p>A Ø37 mm foamed aluminium induction liner is the recorded sealing route. Establish induction settings, cap application, seal integrity, flow, clean cutoff, reclosure and leakage performance with the actual bottle, cap, liner and honey.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 48 g. Bottle height is approximately 184 mm, shoulder height is 163 mm and assembled height is 194 mm.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Customisation routes may include bottle or cap colours, pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Approve artwork dimensions, label adhesion and barcode scanning on a current assembled sample.</p>
              <p>Bottles and caps are packed separately: 140 bottles per carton and 1,200 caps per carton. Reference loading is 20,440 matched sets in a 20GP container or 49,700 sets in a 40HQ container. Final quantities depend on the approved cap, liner, carton arrangement and loading plan.</p>
              <p>For an accurate quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, cap, liner and decoration as one filled package. Trials should cover net weight, headspace, squeeze force, flow, cutoff, reclosure, induction-seal integrity, label adhesion, storage and transport.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, cap colour, decoration and destination so we can confirm the complete GF-019 pack.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="gf019-additional-heading"><h2 id="gf019-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="gf019-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="gf019-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

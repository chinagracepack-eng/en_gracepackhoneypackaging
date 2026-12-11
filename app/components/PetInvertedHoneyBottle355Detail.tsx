import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",
    image: "/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Inverted Honey Bottle",
    text: "A comparable cap-down private-mould reference with a yellow supporting closure.",
  },
  {
    href: "/products/oval-inverted-honey-bottle/",
    image: "/assets/honey-gallery/oval-inverted-honey-bottle/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL Oval Inverted Honey Bottle",
    text: "A shallow oval cap-down bottle for approximately 500 g reference honey fills.",
  },
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL PET Inverted Honey Bottle",
    text: "A compact cap-down alternative with a black stand-up silicone valve closure.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL Upright Honey Squeeze Bottle",
    text: "An upright open-sale option with a 38-410 neck and tamper-evident cap.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-35"],
  ["Supply Status", "Restricted private-mould reference; not offered as a standard open-sale item"],
  ["Water Capacity", "355 mL"],
  ["Brimful Capacity", "360 mL"],
  ["Reference Honey Fill", "Approximately 500 g; confirm with the actual honey and fill level"],
  ["Container Style", "Cap-down / inverted honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "29.73 g ± 1 g"],
  ["Closure Weight", "9.92 g ± 0.5 g"],
  ["Neck Reference", "28 mm"],
  ["Closure Inner / Outer Diameter", "Approximately 73 mm / 75 mm"],
  ["Bottle Height", "147 mm"],
  ["Height to Shoulder", "134 mm"],
  ["Assembled Height", "155 mm"],
  ["Assembled Profile", "Approximately 76 mm wide × 48 mm deep × 155 mm high"],
  ["Closure Dimensions", "Approximately 76 mm wide × 34 mm high"],
  ["Closure Style", "Yellow PP stand-up tamper-evident cap for inverted presentation"],
  ["Liner", "No separate liner recorded; confirm the complete sealing route"],
  ["Maximum Label Area", "Approximately 52.69 mm wide × 97.7 mm high; confirm on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "270 pieces"],
  ["Bottle Case Dimensions", "77.5 × 45 × 45.5 cm"],
  ["Bottle Case Weight", "Source record shows 9.3 / 7.8 kg; confirm net/gross sequence before ordering"],
  ["Cap Case Pack", "550 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 28 cm"],
  ["Cap Case Net / Gross Weight", "11 kg / 12.5 kg"],
  ["Reference Container Loading", "20GP: 41,040 sets; 40HQ: 99,630 sets"],
  ["Minimum Order Quantity", "5,000 matched sets, subject to mould-owner approval"],
  ["Sample Lead Time", "Approximately 3 days when an authorised current sample is available"],
] as const;

const keyBenefits = [
  "355 mL water capacity for approximately 500 g reference honey fills",
  "Cap-down orientation keeps viscous honey close to the dispensing outlet",
  "Wide yellow closure creates a stable base for inverted presentation",
  "Tamper-evident cap route supports visible first-opening control",
  "Clear PET presents the honey colour and remaining quantity",
  "Broad label area supports retail branding and product information",
  "Bottle, cap and sealing performance are reviewed as one assembly",
  "Export carton and container references support feasibility planning",
] as const;

const quotationDetails = [
  "Confirmation that the programme is authorised to use this private mould",
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, tamper-evident and sealing requirements",
  "Decoration artwork, destination port and delivery requirements",
] as const;

export default function PetInvertedHoneyBottle355Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g35-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-35 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g35-specifications-heading">Product Specifications</h2>
              <p>Model G-35 is a 355 mL clear PET inverted honey bottle paired with a wide yellow PP stand-up tamper-evident cap. The cap-down format keeps high-viscosity honey close to the dispensing outlet and creates a broad base for retail presentation.</p>
              <p><strong>G-35 is recorded as a restricted private-mould item and is not offered as a standard open-sale product.</strong> Availability, mould ownership and programme authorisation must be confirmed before samples, quotation or production.</p>
              <p>The stated 355 mL capacity is measured with water; brimful capacity is approximately 360 mL. Approximately 500 g is a useful reference honey fill, but final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Cap-Down Retail Format</h3>
              <p>The assembled G-35 is approximately 155 mm high, 76 mm wide and 48 mm deep. Its inverted orientation uses gravity to keep honey near the outlet, supporting convenient dispensing while the wide closure stabilises the filled pack.</p>
              <p>The recorded maximum label area is approximately 52.69 mm wide × 97.7 mm high. Confirm the final die line, orientation and barcode position on an authorised current sample before artwork approval.</p>
            </section>
            <section>
              <h3>Yellow Stand-Up Tamper-Evident Cap</h3>
              <p>The yellow PP closure measures approximately 76 mm wide and 34 mm high, with recorded inner and outer diameters of approximately 73 mm and 75 mm. The bottle has a 28 mm neck reference, but the complete cap geometry, tamper-evident feature and dispensing route must be confirmed as one assembly.</p>
              <p>No separate liner is recorded. Establish the approved sealing system, cap application, first-opening evidence, flow, clean cutoff, reclosure, standing stability and cap-down leakage performance with the complete filled pack.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 29.73 g and presents the colour and clarity of the honey. Bottle height is approximately 147 mm, with a shoulder height of 134 mm and an assembled height of 155 mm.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Subject to mould-owner approval, customisation may include bottle or cap colours, labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Approve colour standards, label adhesion and barcode scanning on an authorised assembled sample.</p>
              <p>Bottles and caps are packed separately: 270 bottles per carton and 550 caps per carton. Reference loading is 41,040 matched sets in a 20GP container or 99,630 sets in a 40HQ container. The source card lists bottle-carton weights as 9.3 / 7.8 kg, so the net/gross sequence must be reconfirmed before final packing approval.</p>
              <p>For an availability review, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>When programme authorisation is confirmed, approve the bottle, closure and decoration as one filled package. Trials should cover net weight, headspace, squeeze force, flow, cutoff, reclosure, tamper evidence, seal integrity, label adhesion, storage and transport.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>G-35 is a restricted private-mould reference. Share your target fill, quantity, cap and decoration requirements so we can check authorised supply or recommend an open-sale alternative.</p><div><a href="#product-inquiry">Check Availability</a><a href="#g35-related-heading">View Alternatives</a><a href="#product-inquiry">Discuss Closure Testing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g35-additional-heading"><h2 id="g35-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g35-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g35-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

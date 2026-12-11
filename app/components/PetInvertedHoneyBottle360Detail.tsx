import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL Inverted Honey Bottle with Valve Cap",
    text: "An open-sale cap-down alternative with a silicone valve and approximately 450 g reference honey fill.",
  },
  {
    href: "/products/oval-inverted-honey-bottle/",
    image: "/assets/honey/catalog-g-12-30-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL Oval Inverted Honey Bottle",
    text: "Compare another 360 mL cap-down format with a broad supporting closure for approximately 500 g honey packs.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL Upright Honey Squeeze Bottle",
    text: "An upright clear PET option with a matched tamper-evident cap and approximately 500 g reference fill.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact upright pack with a matched silicone dispensing outlet for controlled portions.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-105"],
  ["Supply Status", "Restricted private mould; not a standard open-sale item"],
  ["Water Capacity", "360 mL"],
  ["Brimful Capacity", "367 mL"],
  ["Reference Honey Fill", "Approximately 500 g; confirm with the actual honey and fill level"],
  ["Container Style", "Cap-down inverted squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "Yellow PP"],
  ["Bottle Weight", "30 g ± 1 g"],
  ["Closure Weight", "9.92 g ± 0.5 g"],
  ["Neck Reference", "28 mm; confirm the complete finish from the approved sample"],
  ["Bottle Profile", "Approximately 49 mm deep × 80 mm wide"],
  ["Bottle Height", "150.5 mm"],
  ["Height to Shoulder", "134 mm"],
  ["Assembled Height", "156 mm"],
  ["Closure Dimensions", "Approximately 76 mm × 34 mm"],
  ["Closure Styles", "Supporting stand-up cap; tamper-evident supporting stand-up cap"],
  ["Standard Closure Colour", "Yellow"],
  ["Liner", "No separate liner recorded"],
  ["Label Area", "Shaped panel; confirm the artwork template on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "216 pieces"],
  ["Bottle Case Dimensions", "74 × 47 × 43.5 cm"],
  ["Bottle Case Net / Gross Weight", "6.3 kg / 7.8 kg"],
  ["Cap Case Pack", "550 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 28 cm"],
  ["Cap Case Net / Gross Weight", "11 kg / 12.5 kg"],
  ["Reference Container Loading", "20GP: 36,504 sets; 40HQ: 88,344 sets"],
  ["Minimum Order Quantity", "5,000 matched sets, subject to supply authorization"],
  ["Sample Lead Time", "Approximately 3 days when an authorized stock sample is available"],
] as const;

const keyBenefits = [
  "Clear PET body presents the honey colour and remaining quantity",
  "360 mL water capacity with approximately 367 mL brimful capacity",
  "Cap-down format keeps viscous honey ready at the dispensing outlet",
  "Broad yellow stand-up cap supports an inverted retail presentation",
  "Approximately 500 g reference honey fill for early pack planning",
  "Matched bottle and closure route for high-viscosity products",
  "Shaped decoration panel supports distinctive branded presentation",
  "Carton and container-loading references support wholesale export planning",
] as const;

const quotationDetails = [
  "Target honey fill weight, viscosity and operating temperature",
  "Required quantity, programme timing and authorization status",
  "Preferred standard or tamper-evident stand-up closure",
  "Filling, capping, inversion and leak-testing process",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetInvertedHoneyBottle360Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g105-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-105 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g105-specifications-heading">Product Specifications</h2>
              <p><strong>Supply note:</strong> Model G-105 is a restricted private-mould product and is not offered as a standard open-sale item. Availability, sampling and production require confirmation. If it is unavailable for your programme, ask us to recommend a comparable open-sale inverted bottle.</p>
              <p>G-105 combines a clear 360 mL PET inverted honey squeeze bottle with a matched yellow PP stand-up closure. Its cap-down format keeps viscous honey near the outlet and gives the filled pack a distinctive retail presentation.</p>
              <p>The stated 360 mL capacity is measured with water; brimful capacity is approximately 367 mL. A reference honey fill is approximately 500 g, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Cap-Down Honey Dispensing</h3>
              <p>The assembled pack stands on its broad closure, helping honey remain near the outlet between uses. This format suits honey, syrups and other high-viscosity products where ready-to-dispense presentation is preferred.</p>
              <p>Actual flow, squeeze force, cut-off and standing stability depend on the selected closure, honey viscosity, temperature and fill level. Evaluate the complete filled pack before approving production.</p>
            </section>
            <section>
              <h3>Matched Yellow Stand-Up Closure</h3>
              <p>The product record lists a yellow PP supporting closure, approximately 76 mm × 34 mm, with standard and tamper-evident routes. The neck is recorded as a 28 mm reference; approve the complete thread geometry, closure application and sealing performance from a current physical sample.</p>
              <p>Testing should cover cap application, inversion, standing stability, leakage, dispensing, reclosure, drop handling and transport vibration using the actual honey.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET body weighs approximately 30 g and provides good product visibility. The record recommends a filling temperature below <strong>60°C / 140°F</strong> and lists an approximate maximum bottle-temperature reference of <strong>67°C / 153°F</strong>.</p>
              <p>This bottle is not intended for hot filling. Avoid prolonged direct-sunlight exposure above approximately 35°C / 95°F because excessive heat may deform the PET body. Validate the complete filled pack under the intended process, storage and distribution conditions.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>The body has a shaped label and decoration area. Available customization routes may include pressure-sensitive labels, silk-screen printing, heat-transfer decoration, shrink sleeves and selected bottle or cap colours.</p>
              <p>Approve final artwork dimensions, label orientation and adhesion on a current sample, including the cap-down display position, before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>Bottles and caps are packed separately: 216 bottles per carton and 550 caps per carton. Reference loading is 36,504 matched sets in a 20GP container or 88,344 sets in a 40HQ container. Final shipment quantities depend on the approved component combination and loading plan.</p>
              <p>For an availability review or comparable-product recommendation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, closure and decoration as one filled package. Trials should cover fill weight, headspace, squeeze performance, cap-down leakage, standing stability, label adhesion, storage temperature and transportation. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, closure preference, decoration and destination. We will check whether G-105 can be supplied or recommend the closest open-sale alternative.</p><div><a href="#product-inquiry">Check Availability</a><a href="#product-inquiry">Ask for a Comparable Bottle</a><a href="#product-inquiry">Discuss Closure Testing</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g105-additional-heading"><h2 id="g105-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g105-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g105-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

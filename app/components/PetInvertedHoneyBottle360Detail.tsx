import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL Inverted Honey Bottle with Valve Cap",
    text: "An standard cap-down alternative with a silicone valve and approximately 450 g reference honey fill.",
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
  ["Supply Status", "Private mould – supply authorisation required"],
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
  ["Liner", "Ask us to confirm the liner for your cap."],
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
  ["Minimum Order Quantity", "5,000 matched sets, subject to supply authorisation"],
  ["Sample Lead Time", "Approximately 3 days when an authorised stock sample is available"],
] as const;

const keyBenefits = [
  "Clear PET body presents the honey colour and remaining quantity",
  "360 mL water capacity with approximately 367 mL brimful capacity",
  "Cap-down format keeps viscous honey ready at the dispensing outlet",
  "Broad yellow stand-up cap supports an inverted retail presentation",
  "Approximately 500 g reference honey fill for early pack planning",
  "Matching bottle and cap for high-viscosity products",
  "Shaped decoration panel supports distinctive branded presentation",
  "Carton and container-loading references support wholesale export planning",
] as const;

const quotationDetails = [
  "Target honey fill weight, viscosity and operating temperature",
  "Required quantity, programme timing and authorisation status",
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
              <p>We use a private mould for G-105. We’ll check authorisation and availability before arranging samples or production.</p>
              <p>The wide yellow stand-up cap supports the bottle upside down, keeping thick honey close to the opening.</p>
              <p>This bottle holds 360 mL of water at the nominal fill level and about 367 mL to the brim. For honey, start with about 500 g. Check the net weight and headspace at your filling temperature before printing labels.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Cap-Down Honey Dispensing</h3>
              <p>The assembled pack stands on its broad closure, helping honey remain near the outlet between uses. This format suits honey, syrups and other high-viscosity products where ready-to-dispense presentation is preferred.</p>
              <p>Actual flow, squeeze force, cut-off and standing stability depend on the selected closure, honey viscosity, temperature and fill level. Evaluate the complete filled pack before approving production.</p>
            </section>
            <section>
              <h3>Matched Yellow Stand-Up Closure</h3>
              <p>The yellow PP cap measures about 76 mm wide by 34 mm high. We’ll check the cap threads and seal against the 28 mm neck on an authorised sample. Ask us about standard and tamper-evident options.</p>
              <p>We’ll confirm the sealing method with you. Test the filled bottle upside down for leaks and stability, then check how easily the cap opens and reseals.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET body weighs approximately 30 g and provides good product visibility.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below <strong>60°C / 140°F</strong>. The maximum bottle temperature is approximately 67°C / 153°F. Protect empty bottles from prolonged sunlight and temperatures above 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>Subject to authorisation, we can discuss custom colours, pressure-sensitive labels, screen printing, heat transfers and shrink sleeves for your order.</p>
              <p>Approve final artwork dimensions, label orientation and adhesion on a current sample, including the cap-down display position, before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>We pack bottles and caps separately, with 216 bottles per carton and 550 caps per carton. We’ll confirm container quantities once we agree on the packing plan.</p>
              <p>To check availability or find a similar bottle, please send us the following details.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Test Your Sample Before Production</h3>
              <p>Before production, check the fill weight, dispensing, seal and label adhesion with your own honey. Let us know if you need to adjust the cap or label.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>If you don’t have authorisation for G-105, tell us your target fill weight and preferred cap. We’ll suggest a similar bottle you can order.</p><div><a href="#product-inquiry">Check Availability</a><a href="#product-inquiry">Ask for a Comparable Bottle</a><a href="#product-inquiry">Discuss Closure Testing</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g105-additional-heading"><h2 id="g105-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g105-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g105-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

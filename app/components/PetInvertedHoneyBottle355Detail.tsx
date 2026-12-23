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
    text: "An upright standard option with a 38-410 neck and tamper-evident cap.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-35"],
  ["Supply Status", "Private mould – permission from the mould owner required"],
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
  ["Liner", "Ask us to confirm the liner and seal for your cap."],
  ["Maximum Label Area", "Approximately 52.69 mm wide × 97.7 mm high; confirm on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "270 pieces"],
  ["Bottle Case Dimensions", "77.5 × 45 × 45.5 cm"],
  ["Bottle Case Weight", "We’ll confirm net and gross carton weights before quoting freight."],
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
  "The cap shows whether the bottle has been opened",
  "Clear PET presents the honey colour and remaining quantity",
  "Broad label area supports retail branding and product information",
  "We check how the cap fits and seals on the bottle",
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
              <p>We use a private mould for G-35. We need the mould owner’s permission before we can quote, send samples or start production.</p>
              <p>The wide yellow tamper-evident stand-up cap supports the bottle upside down, keeping thick honey close to the opening.</p>
              <p>This bottle holds 355 mL of water at the nominal fill level and about 360 mL to the brim. For honey, start with about 500 g. Check the net weight and headspace at your filling temperature before printing labels.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Cap-Down Retail Format</h3>
              <p>The assembled G-35 is approximately 155 mm high, 76 mm wide and 48 mm deep. Its inverted orientation uses gravity to keep honey near the outlet, supporting convenient dispensing while the wide closure stabilises the filled pack.</p>
              <p>The maximum label area is approximately 52.69 mm wide × 97.7 mm high. Send us your artwork so we can check the label outline and barcode position on a sample.</p>
            </section>
            <section>
              <h3>Yellow Stand-Up Tamper-Evident Cap</h3>
              <p>The yellow PP closure measures approximately 76 mm wide and 34 mm high, with inner and outer diameters of approximately 73 mm and 75 mm. We’ll check the cap threads and seal against the 28 mm neck on an authorised sample.</p>
              <p>We’ll confirm the sealing method with you. Test the filled bottle upside down for leaks and stability, then check how easily the cap opens and reseals.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 29.73 g and presents the colour and clarity of the honey.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below <strong>60°C / 140°F</strong>. The maximum bottle temperature is approximately 67°C / 153°F. Protect empty bottles from prolonged sunlight and temperatures above 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Subject to authorisation, we can discuss custom colours, pressure-sensitive labels, screen printing, heat transfers and shrink sleeves for your order.</p>
              <p>We pack bottles and caps separately, with 270 bottles per carton and 550 caps per carton. We’ll confirm container quantities once we agree on the packing plan.</p>
              <p>To check availability or find a similar bottle, please send us the following details.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Test Your Sample Before Production</h3>
              <p>Before production, check the fill weight, dispensing, seal and label adhesion with your own honey. Let us know if you need to adjust the cap or label.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>If you don’t have authorisation for G-35, tell us your target fill weight and preferred cap. We’ll suggest a similar bottle you can order.</p><div><a href="#product-inquiry">Check Availability</a><a href="#g35-related-heading">View Alternatives</a><a href="#product-inquiry">Discuss Closure Testing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g35-additional-heading"><h2 id="g35-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g35-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g35-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

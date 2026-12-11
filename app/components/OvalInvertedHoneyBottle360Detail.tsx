import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL PET Inverted Honey Bottle",
    text: "A compact cap-down alternative with a black stand-up cap and silicone dispensing valve.",
  },
  {
    href: "/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",
    image: "/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Inverted Honey Bottle",
    text: "A comparable 360 mL cap-down format with a yellow supporting closure and restricted mould availability.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL Upright Honey Squeeze Bottle",
    text: "An upright clear PET option with a 38-410 neck and double-wall tamper-evident cap.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A smaller upright bottle with a matched silicone outlet for controlled portions.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-12"],
  ["Water Capacity", "360 mL"],
  ["Brimful Capacity", "367 mL"],
  ["Reference Honey Fill", "Approximately 500 g; confirm with the actual honey and fill level"],
  ["Container Style", "Oval cap-down / inverted honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "30 g ± 1 g"],
  ["Closure Weight", "9.92 g ± 0.5 g"],
  ["Neck Reference", "28 mm"],
  ["Closure Inner / Outer Diameter", "Approximately 73 mm / 75 mm"],
  ["Bottle Height", "140 mm"],
  ["Height to Shoulder", "127 mm"],
  ["Assembled Height", "147 mm"],
  ["Assembled Profile", "Approximately 82 mm wide × 47 mm deep × 147 mm high"],
  ["Closure Dimensions", "Approximately 76 mm wide × 34 mm high"],
  ["Closure Style", "Yellow PP supporting stand-up cap for inverted presentation"],
  ["Liner", "No separate liner recorded; confirm the complete sealing route"],
  ["Maximum Label Area", "Approximately 43.61 mm wide × 90.4 mm high; confirm on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "243 pieces"],
  ["Bottle Case Dimensions", "75 × 43 × 45 cm"],
  ["Bottle Case Net / Gross Weight", "7.1 kg / 8.6 kg"],
  ["Cap Case Pack", "550 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 28 cm"],
  ["Cap Case Net / Gross Weight", "11 kg / 12.5 kg"],
  ["Reference Container Loading", "20GP: 39,852 sets; 40HQ: 97,200 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "360 mL water capacity for approximately 500 g reference honey fills",
  "Cap-down orientation keeps viscous honey close to the dispensing outlet",
  "Shallow oval body offers broad display faces and an easy-to-hold profile",
  "Wide yellow supporting closure forms a stable base for inverted presentation",
  "Clear PET presents the honey colour and remaining quantity",
  "Matched bottle and cap route supports repeatable capping and filled-pack trials",
  "Custom label, printing, colour and shrink-sleeve options",
  "Recorded export-carton and container-loading references support planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, outlet, valve and sealing requirements",
  "Decoration artwork and label orientation for cap-down display",
  "Destination port, packing marks and delivery requirements",
] as const;

export default function OvalInvertedHoneyBottle360Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g12-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-12 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g12-specifications-heading">Product Specifications</h2>
              <p>Model G-12 is a 360 mL clear PET oval inverted honey bottle supplied with a matched yellow PP supporting stand-up cap. The cap-down format keeps high-viscosity honey close to the outlet, while the shallow oval body provides broad faces for branding and a comfortable squeeze profile.</p>
              <p>The stated 360 mL capacity is measured with water; brimful capacity is approximately 367 mL. Approximately 500 g is a useful reference honey fill, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Compact Oval Cap-Down Format</h3>
              <p>The assembled G-12 is approximately 147 mm high, 82 mm wide and 47 mm deep. Its cap-down orientation uses gravity to keep honey near the outlet, supporting convenient dispensing while limiting the tall shelf profile of a conventional upright bottle.</p>
              <p>The recorded maximum label area is approximately 43.61 mm wide × 90.4 mm high. Confirm the final label outline, orientation and barcode position on a current sample so the principal display panel reads correctly while the bottle stands on its cap.</p>
            </section>
            <section>
              <h3>Yellow Supporting Stand-Up Cap</h3>
              <p>The yellow PP closure is approximately 76 mm wide and 34 mm high, forming a broad base for inverted presentation. The recorded inner and outer diameters are approximately 73 mm and 75 mm, with a 28 mm bottle-neck reference.</p>
              <p>No separate liner is recorded in the supplied specification. Confirm the exact outlet, any valve or seal, cap application, flow, clean cutoff, reclosure, standing stability and leakage performance with the complete filled pack.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 30 g and presents the colour and clarity of the honey. Bottle height is approximately 140 mm, with a shoulder height of 127 mm and an assembled height of 147 mm.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>Customisation routes may include bottle or cap colours, labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Approve colour standards, artwork dimensions, label position, adhesion and barcode scanning on a current assembled sample before bulk production.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>Bottles and caps are packed separately: 243 bottles per carton and 550 caps per carton. Reference loading is 39,852 matched sets in a 20GP container or 97,200 sets in a 40HQ container. Final quantities depend on the approved closure, carton arrangement and loading plan.</p>
              <p>For a quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, closure and decoration as one filled package. Trials should cover net weight, headspace, squeeze force, flow, clean cutoff, reclosure, cap-down leakage, standing stability, label adhesion, storage and transport.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, cap requirements, decoration and destination so we can confirm the complete G-12 pack.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Closure Testing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g12-additional-heading"><h2 id="g12-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g12-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g12-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

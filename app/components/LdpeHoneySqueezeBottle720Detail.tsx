import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Squeeze Bottle",
    text: "A clear upright alternative with a matched tamper-evident cap for approximately 500 g honey packs.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact straight-sided pack with a matched cap and silicone dispensing outlet.",
  },
  {
    href: "/products/160ml-pet-honey-bear-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",
    meta: "PET · 160 mL",
    title: "160 mL PET Honey Bear Bottle",
    text: "A recognisable bear-shaped pack with a yellow flip-top cap for smaller honey fills.",
  },
  {
    href: "/products/tall-pet-honey-bottles/",
    image: "/assets/honey/catalog-ygs-spp1651-44-960.webp",
    meta: "PET · 90–500 mL",
    title: "Tall PET Honey Bottle Options",
    text: "Compare eight clear PET formats with model-specific neck and closure routes.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-09"],
  ["Supply Status", "Restricted private mould; availability must be confirmed"],
  ["Water Capacity", "720 mL"],
  ["Brimful Capacity", "730 mL"],
  ["Reference Honey Fill", "Confirm with the actual honey and approved fill level"],
  ["Bottle Style", "Large-format upright honey squeeze bottle"],
  ["Bottle Colour", "Natural / semi-transparent"],
  ["Bottle Material", "LDPE"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "41 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 1 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Diameter", "84 mm"],
  ["Bottle Height", "159 mm"],
  ["Height to Shoulder", "145 mm"],
  ["Assembled Height", "171 mm"],
  ["Closure Dimensions", "40 mm diameter × 21.4 mm height"],
  ["Closure Style", "38 mm hinged flip-top dispensing cap"],
  ["Standard Closure Colours", "Yellow or white"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Maximum Reference Label Area", "265 mm L × 70 mm H"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recorded Filling Temperature Limit", "Up to 120°C / 248°F; validate the full process"],
  ["Recorded Bottle Temperature Limit", "Up to 120°C / 248°F"],
  ["Bottle Case Pack", "144 pieces"],
  ["Bottle Case Dimensions", "73.5 × 46.5 × 49.5 cm"],
  ["Bottle Case Net / Gross Weight", "6.5 kg / 8 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 22,752 sets; 40HQ: 92,952 sets"],
  ["Nominal MOQ Reference", "5,000 sets, subject to mould availability"],
  ["Sample Lead Time", "Approximately 3 days if an authorised stock sample is available"],
] as const;

const keyBenefits = [
  "Flexible LDPE body supports squeeze dispensing for viscous honey",
  "720 mL water capacity for larger retail or foodservice formats",
  "Natural semi-transparent finish shows the product level",
  "Broad 84 mm body provides a generous wraparound label area",
  "37-400 neck is coordinated with the cap and 37 mm liner",
  "Hinged flip-top cap supports convenient reclosure",
  "Recorded high-temperature data can be evaluated for the intended filling process",
  "Carton and container-loading references support export planning",
] as const;

const quotationDetails = [
  "Target fill weight, honey type and expected viscosity",
  "Required quantity and programme timing",
  "Filling temperature, hold time and cooling method",
  "Filling-line, capping and induction-sealing details",
  "Label or decoration method",
  "Destination port and delivery requirements",
] as const;

export default function LdpeHoneySqueezeBottle720Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g09-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-09 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g09-specifications-heading">Product Specifications</h2>
              <p>Model G-09 combines a natural 720 mL LDPE squeeze bottle with a matched yellow PP flip-top cap and Ø37 mm foamed induction liner. The flexible, semi-transparent body is designed for honey and other high-viscosity liquids, while its broad cylindrical shape provides a generous area for labels and decoration.</p>
              <p>The bottle holds 720 mL of water to its stated capacity and 730 mL when filled to the brim. Honey net weight is not the same as water capacity, so the saleable fill must be confirmed with the intended honey, filling temperature, headspace and approved fill level.</p>
              <p><strong>Supply note:</strong> G-09 is recorded as a restricted private-mould product and is not a standard open-sale item. We must confirm authorised availability before samples, artwork or production are planned. If it is unavailable, we can review comparable stock bottle formats for the same application.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Designed for Larger Squeeze Packs</h3>
              <p>The 84 mm body and 171 mm assembled height create a substantial upright pack for larger honey volumes. LDPE gives the bottle a softer, more flexible feel than PET, helping the user apply pressure when dispensing viscous products.</p>
              <p>Actual squeeze force, flow rate, clean cutoff and panel recovery depend on honey viscosity, temperature, wall distribution and filling level. Evaluate these points with a filled sample before selecting the pack.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The recorded closure is a yellow PP hinged flip-top cap, approximately 40 mm in diameter and 21.4 mm high. White is also recorded as a standard colour direction. The 37-400 neck, cap and Ø37 mm liner should be approved as one assembly.</p>
              <p>Establish closure application, induction settings and seal integrity using the actual bottle, cap, liner and contents. Testing should cover dispensing, reclosure, inversion, leakage and transport conditions.</p>
            </section>
            <section>
              <h3>Hot-Fill Process Validation</h3>
              <p>The product record lists a machine-filling and bottle-temperature reference of up to <strong>120°C / 248°F</strong>. This figure is not a universal operating recommendation. Confirm the actual liquid temperature, contact time, line speed, capping sequence, cooling method, bottle deformation and seal performance under production conditions.</p>
              <p>Avoid excessive compression or weight stacking while the bottle is warm. Approve the complete filled pack only after temperature, dimensional recovery, leakage and shelf-life trials.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>The maximum reference label area is 265 mm long × 70 mm high. Available decoration routes include pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Bottle and cap colours can be reviewed when mould access and production feasibility are confirmed.</p>
              <p>Approve artwork dimensions, label position, adhesion and barcode scanning on a current authorised production sample before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Shipment Planning</h3>
              <p>Bottles and caps are packed separately: 144 bottles per carton and 1,200 caps per carton. Reference loading is 22,752 assembled sets in a 20GP container or 92,952 sets in a 40HQ container. Final quantities depend on authorised supply, the approved component combination, carton arrangement and shipment plan.</p>
              <p>To assess availability or recommend a comparable format, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>We recommend approving the bottle, cap, liner and decoration as one filled pack. The trial should cover fill weight, headspace, squeeze performance, cap fit, seal integrity, label adhesion, temperature exposure, cooling, storage and transport. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us the intended contents, fill process, quantity and destination. We will first confirm whether the restricted G-09 mould is available, then advise on sampling or a comparable stock alternative.</p><div><a href="#product-inquiry">Check Availability</a><a href="#product-inquiry">Ask for a Comparable Bottle</a><a href="#product-inquiry">Discuss Hot-Fill Testing</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g09-additional-heading"><h2 id="g09-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g09-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g09-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/oval-inverted-honey-bottle/",
    image: "/assets/honey/catalog-g-12-30-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL Oval Inverted Honey Bottle",
    text: "A larger oval cap-down format with a matched supporting closure for approximately 500 g honey packs.",
  },
  {
    href: "/products/compact-inverted-honey-bottles/",
    image: "/assets/honey/catalog-g-104-36-960.webp",
    meta: "PET · cap-down range",
    title: "Compact Inverted Honey Bottles",
    text: "Compare additional clear PET cap-down bodies, closure routes and reference honey fills.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Squeeze Bottle",
    text: "An upright clear PET alternative with a matched tamper-evident cap for approximately 500 g honey packs.",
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
  ["Part Number", "G-104"],
  ["Water Capacity", "320 mL"],
  ["Brimful Capacity", "330 mL"],
  ["Reference Honey Fill", "Approximately 450 g; confirm with the actual honey and fill level"],
  ["Container Style", "Cap-down inverted squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP with silicone dispensing valve"],
  ["Bottle Weight", "27 g ± 1 g"],
  ["Closure Weight", "10 g ± 0.5 g"],
  ["Neck Finish", "28-400"],
  ["Bottle Profile", "Approximately 45 mm diameter × 75 mm wide"],
  ["Bottle Height", "140 mm"],
  ["Height to Shoulder", "124 mm"],
  ["Assembled Height", "143 mm"],
  ["Closure Dimensions", "Approximately 65 mm × 30 mm"],
  ["Closure Style", "Stand-up cap with silicone dispensing valve"],
  ["Standard Closure Colour", "Black"],
  ["Liner", "No separate liner recorded"],
  ["Maximum Reference Label Area", "46.67 mm L × 75.83 mm H"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "300 pieces"],
  ["Bottle Case Dimensions", "76.5 × 43.5 × 47 cm"],
  ["Bottle Case Net / Gross Weight", "8.1 kg / 9.3 kg"],
  ["Cap Case Pack", "780 pieces"],
  ["Cap Case Dimensions", "57 × 33 × 39 cm"],
  ["Cap Case Net / Gross Weight", "7.8 kg / 9.0 kg"],
  ["Reference Container Loading", "20GP: 45,600 sets; 40HQ: 110,400 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for available stock samples"],
] as const;

const keyBenefits = [
  "Clear PET body presents the honey colour and remaining quantity",
  "320 mL water capacity with approximately 330 mL brimful capacity",
  "Cap-down format keeps viscous honey ready at the dispensing outlet",
  "Wide supporting cap helps the filled bottle stand inverted",
  "Silicone valve supports controlled flow and a cleaner cut-off",
  "28-400 neck, cap and valve are coordinated as one matched pack",
  "Compact label panel supports pressure-sensitive labels and decoration",
  "Carton and container-loading references support wholesale export planning",
] as const;

const quotationDetails = [
  "Target honey fill weight, viscosity and operating temperature",
  "Required quantity and programme timing",
  "Expected dispensing rate and clean-cutoff requirement",
  "Filling, capping and leak-testing process",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetInvertedHoneyBottle320Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g104-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-104 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g104-specifications-heading">Product Specifications</h2>
              <p>Model G-104 combines a clear 320 mL PET inverted honey squeeze bottle with a matched black PP stand-up cap and silicone dispensing valve. The cap-down format keeps viscous honey close to the outlet, while the clear body shows the product colour and remaining quantity.</p>
              <p>The stated 320 mL capacity is measured with water; brimful capacity is approximately 330 mL. A reference honey fill is approximately 450 g, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Designed for Cap-Down Honey Dispensing</h3>
              <p>The assembled pack stands on its broad closure, helping honey remain near the outlet between uses. The compact body is suitable for retail honey, sauces and other high-viscosity products where ready-to-dispense presentation is preferred.</p>
              <p>Actual flow rate, squeeze force, valve opening pressure and cut-off depend on viscosity, temperature and filling level. Evaluate these points with a filled sample before approving commercial production.</p>
            </section>
            <section>
              <h3>Matched Stand-Up Valve Cap</h3>
              <p>The recorded closure is a black PP supporting cap with a silicone dispensing valve, approximately 65 mm × 30 mm. It is matched to the bottle&apos;s 28-400 neck and is supplied without a separately recorded liner.</p>
              <p>Approve the bottle, cap and valve as one assembly. Testing should cover cap application, inversion, standing stability, leakage, dispensing, reclosure, drop handling and transport vibration using the actual honey.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET body weighs approximately 27 g and provides good product visibility. The product record recommends a filling temperature below <strong>60°C / 140°F</strong> and lists an approximate maximum bottle-temperature reference of <strong>67°C / 153°F</strong>.</p>
              <p>This bottle is not intended for hot filling. Avoid prolonged direct-sunlight exposure above approximately 35°C / 95°F, because excessive heat may deform the PET body. Validate the complete filled pack under the intended process and storage conditions.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>The maximum reference label area is approximately 46.67 mm long × 75.83 mm high. Available customization routes may include pressure-sensitive labels, silk-screen printing, heat-transfer decoration, shrink sleeves and selected bottle or cap colours.</p>
              <p>Approve final artwork dimensions, label orientation and adhesion on a current production sample, including the cap-down display position, before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>Bottles and caps are packed separately: 300 bottles per carton and 780 caps per carton. Reference loading is 45,600 matched sets in a 20GP container or 110,400 sets in a 40HQ container. Final shipment quantities depend on the approved component combination and loading plan.</p>
              <p>For an accurate quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, cap, silicone valve and decoration as one filled package. Trials should cover fill weight, headspace, squeeze performance, valve cut-off, cap-down leakage, standing stability, label adhesion, storage temperature and transportation. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, decoration and destination. We will confirm the complete G-104 bottle-and-valve-cap specification before sampling or production.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Valve Performance</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g104-additional-heading"><h2 id="g104-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g104-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g104-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

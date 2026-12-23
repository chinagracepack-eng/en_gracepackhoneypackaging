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
  ["Liner", "Ask us to confirm whether a separate liner is needed."],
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
              <p>We measure capacity with water. This bottle holds 320 mL at the nominal fill level and about 330 mL to the brim. For honey, start with about 450 g. Use your own honey at your usual filling temperature to check the net weight and headspace.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Designed for Cap-Down Honey Dispensing</h3>
              <p>The assembled pack stands on its broad closure, helping honey remain near the outlet between uses. The compact body is suitable for retail honey, sauces and other high-viscosity products where ready-to-dispense presentation is preferred.</p>
              <p>Actual flow rate, squeeze force, valve opening pressure and cut-off depend on viscosity, temperature and filling level. Evaluate these points with a filled sample before approving commercial production.</p>
            </section>
            <section>
              <h3>Matched Stand-Up Valve Cap</h3>
              <p>We fit a black PP stand-up cap with a silicone valve to the 28-400 neck. The cap measures approximately 65 × 30 mm. Ask us to confirm the sealing arrangement for your order.</p>
              <p>Approve the bottle, cap and valve as one assembly. Testing should cover cap application, inversion, standing stability, leakage, dispensing, reclosure, drop handling and transport vibration using the actual honey.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs about 27 g. Keep the filling temperature below 60°C / 140°F. The maximum bottle temperature is approximately 67°C / 153°F.</p>
              <p>This bottle is not intended for hot filling. Avoid prolonged direct-sunlight exposure above approximately 35°C / 95°F, because excessive heat may deform the PET body. Validate the complete filled pack under the intended process and storage conditions.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>The maximum label area is approximately 46.67 mm long × 75.83 mm high. We can discuss labels, screen printing, heat transfers and shrink sleeves. Tell us your order quantity so we can check custom colour options.</p>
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
            <div className="a71-detail-cta" id="ordering"><p>For a quote or a G-104 sample, send us your target fill weight, preferred cap, order quantity and delivery destination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Valve Performance</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g104-additional-heading"><h2 id="g104-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g104-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g104-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Squeeze Bottle",
    text: "A similar upright format with a double-wall tamper-evident closure.",
  },
  {
    href: "/products/230ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/230ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 230 mL",
    title: "230 mL PET Honey Squeeze Bottle",
    text: "A smaller slim bottle with a yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact option with a silicone dispensing outlet for controlled portions.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "GF-018"],
  ["Water Capacity", "365 mL"],
  ["Brimful Capacity", "383 mL"],
  ["Reference Honey Fill", "Approximately 500 g; confirm with the actual honey and fill level"],
  ["Container Style", "Rounded upright honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "31 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 1 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Height", "141.5 mm"],
  ["Height to Shoulder", "121 mm"],
  ["Assembled Height", "151 mm"],
  ["Assembled Profile", "Approximately 76 mm maximum width × 151 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21.37 mm high"],
  ["Closure Styles", "38 mm flip-top cap; selected tamper-evident or larger flip-top options"],
  ["Standard Closure Colours", "Yellow or white"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "270 pieces"],
  ["Bottle Case Dimensions", "72 × 46.5 × 55 cm"],
  ["Bottle Case Net / Gross Weight", "8.1 kg / 9.6 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 38,070 sets; 40HQ: 92,880 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "365 mL water capacity for approximately 500 g reference honey fills",
  "Clear PET body presents the honey colour and fill level",
  "Rounded panelled profile provides grip and shelf presence",
  "Yellow hinged flip-top cap supports convenient reclosable dispensing",
  "37-400 neck is coordinated with the cap and 37 mm induction liner",
  "151 mm assembled height suits standard retail honey packs",
  "Custom labels, printing, colour and shrink-sleeve options",
  "We provide carton sizes and estimated container loads",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, closure style and induction-liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle365Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="gf018-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="GF-018 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="gf018-specifications-heading">Product Specifications</h2>
              <p>We pair the GF-018 bottle’s 37-400 neck with a yellow PP flip-top cap and a 37 mm foamed aluminium induction liner.</p>
              <p>Test the bottle on your filling line to check the seal and see how easily your honey flows through the cap.</p>
              <p>This bottle holds 365 mL of water at the nominal fill level and about 383 mL to the brim. For honey, start with about 500 g. Check the net weight and headspace at your filling temperature before printing labels.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Rounded Retail Honey Bottle</h3>
              <p>The assembled GF-018 is approximately 151 mm high with a maximum body width of about 76 mm. Rounded shoulders, recessed side panels and a stable base create a familiar squeeze-bottle format with good shelf visibility.</p>
              <p>Send us your artwork so we can check the label outline and barcode position on a sample.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The yellow PP hinged flip-top cap measures approximately 40 mm in diameter and 21.37 mm high. We also offer white caps.</p>
              <p>Use your usual capping equipment to set the application torque and adjust the induction sealer. Check the seal for leaks after storage and transport.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 31 g.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below <strong>60°C / 140°F</strong>. The maximum bottle temperature is approximately 67°C / 153°F. Protect empty bottles from prolonged sunlight and temperatures above 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>We can discuss custom colours, pressure-sensitive labels, screen printing, heat transfers and shrink sleeves for your order.</p>
              <p>We pack bottles and caps separately, with 270 bottles per carton and 1,200 caps per carton. We’ll confirm container quantities once we agree on the packing plan.</p>
              <p>Please include these details when you request a quote.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Test Your Sample Before Production</h3>
              <p>Before production, check the fill weight, dispensing, seal and label adhesion with your own honey. Let us know if you need to adjust the cap or label.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Ask us for a GF-018 sample. Include your order quantity and destination so we can quote pricing and freight.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="gf018-additional-heading"><h2 id="gf018-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="gf018-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="gf018-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

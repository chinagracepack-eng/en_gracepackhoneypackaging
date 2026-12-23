import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL PET Inverted Honey Bottle",
    text: "A smaller cap-down alternative with a stand-up silicone valve closure for controlled dispensing.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Squeeze Bottle",
    text: "An upright clear PET option with a matched double-wall tamper-evident cap and induction liner.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact upright bottle with a matched silicone dispensing outlet for controlled portions.",
  },
  {
    href: "/products/180ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/180ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 180 mL",
    title: "180 mL PET Honey Squeeze Bottle",
    text: "A compact rounded retail pack with a yellow flip-top cap and 37 mm induction liner.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-112"],
  ["Supply Status", "Private mould – permission from the mould owner required"],
  ["Water Capacity", "720 mL"],
  ["Brimful Capacity", "730 mL"],
  ["Reference Honey Fill", "Approximately 1 kg; confirm with the actual honey and fill level"],
  ["Container Style", "Large cap-down / inverted honey bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "47 g ± 1 g"],
  ["Closure Weight", "18.29 g ± 0.5 g"],
  ["Neck Finish", "37-400"],
  ["Closure Inner / Outer Diameter", "Approximately 91 mm / 93 mm"],
  ["Bottle Height", "188 mm"],
  ["Height to Shoulder", "172 mm"],
  ["Assembled Height", "196 mm"],
  ["Assembled Profile", "Approximately 91 mm diameter × 196 mm high"],
  ["Closure Dimensions", "Approximately 93 mm diameter × 37 mm high"],
  ["Closure Style", "Orange stand-up tamper-evident cap for inverted presentation"],
  ["Liner", "Ask us to confirm the liner and seal for your cap."],
  ["Maximum Label Area", "Approximately 78 mm wide × 130 mm high; confirm on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "72 pieces"],
  ["Bottle Case Dimensions", "59 × 41 × 38.5 cm"],
  ["Bottle Case Net / Gross Weight", "3.3 kg / 4.9 kg"],
  ["Cap Case Pack", "500 pieces"],
  ["Cap Case Dimensions", "70 × 47.5 × 28 cm"],
  ["Cap Case Net / Gross Weight", "9.3 kg / 10.8 kg"],
  ["Reference Container Loading", "20GP: 18,936 sets; 40HQ: 45,936 sets"],
  ["Minimum Order Quantity", "5,000 matched sets, subject to mould-owner approval"],
  ["Sample Lead Time", "Approximately 3 days when an authorised sample is available"],
] as const;

const keyBenefits = [
  "Large 720 mL water capacity for approximately 1 kg reference honey fills",
  "Cap-down presentation keeps viscous honey close to the dispensing outlet",
  "Wide orange stand-up closure creates a stable inverted display base",
  "The cap shows whether the bottle has been opened",
  "Clear PET body presents the honey colour and remaining quantity",
  "37-400 neck and closure must be approved as one matched assembly",
  "Large label panel supports retail branding and product information",
  "Export carton and container references support feasibility planning",
] as const;

const quotationDetails = [
  "Confirmation that the programme is authorised to use this private mould",
  "Target net weight, honey type and expected viscosity",
  "Required quantity and programme timing",
  "Filling temperature and production-line details",
  "Closure colour, tamper-evident and sealing requirements",
  "Decoration artwork, destination port and delivery requirements",
] as const;

export default function PetInvertedHoneyBottle720Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g112-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-112 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g112-specifications-heading">Product Specifications</h2>
              <p>We use a private mould for G-112. We need the mould owner’s permission before we can quote, send samples or start production.</p>
              <p>The wide orange tamper-evident cap supports the bottle upside down, keeping thick honey close to the opening.</p>
              <p>This bottle holds 720 mL of water at the nominal fill level and about 730 mL to the brim. For honey, start with about 1 kg. Check the net weight and headspace at your filling temperature before printing labels.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Large Cap-Down Format</h3>
              <p>The assembled G-112 is approximately 196 mm high with an approximately 91 mm maximum diameter. Its cap-down orientation uses gravity to keep honey near the outlet, supporting convenient dispensing of high-viscosity products.</p>
              <p>The maximum label area is approximately 78 mm wide × 130 mm high. Send us your artwork so we can check the label outline and barcode position on a sample.</p>
            </section>
            <section>
              <h3>Wide Stand-Up Tamper-Evident Cap</h3>
              <p>The orange PP closure measures approximately 93 mm in diameter and 37 mm high, forming a wide base for inverted presentation. We’ll check the cap threads and seal against the 37-400 neck on an authorised sample.</p>
              <p>We’ll confirm the sealing method with you. Test the filled bottle upside down for leaks and stability, then check how easily the cap opens and reseals.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 47 g and presents the colour and clarity of the honey.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below <strong>60°C / 140°F</strong>. The maximum bottle temperature is approximately 67°C / 153°F. Protect empty bottles from prolonged sunlight and temperatures above 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>Subject to authorisation, we can discuss custom colours, pressure-sensitive labels, screen printing, heat transfers and shrink sleeves for your order.</p>
              <p>Approve artwork dimensions, label position, adhesion and barcode scanning on an authorised current sample before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>We pack bottles and caps separately, with 72 bottles per carton and 500 caps per carton. We’ll confirm container quantities once we agree on the packing plan.</p>
              <p>To check availability or find a similar bottle, please send us the following details.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Test Your Sample Before Production</h3>
              <p>Before production, check the fill weight, dispensing, seal and label adhesion with your own honey. Let us know if you need to adjust the cap or label.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>If you don’t have authorisation for G-112, tell us your target fill weight and preferred cap. We’ll suggest a similar bottle you can order.</p><div><a href="#product-inquiry">Check Availability</a><a href="#g112-related-heading">View Alternatives</a><a href="#product-inquiry">Discuss Closure Requirements</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g112-additional-heading"><h2 id="g112-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g112-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g112-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

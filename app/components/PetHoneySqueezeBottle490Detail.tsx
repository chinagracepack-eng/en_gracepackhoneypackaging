import Link from "next/link";

const relatedProducts = [
  { href: "/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/", image: "/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp", meta: "PET · 365 mL", title: "365 mL PET Honey Squeeze Bottle", text: "A smaller rounded format with a yellow flip-top cap and induction liner." },
  { href: "/products/730ml-pet-honey-squeeze-bottle-flip-top-cap/", image: "/assets/honey-gallery/730ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp", meta: "PET · 730 mL", title: "730 mL PET Honey Squeeze Bottle", text: "A larger family-size format with the same convenient dispensing direction." },
  { href: "/products/230ml-pet-honey-squeeze-bottle-flip-top-cap/", image: "/assets/honey-gallery/230ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp", meta: "PET · 230 mL", title: "230 mL PET Honey Squeeze Bottle", text: "A compact upright pack for smaller of honey." },
] as const;

const additionalInformation = [
  ["Part Number", "YGS-SPP0519"],
  ["Water Capacity", "490 mL"],
  ["Brimful Capacity", "500 mL"],
  ["Reference Honey Fill", "Approximately 700 g; confirm with the actual honey and fill level"],
  ["Container Style", "Rounded shoulder honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle / Closure Material", "PET / PP"],
  ["Bottle / Closure Weight", "42 g ± 1 g / 6 g ± 0.5 g"],
  ["Neck Finish", "38-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle / Shoulder Height", "145 mm / 130 mm"],
  ["Assembled Height", "157 mm"],
  ["Assembled Profile", "Approximately 61 mm depth × 88.6 mm maximum width × 157 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21 mm high"],
  ["Closure", "Hinged flip-top cap; yellow standard, black or white options available"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Maximum Label Reference", "Approximately 45 mm wide × 91 mm high; verify the final die line"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle / Cap Case Pack", "192 bottles / 1,200 caps"],
  ["Bottle / Cap Case Dimensions", "75 × 48 × 50 cm / 50 × 40 × 30 cm"],
  ["Carton Weights", "We’ll confirm gross and net weights before calculating freight."],
  ["Reference Container Loading", "20GP: 27,000 sets; 40HQ: 65,000 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "490 mL water capacity for approximately 700 g of honey",
  "Clear PET body presents the honey colour and fill level",
  "Rounded shoulder profile provides grip and a broad front display panel",
  "Yellow hinged flip-top cap supports convenient reclosable dispensing",
  "38-400 neck is coordinated with the cap and 37 mm induction liner",
  "Compact 157 mm assembled height suits retail and food-service packs",
  "Bottle or cap colours, labels, printing and shrink sleeves available on request",
  "We can help you plan carton quantities and shipping",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, dispensing performance and induction-liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle490Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="spp0519-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="YGS-SPP0519 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="spp0519-specifications-heading">Product Specifications</h2>
              <p>We measure the 490 mL capacity of YGS-SPP0519 with water. The bottle holds about 500 mL when filled to the brim.</p>
              <p>Allow about 700 g of honey per bottle. To confirm the net weight, fill a sample at your usual temperature and leave the same space under the cap as you would in production.</p>
              <p>Try the hinged cap with your honey to check the flow and how easily the lid closes.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Rounded Retail Profile</h3>
              <p>The YGS-SPP0519 bottle is approximately 145 mm high, 130 mm to the shoulder and 157 mm high with the closure fitted. The bottle is approximately 61 mm deep by 88.6 mm at the widest point, creating a stable, easy-to-handle honey pack.</p>
              <p>The label panel measures up to about 45 mm wide by 91 mm high. We’ll check how your design fits below the rounded shoulders.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The yellow PP hinged flip-top cap measures approximately 40 mm in diameter and 21 mm high. Black and white caps are also available for this 38-400 neck.</p>
              <p>Use a filled sample to test the 37 mm foam-backed aluminium induction liner with your equipment. Check the seal before and after transport.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 42 g and the PP closure approximately 6 g.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Store empty bottles away from direct sunlight and avoid prolonged exposure to temperatures above 35°C (95°F).</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Ask us about custom bottle and cap colours, labels and screen printing. We can also discuss shrink sleeves.</p>
              <p>We pack 192 bottles per carton and 1,200 caps per separate carton. We’ll confirm carton weights and container loads for your shipment.</p>
              <p>Please include these details when you request a quote.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section><h3>Test a Sample with Your Honey</h3><p>Fill a sample with your honey and check the net weight, cap fit and seal. After storage and transport, check for leaks and make sure the label stays in place.</p></section>
            <div className="a71-detail-cta" id="ordering"><p>Ask us for a sample of YGS-SPP0519. Let us know which cap colour and sealing equipment you use.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="spp0519-additional-heading"><h2 id="spp0519-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="spp0519-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp0519-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

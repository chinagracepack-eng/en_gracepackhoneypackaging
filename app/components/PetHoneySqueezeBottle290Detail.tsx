import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact clear PET option with a silicone-controlled dispensing cap.",
  },
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL PET Inverted Honey Bottle",
    text: "A cap-down bottle with a black stand-up silicone valve closure.",
  },
  {
    href: "/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 365 mL",
    title: "365 mL PET Honey Squeeze Bottle",
    text: "A rounded upright bottle with a yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/230ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/230ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 230 mL",
    title: "230 mL PET Honey Squeeze Bottle",
    text: "A smaller upright format with a yellow flip-top dispensing cap.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "GF-037"],
  ["Water Capacity", "290 mL"],
  ["Brimful Capacity", "300 mL"],
  ["Reference Honey Fill", "Approximately 400 g; confirm with the actual honey and fill level"],
  ["Container Style", "Tall straight-sided honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP with T3 silicone valve"],
  ["Bottle Weight", "30.75 g ± 1 g"],
  ["Closure Weight", "13 g ± 0.5 g"],
  ["Cap Size", "38 mm"],
  ["Neck Inner / Outer Diameter", "50 mm / 53 mm"],
  ["Bottle Height", "159 mm"],
  ["Height to Shoulder", "146 mm"],
  ["Assembled Height", "171 mm"],
  ["Assembled Profile", "Approximately 52 mm maximum diameter × 171 mm high"],
  ["Closure Dimensions", "Approximately 53.42 mm diameter × 24.68 mm high"],
  ["Closure Style", "White hinged flip-top cap with T3 silicone dispensing valve"],
  ["Liner", "Ø37 mm foamed aluminium induction liner available as an option. Test with the valve cap"],
  ["Recommended Contents", "Honey and other liquid or viscous food products"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "363 pieces"],
  ["Bottle Case Dimensions", "61.5 × 52.5 × 48.5 cm"],
  ["Bottle Case Net / Gross Weight", "11.25 kg / 12.75 kg"],
  ["Cap Case Pack", "500 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 26 cm"],
  ["Cap Case Net / Gross Weight", "6.5 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 52,272 sets; 40HQ: 126,687 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "290 mL water capacity for approximately 400 g of honey",
  "Clear PET body presents the honey colour and fill level",
  "Tall straight-sided profile provides a clean label and display panel",
  "Wide white flip-top cap supports convenient reclosable dispensing",
  "T3 silicone valve helps control flow and reduce drips",
  "171 mm assembled height creates a slim shelf-efficient format",
  "Custom labels, printing, colour and shrink-sleeve options",
  "We can help you plan carton quantities and shipping",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, silicone-valve and liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle290Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="gf037-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="GF-037 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="gf037-specifications-heading">Product Specifications</h2>
              <p>We measure the 290 mL capacity of GF-037 with water. The bottle holds about 300 mL when filled to the brim.</p>
              <p>Allow about 400 g of honey per bottle. To confirm the net weight, fill a sample at your usual temperature and leave the same space under the cap as you would in production.</p>
              <p>Test the valve with your honey at its usual serving temperature. The thickness of the honey affects how much squeeze pressure you need.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Slim Straight-Sided Retail Format</h3>
              <p>With the cap fitted, GF-037 is approximately 171 mm high with a maximum bottle diameter of about 52 mm. Its cylindrical profile offers a generous vertical decoration area while keeping the pack easy to grip, dispense and arrange in retail cartons.</p>
              <p>Allow up to about 153 mm wide by 134 mm high for your label. We can check the seam and barcode position on a sample.</p>
            </section>
            <section>
              <h3>White Flip-Top Cap with T3 Silicone Valve</h3>
              <p>The white PP hinged flip-top cap measures approximately 53.42 mm in diameter and 24.68 mm high. The T3 silicone valve helps stop the flow when you release the bottle.</p>
              <p>We can help you test an optional 37 mm foam-backed aluminium induction liner. Check the cap, liner and valve together on your filling line.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 30.75 g.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Store empty bottles away from direct sunlight and avoid prolonged exposure to temperatures above 35°C (95°F).</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Ask us about custom bottle and cap colours, labels and screen printing. We can also discuss shrink sleeves.</p>
              <p>We pack 363 bottles per carton and 500 caps per separate carton. We’ll confirm carton weights and container loads for your shipment.</p>
              <p>Please include these details when you request a quote.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Test a Sample with Your Honey</h3>
              <p>Fill a sample with your honey and check the net weight, cap fit and seal. After storage and transport, check for leaks and make sure the label stays in place.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Ask us for a sample of GF-037. Tell us whether you want to test the valve with an induction liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Valve and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="gf037-additional-heading"><h2 id="gf037-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="gf037-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="gf037-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

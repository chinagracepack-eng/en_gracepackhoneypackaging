import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/180ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/180ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 180 mL",
    title: "180 mL PET Honey Squeeze Bottle",
    text: "A smaller rounded retail pack with the same 37-400 neck family and a matched yellow flip-top cap.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A straight-sided 250 mL alternative with a matched silicone dispensing outlet.",
  },
  {
    href: "/products/160ml-pet-honey-bear-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",
    meta: "PET · 160 mL",
    title: "160 mL PET Honey Bear Bottle",
    text: "A character-shaped option with a yellow flip-top cap for compact retail and gift packs.",
  },
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL Inverted Honey Bottle",
    text: "A larger cap-down format with a stand-up silicone valve closure for ready dispensing.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-111"],
  ["Water Capacity", "250 mL"],
  ["Brimful Capacity", "265 mL"],
  ["Reference Honey Fill", "Approximately 350 g; confirm with the actual honey and fill level"],
  ["Container Style", "Character-shaped honey bear squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "22 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 0.5 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Height", "138 mm"],
  ["Height to Shoulder", "121 mm"],
  ["Assembled Height", "148 mm"],
  ["Assembled Profile", "Approximately 63 mm diameter × 148 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21.37 mm high"],
  ["Closure Styles", "38 mm flip-top cap; tamper-evident flip-top option; selected larger flip-top option"],
  ["Standard Closure Colours", "Yellow or white"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Maximum Label Area", "Approximately 33 mm wide × 41 mm high; confirm on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "270 pieces"],
  ["Bottle Case Dimensions", "56 × 51.5 × 43 cm"],
  ["Bottle Case Net / Gross Weight", "7.04 kg / 8.54 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 54,810 sets; 40HQ: 147,690 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available stock sample"],
] as const;

const keyBenefits = [
  "Clear PET body keeps the honey colour and remaining quantity visible",
  "250 mL water capacity suits approximately 350 g reference honey fills",
  "Bear-shaped body and broad base create a distinctive, comfortable retail bottle",
  "Hinged flip-top cap supports convenient, reclosable dispensing",
  "37-400 neck is coordinated with the cap and 37 mm induction liner",
  "Choose a yellow or white cap",
  "Labels, printing and selected colour customisation are available",
  "Carton and container-loading references support wholesale export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and programme timing",
  "Filling temperature and production-line details",
  "Preferred cap colour, closure style and liner type",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle250FlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g111-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-111 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g111-specifications-heading">Product Specifications</h2>
              <p>We pair the G-111 bottle’s 37-400 neck with a yellow PP flip-top cap and a 37 mm foamed aluminium induction liner.</p>
              <p>Test the bottle on your filling line to check the seal and see how easily your honey flows through the cap.</p>
              <p>This bottle holds 250 mL of water at the nominal fill level and about 265 mL to the brim. For honey, start with about 350 g. Check the net weight and headspace at your filling temperature before printing labels.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Honey Bear Retail Profile</h3>
              <p>The G-111 has an approximately 63 mm maximum diameter and a 148 mm assembled height. Its bear-shaped body provides a comfortable grip and a strong shelf silhouette for small honey packs, gift selections and speciality retail programmes.</p>
              <p>The maximum label area is approximately 33 mm wide × 41 mm high. Send us your artwork so we can check the label outline and barcode position on a sample.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The standard closure is a yellow PP hinged flip-top cap measuring approximately 40 mm in diameter and 21.37 mm high. We also offer white caps. Ask us to check fit if you need a larger or tamper-evident cap.</p>
              <p>Use your usual capping equipment to set the application torque and adjust the induction sealer. Check the seal for leaks after storage and transport.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 22 g and presents the colour and clarity of the honey.</p>
              <p>Do not hot-fill this bottle. Keep machine filling below <strong>60°C / 140°F</strong>. The maximum bottle temperature is approximately 67°C / 153°F. Protect empty bottles from prolonged sunlight and temperatures above 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>We can discuss custom colours, pressure-sensitive labels, screen printing, heat transfers and shrink sleeves for your order.</p>
              <p>Approve artwork dimensions, label position, adhesion and barcode scanning on a current sample before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>We pack bottles and caps separately, with 270 bottles per carton and 1,200 caps per carton. We’ll confirm container quantities once we agree on the packing plan.</p>
              <p>Please include these details when you request a quote.</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Test Your Sample Before Production</h3>
              <p>Before production, check the fill weight, dispensing, seal and label adhesion with your own honey. Let us know if you need to adjust the cap or label.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Ask us for a G-111 sample. Include your order quantity and destination so we can quote pricing and freight.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g111-additional-heading"><h2 id="g111-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g111-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g111-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

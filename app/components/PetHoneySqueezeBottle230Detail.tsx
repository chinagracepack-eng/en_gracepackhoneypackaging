import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/180ml-pet-honey-squeeze-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/180ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",
    meta: "PET · 180 mL",
    title: "180 mL PET Honey Squeeze Bottle",
    text: "A smaller rounded upright bottle with a matched yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A larger upright option with a matched silicone dispensing outlet for controlled portions.",
  },
  {
    href: "/products/160ml-pet-honey-bear-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",
    meta: "PET · 160 mL",
    title: "160 mL PET Honey Bear Bottle",
    text: "A compact character-shaped pack with a yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Squeeze Bottle",
    text: "A larger upright bottle with a double-wall tamper-evident cap for approximately 500 g honey packs.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-41 (230 mL specification)"],
  ["Water Capacity", "230 mL"],
  ["Brimful Capacity", "243 mL"],
  ["Reference Honey Fill", "Approximately 320 g; confirm with the actual honey and fill level"],
  ["Container Style", "Compact upright honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "22.33 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 0.5 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Height", "138 mm"],
  ["Height to Shoulder", "122 mm"],
  ["Assembled Height", "148 mm"],
  ["Assembled Profile", "Approximately 52 mm diameter × 148 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21.4 mm high"],
  ["Closure Styles", "38 mm flip-top cap; tamper-evident flip-top route; selected larger flip-top route"],
  ["Standard Closure Colour", "Yellow"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Maximum Label Area", "Approximately 34 mm wide × 43 mm high; confirm on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "240 pieces"],
  ["Bottle Case Dimensions", "71 × 46 × 34 cm"],
  ["Bottle Case Net / Gross Weight", "5.3 kg / 6.8 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 54,720 sets; 40HQ: 132,720 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available current sample"],
] as const;

const keyBenefits = [
  "230 mL water capacity for approximately 320 g reference honey fills",
  "Slim clear PET body presents the honey colour and remaining quantity",
  "Hinged yellow flip-top cap supports convenient reclosable dispensing",
  "37-400 neck is coordinated with the cap and 37 mm induction liner",
  "Compact 148 mm assembled height suits smaller retail honey packs",
  "Defined label panel supports concise front-of-pack branding",
  "Custom labels, printing, colour and shrink-sleeve options",
  "Recorded carton and container data supports wholesale export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and delivery schedule",
  "Filling temperature and production-line details",
  "Cap colour, closure style and induction-liner requirements",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle230Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g41-230-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-41 230 mL product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g41-230-specifications-heading">Product Specifications</h2>
              <p>This G-41 specification combines a clear 230 mL PET honey squeeze bottle with a matched yellow PP flip-top cap and Ø37 mm foamed aluminium induction liner. Its slim upright profile suits compact retail honey packs while keeping the honey colour and remaining quantity visible.</p>
              <p>The stated 230 mL capacity is measured with water; brimful capacity is approximately 243 mL. Approximately 320 g is a useful reference honey fill, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
              <p>The bottle, cap and liner should be approved as one assembled pack so thread fit, dispensing, induction sealing and transport performance can be checked before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Slim Upright Retail Format</h3>
              <p>The assembled bottle is approximately 148 mm high and 52 mm in diameter. Its narrow waist and rounded shoulders create a familiar squeeze-bottle profile that is comfortable to hold and economical to display.</p>
              <p>The recorded maximum label area is approximately 34 mm wide × 43 mm high. Confirm the final die line, orientation and barcode position on a current production sample before artwork approval.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The yellow PP hinged flip-top cap measures approximately 40 mm in diameter and 21.4 mm high. The bottle uses a 37-400 neck finish with recorded inner and outer diameters of approximately 38 mm and 40 mm.</p>
              <p>A Ø37 mm foamed aluminium induction liner is the recorded sealing route. Establish induction settings, cap application, seal integrity, flow, clean cutoff, reclosure and leakage performance with the actual bottle, cap, liner and honey.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 22.33 g. Bottle height is approximately 138 mm, shoulder height is 122 mm and assembled height is 148 mm.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Decoration and Export Planning</h3>
              <p>Customisation routes may include bottle or cap colours, pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Approve artwork dimensions, label adhesion and barcode scanning on a current assembled sample.</p>
              <p>Bottles and caps are packed separately: 240 bottles per carton and 1,200 caps per carton. Reference loading is 54,720 matched sets in a 20GP container or 132,720 sets in a 40HQ container. Final quantities depend on the approved cap, liner, carton arrangement and loading plan.</p>
              <p>For an accurate quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, cap, liner and decoration as one filled package. Trials should cover net weight, headspace, squeeze force, flow, cutoff, reclosure, induction-seal integrity, label adhesion, storage and transport.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, cap colour, decoration and destination so we can confirm the complete 230 mL G-41 pack.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g41-230-additional-heading"><h2 id="g41-230-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g41-230-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g41-230-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

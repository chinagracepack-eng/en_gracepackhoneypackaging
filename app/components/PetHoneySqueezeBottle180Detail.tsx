import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/160ml-pet-honey-bear-bottle-flip-top-cap/",
    image: "/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",
    meta: "PET · 160 mL",
    title: "160 mL PET Honey Bear Bottle",
    text: "A compact character-shaped alternative with a matched yellow flip-top cap and induction liner.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A larger upright pack with a matched silicone dispensing outlet for controlled portions.",
  },
  {
    href: "/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",
    image: "/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Squeeze Bottle",
    text: "An upright clear PET option with a double-wall tamper-evident cap for approximately 500 g honey packs.",
  },
  {
    href: "/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",
    image: "/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",
    meta: "PET · 320 mL",
    title: "320 mL Inverted Honey Bottle",
    text: "A cap-down alternative with a broad stand-up valve closure for ready-to-dispense presentation.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-109"],
  ["Water Capacity", "180 mL"],
  ["Brimful Capacity", "193 mL"],
  ["Reference Honey Fill", "Approximately 250 g; confirm with the actual honey and fill level"],
  ["Container Style", "Compact upright honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "22 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 1 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Height", "112 mm"],
  ["Height to Shoulder", "91.7 mm"],
  ["Assembled Height", "122 mm"],
  ["Assembled Profile", "Approximately 65 mm diameter × 122 mm high"],
  ["Closure Dimensions", "Approximately 40 mm diameter × 21.4 mm high"],
  ["Closure Styles", "38 mm flip-top cap; tamper-evident flip-top route; selected larger flip-top route"],
  ["Standard Closure Colours", "Yellow or white"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Label Area", "Shaped panel; confirm the artwork template on a current sample"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Recommended Filling Temperature", "Below 60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "400 pieces"],
  ["Bottle Case Dimensions", "62 × 46 × 45 cm"],
  ["Bottle Case Net / Gross Weight", "8.8 kg / 10 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 75,200 sets; 40HQ: 183,200 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available stock sample"],
] as const;

const keyBenefits = [
  "Clear PET body presents the honey colour and remaining quantity",
  "Compact 180 mL water capacity for approximately 250 g reference honey fills",
  "Broad rounded body provides a distinctive small-format retail presentation",
  "Hinged flip-top cap supports convenient, reclosable dispensing",
  "37-400 neck is coordinated with the cap and 37 mm liner",
  "Yellow or white closure routes support different brand directions",
  "Label, printing and colour-customisation routes are available",
  "Carton and container-loading references support wholesale export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Required quantity and programme timing",
  "Filling temperature and production-line details",
  "Preferred cap colour, closure style and liner route",
  "Label, printing or shrink-sleeve artwork",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle180Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g109-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-109 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g109-specifications-heading">Product Specifications</h2>
              <p>Model G-109 combines a clear 180 mL PET honey squeeze bottle with a matched yellow PP flip-top cap and Ø37 mm foamed aluminium induction liner. Its compact rounded profile provides a distinctive presentation for small retail honey packs, samples and gift selections.</p>
              <p>The stated 180 mL capacity is measured with water; brimful capacity is approximately 193 mL. Approximately 250 g is a useful reference honey fill, but the final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p>
              <p>The bottle, cap and liner should be approved as one assembled pack so thread fit, dispensing, sealing and transport performance can be checked before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Compact Rounded Retail Format</h3>
              <p>The G-109 has a broad rounded body with a compact 122 mm assembled height. The shape provides an alternative to narrow cylindrical squeeze bottles while remaining comfortable to hold and easy to present on a retail shelf.</p>
              <p>The body uses a shaped decoration panel rather than a simple rectangular wrap area. Confirm the final label outline, orientation and barcode position on a current production sample before artwork approval.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The standard closure is a yellow PP hinged flip-top cap measuring approximately 40 mm in diameter and 21.4 mm high. White is also recorded as a standard colour direction, with additional tamper-evident and larger flip-top routes subject to matching and confirmation.</p>
              <p>A Ø37 mm foamed aluminium induction liner is the recorded sealing route. Establish induction settings, cap application and seal integrity with the actual bottle, cap, liner and honey. Test flow, cutoff, reclosure and leakage under realistic use and transport conditions.</p>
            </section>
            <section>
              <h3>Clear PET and Temperature Limits</h3>
              <p>The clear PET bottle weighs approximately 22 g and keeps the colour and clarity of the honey visible. Bottle height is approximately 112 mm, with a shoulder height of 91.7 mm and an assembled height of 122 mm.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>Available customization routes may include pressure-sensitive labels, silk-screen printing, heat-transfer decoration, shrink sleeves and selected bottle or cap colours.</p>
              <p>Approve artwork dimensions, label position, adhesion and barcode scanning on a current sample before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Export Planning</h3>
              <p>Bottles and caps are packed separately: 400 bottles per carton and 1,200 caps per carton. Reference loading is 75,200 matched sets in a 20GP container or 183,200 sets in a 40HQ container. Final quantities depend on the approved cap, liner, carton arrangement and loading plan.</p>
              <p>For an accurate quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Complete Filled Pack</h3>
              <p>Approve the bottle, cap, liner and decoration as one filled package. Trials should cover net weight, headspace, squeeze force, flow, clean cutoff, reclosure, seal integrity, label adhesion, storage and transport. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Tell us your honey viscosity, target fill, quantity, cap colour, decoration and destination. We will confirm the complete G-109 bottle, cap and liner specification before sampling or production.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Discuss Cap and Liner</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g109-additional-heading"><h2 id="g109-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g109-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g109-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

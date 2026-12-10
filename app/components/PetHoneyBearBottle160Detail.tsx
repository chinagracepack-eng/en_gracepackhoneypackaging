import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/pet-honey-bear-bottle-250ml/",
    image: "/assets/honey/bear-g41-960.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Bear Bottle",
    text: "A larger clear bear-shaped bottle for approximately 350 g honey packs.",
  },
  {
    href: "/products/pet-honey-bear-bottle-320ml/",
    image: "/assets/honey/bear-g05-960.webp",
    meta: "PET · 320 mL",
    title: "320 mL PET Honey Bear Bottle",
    text: "A generous bear format for approximately 450 g honey fills and retail display.",
  },
  {
    href: "/products/pet-honey-bear-bottle-options/",
    image: "/assets/honey/catalog-ygs-spp2051-15-960.webp",
    meta: "PET · 60–360 mL",
    title: "PET Honey Bear Bottle Options",
    text: "Compare five bear-shaped formats, capacities and model-matched closure routes.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A straight-sided alternative with a matched cap and silicone dispensing outlet.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "G-02"],
  ["Water Capacity", "160 mL"],
  ["Brimful Capacity", "170 mL"],
  ["Reference Honey Fill", "Approximately 225 g; confirm with a filled sample"],
  ["Bottle Style", "Compact bear-shaped honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "22.6 g ± 1 g"],
  ["Closure Weight", "5.83 g ± 1 g"],
  ["Neck Finish", "37-400"],
  ["Neck Inner / Outer Diameter", "38 mm / 40 mm"],
  ["Bottle Diameter", "51 mm"],
  ["Bottle Height", "115.6 mm"],
  ["Height to Shoulder", "97 mm"],
  ["Assembled Height", "126 mm"],
  ["Closure Dimensions", "40 mm diameter × 21.4 mm height"],
  ["Closure Style", "Yellow hinged flip-top dispensing cap"],
  ["Standard Closure Colours", "Yellow or white"],
  ["Liner", "Ø37 mm foamed aluminium induction liner"],
  ["Maximum Reference Label Area", "35 mm L × 40 mm H"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Maximum Filling Temperature", "60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "320 pieces"],
  ["Bottle Case Dimensions", "60 × 40 × 41 cm"],
  ["Bottle Case Net / Gross Weight", "7.2 kg / 8.7 kg"],
  ["Cap Case Pack", "1,200 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 78,400 sets; 40HQ: 190,400 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available stock sample"],
] as const;

const keyBenefits = [
  "Recognisable bear shape creates an immediate honey association",
  "Clear PET body keeps the honey colour and clarity visible",
  "Compact 160 mL water capacity for approximately 225 g honey packs",
  "Hinged flip-top cap supports convenient, reclosable dispensing",
  "37-400 neck is coordinated with the cap and 37 mm liner",
  "Small footprint suits gift sets, market stalls and retail shelves",
  "Label, printing and colour-customisation routes are available",
  "Carton and container-loading references support export planning",
] as const;

const quotationDetails = [
  "Target net weight, honey type and expected viscosity",
  "Order quantity",
  "Filling temperature and production-line details",
  "Preferred cap colour and liner route",
  "Label or decoration method",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneyBearBottle160Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="g02-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="G-02 product information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="g02-specifications-heading">Product Specifications</h2>
              <p>Model G-02 combines a clear 160 mL PET bear bottle with a matched yellow PP flip-top cap and Ø37 mm foamed induction liner. The moulded character shape makes the pack easy to recognise as honey, while the compact format is practical for farmers’ markets, gift selections and retail shelves.</p>
              <p>The bottle holds 160 mL of water to its stated capacity and 170 mL when filled to the brim. Approximately 225 g is a useful reference honey fill, but the final saleable net weight must be confirmed with the intended honey, filling temperature, headspace and approved fill level.</p>
              <p>We coordinate the bottle, cap and liner as one pack so the thread fit, seal, dispensing action and packing arrangement can be checked before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{keyBenefits.map((benefit)=><li key={benefit}>{benefit}</li>)}</ul></section>
            <section>
              <h3>Designed for Recognisable Honey Packs</h3>
              <p>The bear silhouette gives the G-02 a traditional honey cue without relying on a large label. Its compact 51 mm body is easy to hold and gives smaller-format honey packs a friendly shelf presence.</p>
              <p>The moulded shape leaves less uninterrupted label space than a straight-sided bottle. Use the 35 mm × 40 mm reference area as a starting point, then confirm the final artwork position and barcode readability on a current sample.</p>
            </section>
            <section>
              <h3>Matched Flip-Top Cap and Induction Liner</h3>
              <p>The standard closure is a yellow PP hinged flip-top cap, measuring approximately 40 mm in diameter and 21.4 mm high. White is also recorded as a standard colour direction. The cap opens for dispensing and closes over the outlet for everyday reclosure.</p>
              <p>A Ø37 mm foamed aluminium induction liner is the recorded sealing route. Induction settings, cap application and seal integrity must be established with the actual bottle, cap, liner and honey. Test flow, cutoff, reclosure and leakage under realistic use and transport conditions.</p>
            </section>
            <section>
              <h3>Clear PET Bottle</h3>
              <p>The 22.6 g clear PET bottle displays the colour of the honey while remaining lightweight for packing and transport. Its bottle height is 115.6 mm, and the assembled pack is approximately 126 mm high.</p>
              <p>This bottle is not intended for hot filling. Keep machine filling at or below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
            </section>
            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>The maximum reference label area is 35 mm long × 40 mm high. Available decoration routes include pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Bottle and cap colours can also be reviewed against order quantity and production feasibility.</p>
              <p>Approve artwork dimensions, label position, adhesion and barcode scanning on a current production sample before bulk printing.</p>
            </section>
            <section>
              <h3>Carton Packing and Shipment Planning</h3>
              <p>Bottles and caps are packed separately: 320 bottles per carton and 1,200 caps per carton. Reference loading is 78,400 assembled sets in a 20GP container or 190,400 sets in a 40HQ container. Final quantities depend on the approved cap, liner, carton arrangement and shipment plan.</p>
              <p>For a useful quotation, please include:</p><ul>{quotationDetails.map((detail)=><li key={detail}>{detail}</li>)}</ul>
            </section>
            <section>
              <h3>Confirm the Filled Pack Before Production</h3>
              <p>We recommend approving the bottle, cap, liner and decoration as one filled pack. The trial should cover net weight, headspace, squeeze force, flow, clean cutoff, reclosure, seal integrity, label adhesion, storage and transport. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Send us your honey, target fill, cap colour, decoration and destination details, and we will prepare the G-02 sample and quotation around the complete pack.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request a Sample</a><a href="#product-inquiry">Ask About the Cap</a><a href="#product-inquiry">Discuss Labels and Packing</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="g02-additional-heading"><h2 id="g02-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{additionalInformation.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="g02-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g02-related-heading">Related Products</h2></div><div className="a71-related-grid">{relatedProducts.map((product)=><Link href={product.href} key={product.href}><img src={product.image} width="768" height="512" loading="lazy" alt={product.title}/><div><p className="meta">{product.meta}</p><h3>{product.title}</h3><p>{product.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
  </>;
}

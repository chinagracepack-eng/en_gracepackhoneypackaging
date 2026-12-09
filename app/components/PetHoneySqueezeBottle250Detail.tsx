import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/ribbed-honey-squeeze-bottle-180ml/",
    image: "/assets/honey/squeeze-g07-960.webp",
    meta: "PET · 180 mL",
    title: "180 mL Ribbed Honey Squeeze Bottle",
    text: "A compact clear PET bottle with side grips, a flat label panel and a matched flip-top dispensing cap.",
  },
  {
    href: "/products/hexagon-honey-squeeze-bottle-360ml/",
    image: "/assets/honey/hexagon-squeeze-a66-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL Hexagon Honey Squeeze Bottle",
    text: "A faceted honey bottle with broad label faces and a pointed dispensing cap for distinctive retail packs.",
  },
  {
    href: "/products/oval-inverted-honey-bottle/",
    image: "/assets/honey/catalog-g-12-30-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL Oval Inverted Honey Bottle",
    text: "A cap-down oval format designed for controlled honey dispensing with the closure and valve selected together.",
  },
  {
    href: "/products/honey-bottle-360ml/",
    image: "/assets/honey/honey-bottle-360ml-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL PET Honey Bottle",
    text: "A clear upright oval bottle for approximately 500 g honey packs with a coordinated PP closure route.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "A71"],
  ["Water Capacity", "250 mL"],
  ["Brimful Capacity", "265 mL"],
  ["Bottle Style", "Straight-sided honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP cap with silicone dispensing outlet"],
  ["Bottle Weight", "23 g ± 1 g"],
  ["Closure Weight", "8.4 g ± 1 g"],
  ["Neck Finish", "41-400"],
  ["Neck Inner / Outer Diameter", "41.5 mm / 45 mm"],
  ["Bottle Diameter", "54 mm"],
  ["Bottle Height", "134 mm"],
  ["Assembled Height", "161.8 mm"],
  ["Closure Dimensions", "44.6 mm diameter × 42.6 mm height"],
  ["Standard Closure Colours", "Red or black"],
  ["Liner", "Ø40.5 mm foamed induction liner"],
  ["Maximum Reference Label Area", "65 mm L × 65 mm H"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Maximum Filling Temperature", "60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "420 pieces"],
  ["Bottle Case Dimensions", "80.5 × 48.5 × 42 cm"],
  ["Bottle Case Net / Gross Weight", "9.7 kg / 10.9 kg"],
  ["Cap Case Pack", "600 pieces"],
  ["Cap Case Dimensions", "40 × 34 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7.2 kg / 8.4 kg"],
  ["Reference Pallet Size", "121 × 101 × 222 cm"],
  ["Reference Pallet Net / Gross Weight", "254.5 kg / 284.5 kg"],
  ["Reference Container Loading", "20GP: 60,900 sets; 40HQ: 148,260 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available stock sample"],
] as const;

const keyBenefits = [
  "Clear PET body keeps the honey visible on shelf",
  "250 mL water capacity with 265 mL brimful capacity",
  "Straight 54 mm body provides a practical label area",
  "41-400 neck is paired with the specified dispensing closure",
  "Silicone outlet supports controlled squeeze dispensing",
  "Foamed induction liner provides a defined sealing route",
  "Red or black closure options are available",
  "Bottle and closure colours can be reviewed for production",
  "Suitable for branded retail, foodservice and private-label honey packs",
] as const;

const quotationDetails = [
  "Required order quantity",
  "Honey type and target net weight",
  "Filling temperature and line speed",
  "Preferred cap colour",
  "Label or decoration method",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneySqueezeBottle250Detail() {
  return (
    <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="a71-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="A71 product information">
          <a className="active" href="#specifications">Specifications</a>
        </nav>

        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="a71-specifications-heading">Product Specifications</h2>
              <p>Model A71 combines a clear 250 mL PET bottle with a matched 41-400 dispensing cap, silicone outlet and foamed induction liner. The straight cylindrical body gives honey brands a clean front-facing label area, while the squeeze closure supports controlled serving at home, in cafés and in foodservice settings.</p>
              <p>The bottle holds 250 mL of water to its stated capacity and 265 mL when filled to the brim. Honey is sold by net weight, so the final grams per pack must be confirmed with the intended honey, filling temperature, headspace and approved fill level.</p>
              <p>We supply the bottle, cap and liner as one coordinated set so the thread fit, seal and dispensing performance can be checked together before production.</p>
            </section>

            <section>
              <h3>Key Benefits</h3>
              <ul>{keyBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
            </section>

            <section>
              <h3>Designed for Honey and Viscous Products</h3>
              <p>A71 is designed for honey, syrups and other high-viscosity products that can be dispensed through a silicone squeeze outlet. Its upright format is easy to handle and gives the pack a compact shelf footprint without hiding the colour and clarity of the product.</p>
              <p>Before confirming the closure, we recommend testing the actual filled pack for squeeze force, flow rate, portion control, clean cutoff, reclosure and leakage. Product viscosity changes with temperature, so room-temperature and expected in-use conditions should both be represented in the trial.</p>
            </section>

            <section>
              <h3>Matched Cap and Induction Liner</h3>
              <p>The standard closure is a PP cap with a silicone dispensing outlet. Recorded standard colours are red and black. The cap is paired with a Ø40.5 mm foamed induction liner to provide a defined sealing route for the assembled pack.</p>
              <p>Induction settings, closure application and seal integrity must be established with the actual bottle, cap, liner and honey. An approved filled sample is the practical reference for leakage checks, transport trials and repeat orders.</p>
            </section>

            <section>
              <h3>Clear PET Bottle</h3>
              <p>The 23 g PET bottle is clear, lightweight and suited to products where colour and clarity support shelf presentation. Its 54 mm cylindrical body and 134 mm bottle height make it straightforward to guide through filling, labelling and packing equipment.</p>
              <p>This bottle is not intended for hot filling. Keep the filling temperature at or below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Empty PET bottles should also be protected from prolonged direct sunlight and temperatures above approximately 35°C / 95°F, which may deform the container.</p>
            </section>

            <section>
              <h3>Labels and Custom Decoration</h3>
              <p>The maximum reference label area is 65 mm long × 65 mm high. Available decoration routes include pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Bottle and cap colours can also be reviewed against order quantity and production feasibility.</p>
              <p>Artwork dimensions, label position and adhesion should be approved on a current bottle sample before printing the production run.</p>
            </section>

            <section>
              <h3>Carton Packing and Shipment Planning</h3>
              <p>Bottles and caps are packed separately: 420 bottles per carton and 600 caps per carton. Reference loading is 60,900 assembled sets in a 20GP container or 148,260 sets in a 40HQ container. Final quantities depend on the approved component combination, carton arrangement and shipment plan.</p>
              <p>For a useful quotation, please include:</p>
              <ul>{quotationDetails.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </section>

            <section>
              <h3>Confirm the Filled Pack Before Production</h3>
              <p>We recommend approving the bottle, cap, liner and decoration as one filled pack. The trial should cover net weight, headspace, cap fit, seal integrity, dispensing, label adhesion, storage and transport conditions. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
            </section>

            <div className="a71-detail-cta" id="ordering">
              <p>Send us your honey, target fill, cap colour, decoration and destination details, and we will prepare the A71 sample and quotation around the complete pack.</p>
              <div>
                <a href="#product-inquiry">Request a Quote</a>
                <a href="#product-inquiry">Request a Sample</a>
                <a href="#product-inquiry">Ask About Cap Colours</a>
                <a href="#product-inquiry">Discuss Labels and Packing</a>
              </div>
            </div>
          </article>

          <aside className="a71-additional-information" aria-labelledby="a71-additional-heading">
            <h2 id="a71-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap">
              <table>
                <tbody>
                  {additionalInformation.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section" aria-labelledby="a71-related-heading">
      <div className="wrap">
        <div className="bear320-centered">
          <h2 id="a71-related-heading">Related Products</h2>
        </div>
        <div className="a71-related-grid">
          {relatedProducts.map((product) => (
            <Link href={product.href} key={product.href}>
              <img src={product.image} width="768" height="512" loading="lazy" alt={product.title} />
              <div>
                <p className="meta">{product.meta}</p>
                <h3>{product.title}</h3>
                <p>{product.text}</p>
                <span className="text-link">View specifications</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}

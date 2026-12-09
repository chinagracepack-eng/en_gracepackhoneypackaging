import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A compact straight-sided bottle with a matched PP cap and silicone dispensing outlet.",
  },
  {
    href: "/products/hexagon-honey-squeeze-bottle-360ml/",
    image: "/assets/honey/hexagon-squeeze-a66-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL Hexagon Honey Squeeze Bottle",
    text: "A faceted bottle with broad label faces and a pointed dispensing cap for distinctive retail packs.",
  },
  {
    href: "/products/oval-inverted-honey-bottle/",
    image: "/assets/honey/catalog-g-12-30-960.webp",
    meta: "PET · 360 mL",
    title: "360 mL Oval Inverted Honey Bottle",
    text: "A cap-down oval format designed for controlled honey dispensing with the valve and closure selected together.",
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
  ["Part Number", "F-001"],
  ["Water Capacity", "360 mL"],
  ["Brimful Capacity", "380 mL"],
  ["Reference Honey Fill", "Approximately 500 g; confirm with a filled sample"],
  ["Bottle Style", "Tall straight-sided honey squeeze bottle"],
  ["Bottle Colour", "Clear"],
  ["Bottle Material", "PET"],
  ["Closure Material", "PP"],
  ["Bottle Weight", "30.5 g ± 1 g"],
  ["Closure Weight", "8.3 g ± 1 g"],
  ["Neck Finish", "38-410"],
  ["Neck Inner / Outer Diameter", "38 mm / 41.6 mm"],
  ["Bottle Diameter", "58 mm"],
  ["Height to Shoulder", "149.7 mm"],
  ["Assembled Height", "172 mm"],
  ["Closure Dimensions", "41.5 mm diameter × 33 mm height"],
  ["Closure Style", "37 mm double-wall tamper-evident cap"],
  ["Standard Closure Colour", "Clear"],
  ["Liner", "Ø37 mm foamed induction liner"],
  ["Maximum Reference Label Area", "180 mm L × 120 mm H"],
  ["Recommended Contents", "Honey and other high-viscosity liquids"],
  ["Maximum Filling Temperature", "60°C / 140°F"],
  ["Maximum Bottle Temperature", "Approximately 67°C / 153°F"],
  ["Bottle Case Pack", "208 pieces"],
  ["Bottle Case Dimensions", "71.5 × 49.5 × 34.5 cm"],
  ["Bottle Case Net / Gross Weight", "7.8 kg / 9.3 kg"],
  ["Cap Case Pack", "1,000 pieces"],
  ["Cap Case Dimensions", "50 × 40 × 30 cm"],
  ["Cap Case Net / Gross Weight", "7 kg / 8 kg"],
  ["Reference Container Loading", "20GP: 43,264 sets; 40HQ: 128,960 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available stock sample"],
] as const;

const keyBenefits = [
  "Clear PET body keeps the honey visible on shelf",
  "360 mL water capacity with 380 mL brimful capacity",
  "Approximately 500 g reference honey fill",
  "Straight 58 mm body supports a generous label area",
  "38-410 neck is paired with the specified 37 mm closure",
  "Double-wall cap provides a defined tamper-evident format",
  "Foamed induction liner supports the selected sealing route",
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

export default function PetHoneySqueezeBottle360Detail() {
  return (
    <>
      <section className="a71-specification-region" id="specifications" aria-labelledby="f001-specifications-heading">
        <div className="wrap a71-specification-shell">
          <nav className="a71-specification-tabs" aria-label="F-001 product information">
            <a className="active" href="#specifications">Specifications</a>
          </nav>

          <div className="a71-specification-panel">
            <article className="a71-product-copy">
              <section>
                <h2 id="f001-specifications-heading">Product Specifications</h2>
                <p>Model F-001 combines a clear 360 mL PET bottle with a matched 38-410 double-wall tamper-evident PP cap and foamed induction liner. The tall cylindrical body gives honey brands a generous label area and a compact shelf footprint for retail, breakfast service and foodservice packs.</p>
                <p>The bottle holds 360 mL of water to its stated capacity and 380 mL when filled to the brim. It is suitable as a starting point for an approximately 500 g honey pack, but the final saleable net weight must be confirmed with the intended honey, filling temperature, headspace and approved fill level.</p>
                <p>We supply the bottle, cap and liner as one coordinated set so the thread fit, seal and dispensing performance can be checked together before production.</p>
              </section>

              <section>
                <h3>Key Benefits</h3>
                <ul>{keyBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
              </section>

              <section>
                <h3>Designed for Upright Honey Packs</h3>
                <p>F-001 is designed for honey, syrups and other high-viscosity products that suit an upright squeeze bottle. Its clear, straight-sided format makes the honey colour easy to see and leaves a broad uninterrupted surface for front, back or wraparound artwork.</p>
                <p>Before confirming the pack, test the actual honey for squeeze force, flow rate, portion control, clean cutoff, reclosure and leakage. Honey viscosity changes with temperature, so both filling conditions and expected end use should be represented in the trial.</p>
              </section>

              <section>
                <h3>Double-Wall Tamper-Evident Cap and Liner</h3>
                <p>The matched PP closure has a 37 mm double-wall tamper-evident format and a recorded outside diameter of 41.5 mm. The standard direction is clear, creating a coordinated appearance with the transparent PET bottle.</p>
                <p>A Ø37 mm foamed induction liner is the recorded sealing route. Induction settings, closure application and seal integrity must be established with the actual bottle, cap, liner and honey. The approved filled sample becomes the practical reference for leakage checks, transport trials and repeat orders.</p>
              </section>

              <section>
                <h3>Clear PET Bottle</h3>
                <p>The 30.5 g PET bottle is clear and lightweight. Its 58 mm body diameter, 149.7 mm shoulder height and 172 mm assembled height provide a tall format that can be guided through filling, labelling and packing equipment.</p>
                <p>This bottle is not intended for hot filling. Keep the filling temperature at or below <strong>60°C / 140°F</strong>. The recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Empty PET bottles should also be protected from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
              </section>

              <section>
                <h3>Labels and Custom Decoration</h3>
                <p>The maximum reference label area is 180 mm long × 120 mm high. Available decoration routes include pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Bottle and cap colours can also be reviewed against order quantity and production feasibility.</p>
                <p>Artwork dimensions, label position and adhesion should be approved on a current bottle sample before printing the production run.</p>
              </section>

              <section>
                <h3>Carton Packing and Shipment Planning</h3>
                <p>Bottles and caps are packed separately: 208 bottles per carton and 1,000 caps per carton. Reference loading is 43,264 assembled sets in a 20GP container or 128,960 sets in a 40HQ container. Final quantities depend on the approved component combination, carton arrangement and shipment plan.</p>
                <p>For a useful quotation, please include:</p>
                <ul>{quotationDetails.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </section>

              <section>
                <h3>Confirm the Filled Pack Before Production</h3>
                <p>We recommend approving the bottle, cap, liner and decoration as one filled pack. The trial should cover net weight, headspace, cap fit, seal integrity, dispensing, label adhesion, storage and transport conditions. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
              </section>

              <div className="a71-detail-cta" id="ordering">
                <p>Send us your honey, target fill, cap colour, decoration and destination details, and we will prepare the F-001 sample and quotation around the complete pack.</p>
                <div>
                  <a href="#product-inquiry">Request a Quote</a>
                  <a href="#product-inquiry">Request a Sample</a>
                  <a href="#product-inquiry">Ask About the Cap</a>
                  <a href="#product-inquiry">Discuss Labels and Packing</a>
                </div>
              </div>
            </article>

            <aside className="a71-additional-information" aria-labelledby="f001-additional-heading">
              <h2 id="f001-additional-heading">Additional Information</h2>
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

      <section className="a71-related-section" aria-labelledby="f001-related-heading">
        <div className="wrap">
          <div className="bear320-centered"><h2 id="f001-related-heading">Related Products</h2></div>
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

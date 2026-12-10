import Link from "next/link";

const relatedProducts = [
  {
    href: "/products/wide-mouth-pet-honey-jar-370ml/",
    image: "/assets/honey/round-pet-jar-ad5-960.webp",
    meta: "PET · 370 mL",
    title: "370 mL Wide-Mouth PET Honey Jar",
    text: "A larger clear jar with a 63-400 neck for approximately 500 g honey packs.",
  },
  {
    href: "/products/small-wide-mouth-honey-jars/",
    image: "/assets/honey/catalog-fd-95-18-960.webp",
    meta: "PET · 180–200 mL",
    title: "Small Wide-Mouth PET Honey Jars",
    text: "Compare compact jar shapes for approximately 250–280 g honey fills.",
  },
  {
    href: "/products/round-pet-honey-jars/",
    image: "/assets/honey/catalog-ygs-spp0012-103-960.webp",
    meta: "PET · 360–725 mL",
    title: "Round PET Honey Jar Formats",
    text: "Clear round jars for approximately 500 g, 525 g and 1 kg honey packs.",
  },
  {
    href: "/products/250ml-pet-honey-squeeze-bottle/",
    image: "/assets/honey-gallery/250ml-pet-honey-squeeze-bottle/full.webp",
    meta: "PET · 250 mL",
    title: "250 mL PET Honey Squeeze Bottle",
    text: "A straight-sided bottle with a matched cap and silicone dispensing outlet.",
  },
] as const;

const additionalInformation = [
  ["Part Number", "FD-95"],
  ["Water Capacity", "180 mL"],
  ["Brimful Capacity", "220 mL"],
  ["Reference Honey Fill", "Approximately 250 g; confirm with a filled sample"],
  ["Jar Style", "Compact round wide-mouth honey jar"],
  ["Jar Colour", "Clear"],
  ["Jar Material", "PET"],
  ["Closure Material", "PE"],
  ["Jar Weight", "21.5 g ± 1 g"],
  ["Closure Weight", "9.2 g ± 1 g"],
  ["Neck Reference", "57 mm"],
  ["Neck Inner / Outer Diameter", "60 mm / 62 mm"],
  ["Jar Diameter", "63 mm"],
  ["Jar Height", "78 mm"],
  ["Height to Shoulder", "56 mm"],
  ["Assembled Height", "80 mm"],
  ["Closure Dimensions", "60.8 mm diameter × 25.1 mm height"],
  ["Closure Options", "GZ-89 tamper-evident cap or selected aluminium cap"],
  ["Standard Closure Colours", "White or black"],
  ["Liner Options", "Ø57 mm compression, foamed foil or paperboard-backed foil liner"],
  ["Maximum Reference Label Area", "40 mm L × 45 mm H"],
  ["Recommended Contents", "Honey and other high-viscosity foods"],
  ["Maximum Filling Temperature", "60°C / 140°F"],
  ["Maximum Jar Temperature", "Approximately 67°C / 153°F"],
  ["Jar Case Pack", "250 pieces"],
  ["Jar Case Dimensions", "63.5 × 32 × 41 cm"],
  ["Jar Case Net / Gross Weight", "8 kg / 9.5 kg"],
  ["Cap Case Pack", "1,700 pieces"],
  ["Cap Case Dimensions", "61 × 49 × 50.5 cm"],
  ["Cap Case Net / Gross Weight", "15.2 kg / 16.4 kg"],
  ["Reference Container Loading", "20GP: 66,250 sets; 40HQ: 161,250 sets"],
  ["Minimum Order Quantity", "5,000 matched sets"],
  ["Sample Lead Time", "Approximately 3 days for an available stock sample"],
] as const;

const keyBenefits = [
  "Clear PET body presents the colour and clarity of the honey",
  "Compact 180 mL water capacity for approximately 250 g honey packs",
  "Wide opening supports filling and spoon access",
  "Matched tamper-evident closure provides a visible first-open feature",
  "Straight 63 mm body gives a practical area for labels and decoration",
  "White and black cap directions support different brand presentations",
  "Multiple 57 mm liner routes can be evaluated with the actual honey",
  "Carton and container-loading references support export planning",
] as const;

const quotationDetails = [
  "Target net weight and honey type",
  "Order quantity",
  "Filling temperature and production-line details",
  "Preferred cap colour and liner route",
  "Label or decoration method",
  "Destination port and delivery requirements",
] as const;

export default function PetHoneyJar180Detail() {
  return (
    <>
      <section className="a71-specification-region" id="specifications" aria-labelledby="fd95-specifications-heading">
        <div className="wrap a71-specification-shell">
          <nav className="a71-specification-tabs" aria-label="FD-95 product information">
            <a className="active" href="#specifications">Specifications</a>
          </nav>

          <div className="a71-specification-panel">
            <article className="a71-product-copy">
              <section>
                <h2 id="fd95-specifications-heading">Product Specifications</h2>
                <p>Model FD-95 combines a clear 180 mL PET honey jar with a matched wide-mouth tamper-evident PE cap and selected 57 mm liner. Its compact cylindrical profile keeps the honey visible and provides a clean surface for labels, silk-screen printing or other decoration.</p>
                <p>The jar holds 180 mL of water to its stated capacity and 220 mL when filled to the brim. It is a practical starting point for an approximately 250 g honey pack, but the final saleable net weight must be confirmed with the intended honey, filling temperature, headspace and approved fill level.</p>
                <p>We coordinate the jar, cap and liner as one pack so the thread fit, seal, tamper-evident feature and packing arrangement can be checked before production.</p>
              </section>

              <section>
                <h3>Key Benefits</h3>
                <ul>{keyBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
              </section>

              <section>
                <h3>Designed for Compact Honey Packs</h3>
                <p>The low, wide FD-95 format suits compact retail honey packs, tasting sets, gift selections and breakfast service. Its 63 mm body offers a stable base and a broad front-facing area, while the wide opening supports practical filling and spoon access.</p>
                <p>Honey density and viscosity vary with variety, moisture content and temperature. Confirm the target net weight, headspace, closure application and customer use with a filled sample rather than relying on the water capacity alone.</p>
              </section>

              <section>
                <h3>Tamper-Evident Cap and Liner Options</h3>
                <p>The standard route uses the GZ-89 wide-mouth tamper-evident PE cap, available in white or black. A selected aluminium-cap direction can also be reviewed when a metallic presentation is required.</p>
                <p>Recorded liner options include a compression liner, foamed aluminium-foil liner and paperboard-backed aluminium-foil liner in the 57 mm size. The liner must be selected and tested with the actual honey, filling process, closure application and required shelf life. The visible tamper-evident feature does not replace seal-integrity and leakage testing.</p>
              </section>

              <section>
                <h3>Clear PET Jar</h3>
                <p>The 21.5 g PET jar is clear and lightweight. Its 78 mm jar height, 63 mm body diameter and 80 mm assembled height create a compact pack that is easy to handle, case-pack and present on shelf.</p>
                <p>This jar is not intended for hot filling. Keep machine filling at or below <strong>60°C / 140°F</strong>. The recorded maximum jar-temperature reference is approximately <strong>67°C / 153°F</strong>. Empty PET jars should be protected from prolonged direct sunlight and temperatures above approximately 35°C / 95°F.</p>
              </section>

              <section>
                <h3>Labels and Custom Decoration</h3>
                <p>The maximum reference label area is 40 mm long × 45 mm high. Available decoration routes include pressure-sensitive labels, silk-screen printing, heat-transfer decoration and shrink sleeves. Jar and cap colours can also be reviewed against order quantity and production feasibility.</p>
                <p>Artwork dimensions, label position and adhesion should be approved on a current production sample before bulk printing.</p>
              </section>

              <section>
                <h3>Carton Packing and Shipment Planning</h3>
                <p>Jars and caps are packed separately: 250 jars per carton and 1,700 caps per carton. Reference loading is 66,250 assembled sets in a 20GP container or 161,250 sets in a 40HQ container. Final quantities depend on the approved cap, liner, carton arrangement and shipment plan.</p>
                <p>For a useful quotation, please include:</p>
                <ul>{quotationDetails.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </section>

              <section>
                <h3>Confirm the Filled Pack Before Production</h3>
                <p>We recommend approving the jar, cap, liner and decoration as one filled pack. The trial should cover net weight, headspace, cap fit, seal integrity, first opening, reclosure, label adhesion, storage and transport conditions. Dimensions, capacities and component weights may have normal manufacturing tolerances.</p>
              </section>

              <div className="a71-detail-cta" id="ordering">
                <p>Send us your honey, target fill, cap colour, decoration and destination details, and we will prepare the FD-95 sample and quotation around the complete pack.</p>
                <div>
                  <a href="#product-inquiry">Request a Quote</a>
                  <a href="#product-inquiry">Request a Sample</a>
                  <a href="#product-inquiry">Ask About Cap Options</a>
                  <a href="#product-inquiry">Discuss Labels and Packing</a>
                </div>
              </div>
            </article>

            <aside className="a71-additional-information" aria-labelledby="fd95-additional-heading">
              <h2 id="fd95-additional-heading">Additional Information</h2>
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

      <section className="a71-related-section" aria-labelledby="fd95-related-heading">
        <div className="wrap">
          <div className="bear320-centered"><h2 id="fd95-related-heading">Related Products</h2></div>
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

import Link from "next/link";

const specifications = [
  ["Product reference", "270 mL black-cap inverted honey bottle"],
  ["Water capacity", "Approx. 270 mL"],
  ["Reference honey fill", "Approx. 374 g / 13.2 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle shape", "Curved cap-down squeeze bottle"],
  ["Closure", "Black PP stand-up flip-top dispensing cap"],
  ["Bottle finish", "Model-specific finish matched to the cap"],
  ["Reference pack size", "Approx. 46 × 59 × 159 mm"],
  ["Label area", "Broad front and back panels"],
  ["Use", "Commercial honey and thick sauce filling"],
] as const;

const benefits = [
  "Cap-down format keeps honey close to the dispensing outlet",
  "Approximately 270 mL water capacity suits about 374 g or 13.2 oz of honey",
  "Clear PET body presents honey colour and remaining fill level",
  "Black stand-up flip-top cap supports controlled dispensing and reclosure",
  "Curved body provides a comfortable squeeze area and broad label panels",
  "Compact upright footprint suits retail shelves, foodservice and online sales",
] as const;

export default function PetInvertedHoneyBottle270BlackStandUpCapDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-inverted-270-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="270 mL inverted honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-inverted-270-specifications-heading">270 mL PET Inverted Honey Bottle Specifications</h2>
              <p>Our approximately 270 mL clear PET inverted bottle is designed for about 374 g or 13.2 oz honey fills. The curved cap-down body keeps honey close to the outlet and presents the product clearly through the transparent bottle.</p>
              <p>We supply the bottle with a black PP stand-up flip-top dispensing cap. The broad supporting closure allows the pack to rest securely on its cap for convenient retail presentation and ready-to-dispense use.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>270 mL Capacity and 13.2 oz Honey Fill</h3>
              <p>The bottle has an approximate 270 mL water capacity and is intended for an approximately 374 g or 13.2 oz honey fill. The ounce value describes honey net weight, while millilitres describe the bottle&apos;s approximate water capacity.</p>
              <p>Honey density changes with variety, moisture and filling temperature. We confirm final net weight, fill line and headspace with your actual honey and approved production sample.</p>
            </section>
            <section>
              <h3>Clear PET Curved Body</h3>
              <p>The transparent PET bottle combines a lightweight pack with a gently curved profile that is comfortable to hold and squeeze. Its front and back faces provide practical space for brand labels, ingredients, nutrition information, batch codes and barcodes.</p>
              <p>The reference retail pack is approximately 46 × 59 × 159 mm. We provide samples for shelf-fit, label-position, squeeze-response and carton-packing checks before production.</p>
            </section>
            <section>
              <h3>Black Stand-Up Flip-Top Cap</h3>
              <p>The wide black PP cap supports the inverted bottle and protects the dispensing outlet between uses. Its hinged top opens for controlled pouring and closes for storage without turning the bottle upright.</p>
              <p>We match the complete cap to the bottle finish and confirm opening force, flow, cutoff, reclosure and cap-down leakage with the intended honey. The approved assembled sample becomes the production reference.</p>
            </section>
            <section>
              <h3>Honey and Thick Sauce Applications</h3>
              <p>This cap-down format works well for retail honey, premium honey ranges, infused honey and other smooth pourable sauces. Keeping the product near the outlet supports convenient dispensing over toast, yoghurt, fruit, tea and prepared foods.</p>
              <p>Send us the product viscosity, filling temperature and any suspended ingredient details so we can confirm outlet size, flow and sealing performance before production.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched caps for commercial filling. Carton quantity, inner protection and pallet arrangement are prepared around your order volume and destination to protect the curved bottle walls and cap finish during transport.</p>
              <p>Include your target fill, quantity, product viscosity, cap and sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-inverted-270-additional-heading">
            <h2 id="pet-inverted-270-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/inverted-honey-bottles/"><img src="/assets/honey-gallery/clear-inverted-pet-honey-bottle-range/full.webp" alt="Clear PET inverted honey bottle range with stand-up dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>CAP-DOWN HONEY PACKAGING</span><h3>Inverted Honey Bottles</h3><p>Compare cap-down PET honey bottles in additional capacities and closure styles.</p></Link></article>
    </div></div></section>
  </>;
}

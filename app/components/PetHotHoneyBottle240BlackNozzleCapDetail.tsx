import Link from "next/link";

const specifications = [
  ["Product reference", "240 mL black-nozzle hot honey bottle"],
  ["Water capacity", "Approx. 240 mL"],
  ["Reference honey fill", "Approx. 340 g / 12 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle shape", "Tall straight-sided squeeze bottle"],
  ["Closure", "Black PP pointed-nozzle flip-top dispensing cap"],
  ["Bottle finish", "Model-specific finish matched to the cap"],
  ["Label area", "Broad front and back panels"],
  ["Supply format", "Empty bottle with matched closure"],
  ["Use", "Commercial honey, hot honey and sauce filling"],
] as const;

const benefits = [
  "Tall clear PET body keeps honey colour and fill level visible",
  "Approximately 240 mL water capacity suits about 340 g or 12 oz of honey",
  "Pointed nozzle supports controlled lines, drizzles and portion dispensing",
  "Hinged black cap protects the outlet and supports convenient reclosure",
  "Straight front and back panels provide practical space for branded labels",
  "Lightweight format suits retail, foodservice and online hot honey ranges",
] as const;

export default function PetHotHoneyBottle240BlackNozzleCapDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-hot-honey-240-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="240 mL hot honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-hot-honey-240-specifications-heading">240 mL PET Hot Honey Bottle Specifications</h2>
              <p>Our 240 mL clear PET squeeze bottle is made for approximately 340 g or 12 oz hot honey fills. The tall straight-sided body presents the honey colour clearly and gives branded labels a clean, practical display area.</p>
              <p>We supply the bottle with a black PP pointed-nozzle flip-top cap for controlled drizzling and convenient reclosure. This format suits hot honey, infused honey and other pourable sauces sold through retail, foodservice and online channels.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>240 mL Capacity and 12 oz Honey Fill</h3>
              <p>This bottle has an approximate 240 mL water capacity and is intended for an approximately 340 g or 12 oz honey fill. The 12 oz value describes the packed honey weight rather than the bottle&apos;s water volume.</p>
              <p>Honey density and flow change with recipe and filling temperature. We confirm the final net weight, fill line and headspace using your hot honey and approved production sample.</p>
            </section>
            <section>
              <h3>Clear PET Straight-Sided Bottle</h3>
              <p>The tall cylindrical PET body is lightweight, transparent and easy to arrange in cartons. Its straight walls create broad front and back panels for product branding, ingredients, nutrition information, batch codes and retail barcodes.</p>
              <p>We can provide samples for shelf-fit, label-position, squeeze-response and filling-line checks before production. Custom bottle or cap colours can also be reviewed against the required quantity.</p>
            </section>
            <section>
              <h3>Black Pointed-Nozzle Flip-Top Cap</h3>
              <p>The black PP closure combines a narrow pointed outlet with a hinged protective top. It supports controlled dispensing over pizza, fried chicken, cheese boards and prepared foods while helping keep the outlet covered between uses.</p>
              <p>We match the cap to the bottle finish and test opening force, flow, cutoff, reclosure and leakage with the intended product. The approved bottle-and-cap sample becomes the reference for filling and production.</p>
            </section>
            <section>
              <h3>Hot Honey and Sauce Applications</h3>
              <p>The bottle works well for hot honey brands that want a direct drizzle format for pizza, wings, sandwiches, cheese, marinades and finishing sauces. Its clear body also makes colour, pepper inclusions and fill level easy to present.</p>
              <p>For products containing visible spices or suspended ingredients, send us the particle size and viscosity range so we can confirm the nozzle opening and dispensing performance.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched caps for commercial filling. Carton quantity, inner protection and pallet arrangement are prepared around your order volume and destination to protect the bottle walls, nozzle and cap finish during transport.</p>
              <p>Include your target fill, quantity, product viscosity, cap colour, sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-hot-honey-240-additional-heading">
            <h2 id="pet-hot-honey-240-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/honey-squeeze-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-squeeze-bottle-range/full.webp" alt="Clear PET honey squeeze bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>HONEY DISPENSING PACKAGING</span><h3>Honey Squeeze Bottles</h3><p>Compare clear PET squeeze bottles in additional capacities and dispensing-cap styles.</p></Link></article>
    </div></div></section>
  </>;
}

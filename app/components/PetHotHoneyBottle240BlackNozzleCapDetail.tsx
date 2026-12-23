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
  "Tall clear PET body keeps honey color and fill level visible",
  "Approximately 240 mL water capacity suits about 340 g or 12 oz of honey",
  "Pointed nozzle supports controlled lines, drizzles and portion dispensing",
  "Hinged black cap protects the outlet and supports convenient resealing",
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
              <p>We pair this tall squeeze bottle with a black PP cap. Flip the lid open to drizzle honey through the pointed tip, then snap it closed to cover the outlet.</p>
              <p>If you make chili-infused honey, we can help you check whether the nozzle suits your recipe.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>240 mL Capacity and 12 oz Honey Fill</h3>
              <p>The bottle holds about 240 mL of water. The 12 oz figure refers to the approximate weight of the honey.</p>
              <p>Your recipe and filling temperature affect the final fill level. Try a sample with your honey and check the space under the cap at your target weight.</p>
            </section>
            <section>
              <h3>Clear PET Straight-Sided Bottle</h3>
              <p>The clear PET shows the color of your honey and any visible spices. The straight sides give you room for a front label and a separate ingredients panel.</p>
              <p>Send us your artwork dimensions and batch code position. We’ll check how much of the straight section you can use.</p>
            </section>
            <section>
              <h3>Black Pointed-Nozzle Flip-Top Cap</h3>
              <p>The narrow opening helps you control the width of the drizzle. Try the sample at the temperature your customers usually serve the honey.</p>
              <p>We’ll check the cap fit with you. Test how easily the lid opens, how cleanly the flow stops and whether the closed cap leaks.</p>
            </section>
            <section>
              <h3>Hot Honey and Sauce Applications</h3>
              <p>For smooth sauces, compare the flow with a light squeeze and a firmer grip. A thicker recipe may need a wider opening.</p>
              <p>If your honey contains chili flakes or other solids, tell us the size of the largest pieces and how thick the honey is. We’ll help you choose a nozzle to test.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matching caps. We’ll confirm the number per carton and how to protect the nozzles during shipping.</p>
              <p>For samples and pricing, send us your order quantity, destination and filling temperature. If you want a different cap color or seal, include those details too.</p>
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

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
  "Clear PET body presents honey color and remaining fill level",
  "Black stand-up flip-top cap supports controlled dispensing and resealing",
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
              <p>We supply the 270 mL bottle empty with its matching cap. You can request a sample to try with your own honey and filling equipment.</p>
              <p>We’ll check the cap fit and sealing options with you and use the sample you approve as our production reference.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>270 mL Capacity and 13.2 oz Honey Fill</h3>
              <p>The bottle has a water capacity of about 270 mL. Use 374 g (13.2 oz) as a starting point for your honey fill. The ounce figure refers to weight.</p>
              <p>Honey density varies with moisture content and temperature. Fill a sample at your usual temperature, weigh the honey and check how much space remains under the cap.</p>
            </section>
            <section>
              <h3>Clear PET Curved Body</h3>
              <p>The bottle measures approximately 46 × 59 × 159 mm with the cap. Its curved sides leave space for front and back labels.</p>
              <p>Send us your label dimensions and we’ll check how much room you have before the sides start to curve.</p>
            </section>
            <section>
              <h3>Black Stand-Up Flip-Top Cap</h3>
              <p>The black stand-up cap has a hinged lid that covers the outlet between uses. We match the cap to the bottle neck and check the fit with you.</p>
              <p>When you try the sample, check how cleanly the flow stops and whether the closed cap leaks during inverted storage. Tell us if you need a different flow rate or seal.</p>
            </section>
            <section>
              <h3>Honey and Thick Sauce Applications</h3>
              <p>If you’re packing infused honey or a thick sauce, tell us how thick it is at filling and serving temperatures. Let us know if it contains solid pieces so we can check the outlet size with you.</p>
              <p>We can prepare samples for you to test with your recipe before you order.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles and caps go in each carton and plan protective packing and pallet arrangements for your destination.</p>
              <p>To request a sample or quote for the 270 mL bottle, send us your target fill weight, filling temperature, order quantity and delivery destination. Include any sealing and labeling requirements.</p>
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

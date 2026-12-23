import Link from "next/link";

const specifications = [
  ["Product reference", "240 mL black-cap honey bear bottle"],
  ["Water capacity", "Approx. 240 mL"],
  ["Reference honey fill", "Approx. 340 g / 12 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle shape", "Molded honey bear"],
  ["Neck reference", "38-400"],
  ["Closure", "Black PP flip-top dispensing cap"],
  ["Reference dimensions", "Approx. 177 × 81 × 63 mm"],
  ["Label area", "Central front and back panels"],
  ["Use", "Empty packaging for commercial honey filling"],
] as const;

const benefits = [
  "Recognizable bear shape gives retail honey a familiar shelf presentation",
  "Clear PET body keeps the honey color and fill level visible",
  "Approximately 240 mL water capacity suits about 340 g or 12 oz of honey",
  "Black flip-top cap supports controlled dispensing and convenient resealing",
  "Central body panels provide space for brand, product and batch labels",
  "Compact format suits retail shelves, gift packs, breakfast service and online sales",
] as const;

export default function PetHoneyBearBottle240BlackFlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-bear-240-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="240 mL honey bear bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-bear-240-specifications-heading">240 mL PET Honey Bear Bottle Specifications</h2>
              <p>We supply the empty bear bottle with a black PP flip-top cap. The molded face, paws and feet stay visible around a compact front label.</p>
              <p>For retail shelves or gift boxes, we can send a sample so you can check the fit before ordering.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>240 mL Capacity and 12 oz Honey Fill</h3>
              <p>The water capacity is about 240 mL. A typical honey fill weighs about 340 g (12 oz).</p>
              <p>Honey density varies with variety and temperature. Fill a sample with your honey and check the net weight and headspace before finalizing your label.</p>
            </section>
            <section>
              <h3>Clear PET Bear-Shaped Body</h3>
              <p>The clear PET shows the honey through the molded details. The smooth center panels give you separate areas for branding and product information.</p>
              <p>The bottle measures approximately 177 × 81 × 63 mm. Check the widest points around the paws and feet when sizing a gift box or carton.</p>
            </section>
            <section>
              <h3>Black Flip-Top Dispensing Cap</h3>
              <p>We match the ribbed black cap to the 38-400 neck. Tell us how you fill and store your honey so we can discuss liner and seal options.</p>
              <p>Try the cap with your honey to check how easily it opens, how the honey flows and whether the lid seals again after use.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>For a front label, measure the space between the paws. The back panel can carry ingredients, a barcode or a batch code.</p>
              <p>Send us your artwork and label orientation. We’ll check the edges against the molded curves before you print.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles fit in each carton and how to protect the bear shape and caps in transit.</p>
              <p>For a quote, tell us your target honey weight, order quantity, filling temperature and destination. Include any sealing or gift box requirements.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-bear-240-additional-heading">
            <h2 id="pet-bear-240-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/honey-bear-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-bear-bottle-range/full.webp" alt="Clear PET honey bear bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>HONEY BEAR PACKAGING</span><h3>Honey Bear Bottles</h3><p>Compare bear-shaped honey bottles in additional capacities and closure styles.</p></Link></article>
    </div></div></section>
  </>;
}

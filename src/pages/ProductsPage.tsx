import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const palette = ['#1e2744', '#516268', '#9d5540', '#b1aa73', '#d3cbc0'];

const ProductsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Products | MyLogix Studio';
  }, []);

  return (
    <div className="products-page">
      <section className="page-hero" aria-labelledby="products-title"><div className="site-shell page-hero-grid"><div><p className="eyebrow">Products</p><h1 id="products-title">Creative tools made understandable.</h1></div><p>Our products show how MyLogix Studio carries an idea through interface design, backend processing, release, and support.</p></div></section>

      <section className="section product-section" id="colorcrafter" aria-labelledby="colorcrafter-title">
        <div className="site-shell product-grid">
          <div className="product-visual">
            <div className="product-window product-window-original"><div className="window-bar"><span>Original</span><span>01</span></div><img src="/images/products/dance-original.jpg" width="960" height="1822" loading="lazy" alt="Renoir's Dance at Bougival before paint-by-number processing" /></div>
            <div className="product-window product-window-result"><div className="window-bar"><span>Color Map</span><span>02</span></div><img src="/images/products/dance-color-map.png" width="960" height="1822" loading="lazy" alt="Dance at Bougival transformed into a simplified ColorCrafter color map" /></div>
            <div className="palette-rack" aria-label="Sample ColorCrafter palette">{palette.map(color => <span key={color} style={{ backgroundColor: color }} />)}</div>
          </div>
          <div className="product-copy"><p className="eyebrow">Product 01</p><h2 id="colorcrafter-title">ColorCrafter turns personal photos into art you can make by hand.</h2><p>Choose a photo, simplify it into numbered color regions, and create a printable project or explore the finished colors digitally.</p><dl className="product-facts"><div><dt>Input</dt><dd>Your Own Photo</dd></div><div><dt>Output</dt><dd>Printable Numbered Art</dd></div><div><dt>Platform</dt><dd>iPhone & iPad</dd></div></dl><div className="button-row"><a className="button button-ink" href="https://apps.apple.com/us/app/colorcrafter-paint-by-numbers/id6745644936" target="_blank" rel="noopener noreferrer">View on the App Store <span aria-hidden="true">↗</span></a><a className="text-link" href="#colorcrafter-demo">See the Process</a></div><Link className="legal-inline-link" to="/colorcrafter/legal">ColorCrafter Legal Documents</Link></div>
        </div>
      </section>

      <section className="section colorcrafter-demo-section" id="colorcrafter-demo" aria-labelledby="demo-title">
        <div className="site-shell">
          <div className="demo-intro"><p className="eyebrow">From Photo to Palette</p><h2 id="demo-title">See the transformation without uploading a photo.</h2><p>This visual walkthrough shows the core ColorCrafter flow: start with an image, divide it into paintable regions, then refill the regions with a simplified palette.</p></div>
          <figure className="process-demo" aria-describedby="demo-caption">
            <div className="demo-stage"><div className="demo-stage-bar"><span>Original Photo</span><span>01</span></div><div className="demo-image-frame"><img src="/images/products/dance-original.jpg" width="960" height="1822" loading="lazy" alt="Original photograph before ColorCrafter processing" /></div><p>Begin with a meaningful image.</p></div>
            <div className="demo-arrow" aria-hidden="true"><span>→</span><small>Segment</small></div>
            <div className="demo-stage demo-stage-segmented"><div className="demo-stage-bar"><span>Numbered Regions</span><span>02</span></div><div className="demo-image-frame"><img src="/images/products/dance-color-map.png" width="960" height="1822" loading="lazy" alt="Simplified artwork divided into paintable regions" /><div className="segment-grid" aria-hidden="true"><span style={{ left: '27%', top: '19%' }}>3</span><span style={{ left: '62%', top: '27%' }}>7</span><span style={{ left: '42%', top: '48%' }}>2</span><span style={{ left: '70%', top: '63%' }}>5</span><span style={{ left: '31%', top: '77%' }}>8</span></div></div><p>Reduce detail into clear color regions.</p></div>
            <div className="demo-arrow" aria-hidden="true"><span>→</span><small>Refill</small></div>
            <div className="demo-stage demo-stage-refilled"><div className="demo-stage-bar"><span>Refilled Preview</span><span>03</span></div><div className="demo-image-frame"><img src="/images/products/dance-color-map.png" width="960" height="1822" loading="lazy" alt="ColorCrafter preview refilled with a simplified color palette" /><div className="demo-swatch-row" aria-hidden="true">{palette.map(color => <span key={color} style={{ backgroundColor: color }} />)}</div></div><p>Preview the palette before painting.</p></div>
            <figcaption id="demo-caption">A representative ColorCrafter transformation using a sample image. No upload, account, or login is required.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section secondary-product-section" id="narrativeflow" aria-labelledby="narrativeflow-title"><div className="site-shell secondary-product-card"><div><p className="eyebrow">Product 02</p><h2 id="narrativeflow-title">NarrativeFlow brings images, narration, and video assembly into one creative flow.</h2></div><div><p>NarrativeFlow combines AI-assisted image creation and editing, multilingual voice synthesis, and scene compilation for creators, educators, and businesses.</p><Link className="text-link" to="/narrativeflow/legal">NarrativeFlow Legal Documents <span aria-hidden="true">↗</span></Link></div></div></section>

      <section className="section tickercase-section" id="tickercase" aria-labelledby="tickercase-title">
        <div className="site-shell tickercase-card">
          <div className="tickercase-visual" aria-label="TickerCase claim-to-expectations workflow">
            <div className="tickercase-claim"><span>Claim</span><strong>NBIS will increase 100% in 12 months.</strong></div>
            <div className="tickercase-bridge" aria-hidden="true">
              <div><span>Current value</span><strong>$X</strong></div><i>→</i><div><span>Target value</span><strong>$2X</strong></div><i>→</i><div><span>Required result</span><strong>Revenue + multiple</strong></div>
            </div>
            <div className="tickercase-checks"><span>Evidence</span><span>Expectations</span><span>Checkpoints</span></div>
          </div>
          <div className="tickercase-copy">
            <p className="eyebrow">Product 03 · From hype to math</p>
            <h2 id="tickercase-title">TickerCase turns a stock prediction into a case you can test.</h2>
            <p>Paste any stock claim. See what the price requires, what must happen, and when the case breaks—grounded in current pricing, company filings, and dated checkpoints.</p>
            <dl className="tickercase-facts"><div><dt>Input</dt><dd>One stock claim</dd></div><div><dt>Output</dt><dd>Evidence + required results</dd></div><div><dt>Review</dt><dd>Dated pass/fail checks</dd></div></dl>
            <a className="button button-ink" href="https://tickercase.mylogicstudio.com">Open TickerCase <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="section stemmoire-section" id="stemmoire" aria-labelledby="stemmoire-title">
        <div className="site-shell stemmoire-card">
          <div className="stemmoire-copy">
            <p className="eyebrow">Product 04 · Flowers, art & memory</p>
            <h2 id="stemmoire-title">Stemmoire turns the flowers you have into a direction you can make.</h2>
            <p>Stemmoire is an AI floral design and virtual flower-arranging application. Start with everyday flowers, a favorite artwork, or a bouquet you imagine; create a realistic, buildable direction; then save the result in a private archive so each design can inform what comes next.</p>
            <dl className="stemmoire-facts"><div><dt>Begin with</dt><dd>Flowers or art</dd></div><div><dt>Create</dt><dd>A buildable direction</dd></div><div><dt>Remember</dt><dd>Your private archive</dd></div></dl>
            <div className="stemmoire-actions">
              <a className="button stemmoire-button" href="https://stemmoire.mylogicstudio.com">Open Stemmoire <span aria-hidden="true">↗</span></a>
              <nav className="stemmoire-deep-links" aria-label="Explore Stemmoire tools">
                <a href="https://stemmoire.mylogicstudio.com/design">Design a bouquet</a>
                <a href="https://stemmoire.mylogicstudio.com/arrange">Arrange flowers online</a>
                <a href="https://stemmoire.mylogicstudio.com/art">Explore art-inspired bouquets</a>
              </nav>
            </div>
          </div>
          <div className="stemmoire-visual" aria-label="Flowers become a bouquet direction and a saved memory">
            <div className="stemmoire-notes" aria-hidden="true"><span>Tulip</span><span>Hydrangea</span><span>Airy</span><span>Ivory + green</span></div>
            <div className="stemmoire-bouquet" aria-hidden="true">
              <i className="flower flower-one" /><i className="flower flower-two" /><i className="flower flower-three" /><i className="flower flower-four" /><i className="flower flower-five" />
              <i className="stem stem-one" /><i className="stem stem-two" /><i className="stem stem-three" /><i className="stem stem-four" /><i className="stem stem-five" />
              <b className="stemmoire-ribbon" />
            </div>
            <div className="stemmoire-archive-note"><span>Saved direction</span><strong>Garden light · No. 014</strong><small>Palette, flowers, form and source remembered</small></div>
          </div>
        </div>
      </section>

      <section className="section bosroam-product-section" id="bosroam" aria-labelledby="bosroam-product-title">
        <div className="site-shell bosroam-product-card">
          <div className="bosroam-product-visual" aria-hidden="true"><span className="bosroam-map-route" /><span className="bosroam-map-pin bosroam-map-pin-one" /><span className="bosroam-map-pin bosroam-map-pin-two" /><span className="bosroam-map-pin bosroam-map-pin-three" /><span className="bosroam-map-label">Boston · Cambridge · beyond</span></div>
          <div className="bosroam-product-copy"><p className="eyebrow">Product 05 · Local discovery</p><h2 id="bosroam-product-title">BosRoam makes a Boston plan easier to find in your language.</h2><p>Explore public events across Greater Boston by date, place, and interest. English, Spanish, and Chinese views keep the essentials clear and link back to each event's original organizer.</p><div className="button-row"><Link className="button button-ink" to="/bosroam">Meet BosRoam <span aria-hidden="true">↗</span></Link><a className="text-link" href="https://bosroam.mylogicstudio.com/en">Open the app</a></div></div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;

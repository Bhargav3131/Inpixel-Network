import PaymentButton from '../../components/PaymentButton';
import MetaVideoPlayer from '../../components/MetaVideoPlayer';
import InstantPlansButton from '../../components/InstantPlansButton';

export const metadata = {
  title: 'Meta Ads Management — ₹2,999/month',
  description: 'Backed by over 2 years of hands-on experience and ₹50L+ in managed ad spend. Structured Meta campaigns that convert.',
};

export default function MetaAdsPage() {
  const bars = [28, 42, 37, 61, 55, 78, 93];

  return (
    <main className="fresh-service-page service-metaads">
      <section className="mta-hero-section">
        <div className="mta-hero-inner">
          <div className="mta-hero-content">
            <h1 className="mta-desktop-title">Every rupee<br /><em>has a job.</em></h1>
            <h1 className="mta-mobile-title">Every rupee <em>has a job.</em></h1>
            <div className="mta-hero-video-slot mobile-only">
              <MetaVideoPlayer />
            </div>
            <div className="mta-hero-actions">
              <InstantPlansButton targetId="fresh-plans" className="fresh-button dark">
                See plans ↓
              </InstantPlansButton>
            </div>
            <p className="mta-hero-desc">Backed by over 2 years of hands-on experience and ₹50 lakh+ in managed ad spend, we build structured Meta campaigns that turn budget into measurable business.</p>
          </div>
          <div className="mta-hero-video-slot desktop-only">
            <MetaVideoPlayer />
          </div>
        </div>
      </section>

      <section className="ads-console">
        <div className="ads-console-head">
          <p className="fresh-kicker">Proven performance experience</p>
          <h2>₹50 lakh+<br />managed.</h2>
          <p>Over 2 years of hands-on Meta Ads campaign experience delivering measurable ROI.</p>
        </div>
        <div className="ads-chart">
          <div className="ads-bars">
            {bars.map((v, i) => (
              <i key={i} style={{ height: `${v}%` }}></i>
            ))}
          </div>
          <div className="ads-metrics">
            <span>
              <small>Ad spend managed</small>
              <strong>₹50L+</strong>
            </span>
            <span>
              <small>Experience</small>
              <strong>2+ yrs</strong>
            </span>
            <span>
              <small>Reporting</small>
              <strong>Weekly</strong>
            </span>
          </div>
        </div>
      </section>

      <section className="ads-flow">
        <article>
          <span>01</span>
          <h3>Campaign setup</h3>
          <p>We set up and launch your Facebook &amp; Instagram ads end to end.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Static image <em className="ads-flow-em">creatives included</em></h3>
          <p>Ready-to-run static ad designs created for your brand and offer.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Active optimisation</h3>
          <p>We target the right buyers and fine-tune your ads every week.</p>
        </article>
        <article>
          <span>04</span>
          <h3>Weekly reporting</h3>
          <p>Clear weekly updates on leads, sales, and ad performance.</p>
        </article>
      </section>

      <section className="fresh-plans" id="fresh-plans">
        <header>
          <h2>Choose your<br /><em>starting point.</em></h2>
        </header>
        <div>
          <article className="featured">
            <small>Monthly management</small>
            <strong>₹2,999</strong>
            <p className="plan-includes-label">What’s included</p>
            <ul>
              <li>Campaign setup</li>
              <li>Static image creatives included</li>
              <li>Active weekly optimisation</li>
              <li>Weekly ROAS &amp; CPA reporting</li>
            </ul>
            <div className="plan-client-note">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>Daily ad budget is on the client side.</span>
            </div>
            <PaymentButton
              serviceId="metaads"
              planName="Meta Ads Management — ₹2,999/month"
              amount={299900}
              className="fresh-button light"
            >
              Choose plan ↗
            </PaymentButton>
          </article>
        </div>
      </section>

      <section className="fresh-service-cta">
        <p className="fresh-kicker">Have questions?</p>
        <h2>Let’s find the right<br />way forward.</h2>
        <a className="fresh-button dark" href="https://api.whatsapp.com/send/?phone=919697993131&text=Hello,+I+want+to+get+started+with+Inpixel+network" target="_blank" rel="noopener noreferrer">
          Talk to the studio ↗
        </a>
      </section>
    </main>
  );
}

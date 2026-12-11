import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — Inpixel Network',
  description: 'Privacy Policy for Inpixel Network services including Social Media, Meta Ads, Websites, AI Videos, Quotation Software, and Automations.',
};

export default function PrivacyPage() {
  return (
    <main>
      <section className="fresh-legal-hero">
        <p className="fresh-kicker">Data &amp; Privacy</p>
        <h1>Privacy Policy</h1>
        <p>Last updated: December 2026</p>
      </section>

      <section className="fresh-legal">
        <aside>
          <span>INPIXEL NETWORK</span>
          <p>We respect your privacy and protect your data.</p>
          <a href="mailto:support@inpixelnetwork.in">Questions? Email us ↗</a>
        </aside>

        <article className="fresh-legal-copy">
          <div className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>
              We collect information you provide directly when contacting us, requesting a quotation, signing in to our client portal, or purchasing any Inpixel Network service:
            </p>
            <ul>
              <li>
                <strong>Contact &amp; Business Details:</strong> Your name, business name, phone/WhatsApp number, email address, and project requirements submitted via our forms or onboarding flows.
              </li>
              <li>
                <strong>Social Media Management &amp; AI Video Studio:</strong> Brand guidelines, logos, raw media, content preferences, and page/account access granted for scheduling and reporting.
              </li>
              <li>
                <strong>Meta Ads Management:</strong> Business Manager / Ad Account IDs, Pixel and Conversion API setup details, campaign metrics, and audience data needed to run and optimise ads.
              </li>
              <li>
                <strong>Website Development &amp; Business Software / AI Automations:</strong> Domain/hosting settings, technical specifications, and third-party API credentials supplied strictly for deployment and workflow automation.
              </li>
              <li>
                <strong>Quotation Software:</strong> Business profile details, GST/tax details, client names, and quotation records created inside the software.
              </li>
              <li>
                <strong>Payment Information:</strong> Billing details and transaction references processed via Razorpay. We never store your full card, UPI, or banking credentials on our servers.
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>2. How We Use Information</h2>
            <p>We use your information solely to:</p>
            <ul>
              <li>Deliver, manage, and support our services (Social Media Management, Meta Ads Management, Quotation Software, Website Development, AI Video Studio, and Business Software &amp; AI Automations).</li>
              <li>Process payments, verify orders, issue invoices, and handle refund or support requests.</li>
              <li>Share project updates, content calendars, and weekly or monthly performance reports.</li>
              <li>Maintain security, troubleshoot technical issues, and improve our client portal and website experience.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>3. Data Sharing &amp; Security</h2>
            <p>
              We do not sell, rent, or trade your personal or business data to third parties. Data is shared only with trusted infrastructure and platform partners strictly required to deliver your service (such as Razorpay for PCI-DSS compliant payment processing, cloud hosting/database providers, email delivery services, and Meta/Google advertising platforms when authorised by you). Access is restricted to authorised team members working on your project.
            </p>
          </div>

          <div className="legal-section">
            <h2>4. Data Retention &amp; Your Rights</h2>
            <p>
              We retain client project records, invoices, and software data only as long as necessary to provide active services, maintain your Quotation Software access, or comply with applicable Indian tax and legal requirements. You may request access to, correction of, or deletion of your personal data at any time. For billing and refund terms, please see our{' '}
              <Link href="/terms#refund-policy">Terms &amp; Conditions</Link>.
            </p>
          </div>

          <div className="legal-section">
            <h2>5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, wish to exercise your data rights, or need support regarding any service, please email us at{' '}
              <a href="mailto:support@inpixelnetwork.in">support@inpixelnetwork.in</a>.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

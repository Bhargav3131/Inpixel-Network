import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions — Inpixel Network',
  description: 'Terms of Service, Services Scope, and Refund Policy for Inpixel Network digital growth agency.',
};

export default function TermsPage() {
  return (
    <main>
      <section className="fresh-legal-hero">
        <p className="fresh-kicker">The fine print</p>
        <h1>Terms &amp; Conditions</h1>
        <p>Last updated: December 2026</p>
      </section>

      <section className="fresh-legal">
        <aside>
          <span>INPIXEL NETWORK</span>
          <p>Clear terms, written for humans.</p>
          <a href="mailto:support@inpixelnetwork.in">Questions? Email us ↗</a>
        </aside>

        <article className="fresh-legal-copy">
          <div className="legal-section">
            <h2>1. About Us</h2>
            <p>
              Inpixel Network is a digital growth agency and software studio based in Pune, Maharashtra, India. We provide digital marketing, creative production, web engineering, and business automation services for growing businesses. For any queries regarding these terms, contact us at{' '}
              <a href="mailto:support@inpixelnetwork.in">support@inpixelnetwork.in</a>.
            </p>
          </div>

          <div className="legal-section">
            <h2>2. Services Offered</h2>
            <p>Inpixel Network provides the following services and digital products:</p>
            <ul>
              <li>
                <strong>Social Media Management:</strong> Monthly content planning, static and carousel post design, captions, hashtags, scheduling, and monthly performance reporting.
              </li>
              <li>
                <strong>Meta Ads Management:</strong> Campaign architecture, Pixel and Conversion API (CAPI) setup, audience and A/B creative testing, weekly optimisation, and ROAS/CPA reporting across Facebook and Instagram. Ad creatives and daily ad spend budgets are borne directly by the client.
              </li>
              <li>
                <strong>Quotation Software:</strong> Digital quotation tool offered on a one-time payment model for creating branded, GST-ready PDF quotations and managing client records.
              </li>
              <li>
                <strong>Website Development:</strong> Custom design, mobile-first development, responsive testing, and deployment of websites, landing pages, and web applications.
              </li>
              <li>
                <strong>AI Video Studio:</strong> Concepting and production of AI-assisted vertical videos tailored for Instagram Reels, YouTube Shorts, and digital campaigns.
              </li>
              <li>
                <strong>Business Software &amp; AI Automations:</strong> Custom business software, internal workflow integrations, and bespoke AI automation systems built around client operations.
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>3. Client Responsibilities &amp; Scope</h2>
            <ul>
              <li>Clients are responsible for providing accurate business details, brand assets (logos, product media), and timely platform permissions (Meta Business Manager, social accounts, domain/hosting) required to start work.</li>
              <li>
                <strong>Meta Ads Budget &amp; Creatives:</strong> Our Meta Ads Management fee covers strategy, setup, and campaign management only. The daily or monthly ads budget is <strong>not included</strong> in our management fee and is paid directly by the client to Meta through their own ad account. Ad creatives (images/videos) are also supplied by the client unless creative production is separately commissioned.
              </li>
              <li>Project timelines depend on timely client feedback and approvals. Work outside the agreed proposal scope will be quoted separately.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>4. Payments &amp; Fees</h2>
            <ul>
              <li>All fees are as listed on our website or agreed in the service proposal or invoice issued to the client.</li>
              <li>Payments are processed securely via verified payment gateways (Razorpay) or approved UPI/bank transfers.</li>
              <li>
                <strong>No Autopay / Manual Renewals:</strong> We do <strong>not</strong> offer or enable autopay (automatic recurring deductions). Every monthly plan renewal (Social Media Management, Meta Ads Management) must be initiated manually by the client; your card, UPI, or bank account will never be auto-debited.
              </li>
              <li>Monthly retainers are billed in advance of each monthly cycle. Delayed renewal payments may result in a pause of services until paid.</li>
              <li>Third-party costs—including Meta daily/monthly ads budget, domain registration, hosting, or external API usage—are paid directly by the client and are separate from Inpixel Network&apos;s fees. Applicable taxes (such as GST where applicable) apply as invoiced.</li>
            </ul>
          </div>

          <div className="legal-section" id="refund-policy">
            <h2>5. No Refund &amp; Cancellation Policy</h2>
            <p>
              All payments made to Inpixel Network are final and strictly non-refundable. We do not offer refunds for any services or digital products once a payment has been processed.
            </p>
            <ul>
              <li>
                <strong>All Services &amp; Digital Products:</strong> Payments for Social Media Management, Meta Ads Management, Quotation Software, Website Development, AI Video Studio, and Business Software &amp; AI Automations are non-refundable under all circumstances, including project cancellation, unused service time, or change of mind.
              </li>
              <li>
                <strong>Monthly Plans (No Autopay):</strong> Because we do not use autopay, you are never billed automatically for upcoming months. If you do not wish to continue, you simply choose not to make the next monthly payment; however, any fees already paid for the current or prior cycles will not be refunded.
              </li>
              <li>
                <strong>Billing Queries:</strong> For payment-related questions or technical support, contact us at{' '}
                <a href="mailto:support@inpixelnetwork.in">support@inpixelnetwork.in</a>.
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>6. Intellectual Property</h2>
            <p>
              Upon full payment, the client owns the custom deliverables (websites, graphics, final video files) produced specifically for their project. Quotation Software and Inpixel Network&apos;s underlying code templates, automation frameworks, and proprietary tools remain the intellectual property of Inpixel Network and are licensed strictly for the client&apos;s business use. Inpixel Network reserves the right to showcase completed work in its portfolio unless a separate non-disclosure agreement is signed.
            </p>
          </div>

          <div className="legal-section">
            <h2>7. Limitation of Liability &amp; Platform Disclaimers</h2>
            <p>
              Digital marketing and advertising outcomes depend on market demand, product pricing, creative quality, and third-party platform policies (Meta, Google, Instagram) beyond our direct control; therefore, specific sales or ROAS targets are not guaranteed. Inpixel Network&apos;s total liability for any claim shall not exceed the total service fees paid by the client for the relevant service in the preceding three months.
            </p>
          </div>

          <div className="legal-section">
            <h2>8. Governing Law &amp; Changes</h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction vested in the courts of Pune, Maharashtra. We may update these Terms &amp; Conditions periodically; continued use of our website or services implies acceptance of the updated terms. Please also review our{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

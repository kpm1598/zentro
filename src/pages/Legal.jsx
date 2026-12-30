import useSeo from '../components/useSeo.js';

export function PrivacyPolicy() {
  useSeo(
    'Privacy Policy — ZENTRO',
    'How ZENTRO handles information shared through this website and project enquiries.',
    '/privacy-policy',
  );
  return (
    <section className="page-hero">
      <div className="container legal">
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 2026</p>
        <p>
          ZENTRO (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a digital solutions studio based in
          Bengaluru, Karnataka, India. This policy explains what information this website
          collects and how it is used.
        </p>

        <h2>Information you share with us</h2>
        <p>
          When you contact us — through the enquiry form, WhatsApp or email — you may share your
          name, business name, mobile number, email address and project details. We use this
          information only to respond to your enquiry, prepare a proposal and deliver services
          you agree to.
        </p>
        <p>
          The enquiry form on this website prepares a message in your own browser. Nothing is
          sent to us until you choose to send it, for example through WhatsApp.
        </p>

        <h2>How we use information</h2>
        <ul>
          <li>To reply to enquiries and discuss your project.</li>
          <li>To deliver, maintain and support services you have engaged us for.</li>
          <li>To keep records of our business communication with you.</li>
        </ul>
        <p>We do not sell your personal information to anyone.</p>

        <h2>Third-party services</h2>
        <p>
          This website may load fonts and images from third-party providers (such as Google
          Fonts and Unsplash), which may receive standard technical information like your IP
          address when those files load. If you contact us through WhatsApp, that conversation
          is also subject to WhatsApp&apos;s own privacy policy.
        </p>

        <h2>Cookies and analytics</h2>
        <p>
          This website does not use advertising cookies. If analytics are added in the future,
          this policy will be updated to describe them.
        </p>

        <h2>Data retention and your rights</h2>
        <p>
          We keep enquiry and project information only as long as needed for our business
          relationship and legal obligations. You may ask us at any time what information we
          hold about you, and request correction or deletion, by contacting us through the
          details on our contact page.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy as our services evolve. The latest version will always be
          available on this page.
        </p>
      </div>
    </section>
  );
}

export function Terms() {
  useSeo(
    'Terms & Conditions — ZENTRO',
    'Terms governing use of the ZENTRO website and engagement of ZENTRO services.',
    '/terms',
  );
  return (
    <section className="page-hero">
      <div className="container legal">
        <p className="eyebrow">Legal</p>
        <h1>Terms &amp; Conditions</h1>
        <p className="legal-updated">Last updated: December 2026</p>
        <p>
          These terms govern your use of the ZENTRO website and, where applicable, services
          provided by ZENTRO, a digital solutions studio based in Bengaluru, Karnataka, India.
        </p>

        <h2>Website content</h2>
        <p>
          Content on this website describes our services in general terms. Project examples
          labelled &ldquo;Concept project&rdquo; are demonstrations designed by ZENTRO and are
          not commissioned client work. Nothing on this website is a binding offer; the scope,
          price and timeline of any project are agreed in writing before work begins.
        </p>

        <h2>Project engagement</h2>
        <ul>
          <li>Every project begins with an agreed scope: pages, features and content.</li>
          <li>Work outside the agreed scope is quoted and approved before it is done.</li>
          <li>
            You are responsible for the accuracy of business information, prices and content you
            provide for your website.
          </li>
          <li>
            Timelines depend on receiving content and feedback from you in a reasonable time.
          </li>
        </ul>

        <h2>Payments</h2>
        <p>
          Payment terms, including any advance and milestone payments, are stated in the
          proposal or invoice for your project. Ongoing services such as maintenance are billed
          as agreed and may be paused if payment is overdue.
        </p>

        <h2>Intellectual property</h2>
        <p>
          On full payment, the final website design and content created specifically for your
          business belong to you. ZENTRO retains ownership of its underlying tools, processes
          and reusable components, and may showcase completed work unless you ask us not to.
        </p>

        <h2>Third-party services</h2>
        <p>
          Websites may rely on third-party services such as hosting providers, domain
          registrars, WhatsApp and map or font providers. Their availability and terms are
          outside our control, and any third-party charges are as communicated to you.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          We take reasonable care in delivering our services. To the extent permitted by law,
          ZENTRO is not liable for indirect or consequential losses arising from use of this
          website or our services.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India. Disputes are subject to the
          jurisdiction of the courts in Bengaluru, Karnataka.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent through our contact page.
        </p>
      </div>
    </section>
  );
}

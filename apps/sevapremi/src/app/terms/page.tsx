import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of SevaPremi — Circles, profiles, community, and donations.",
  alternates: { canonical: "https://sevapremi.com/terms" },
  openGraph: {
    url: "https://sevapremi.com/terms",
    title: "Terms of Service | SevaPremi",
    description:
      "The terms that govern your use of SevaPremi.",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        <LegalArticle
          title="Terms of Service"
          subtitle="Please read these terms carefully before using SevaPremi. By using our services you agree to them."
          updatedDate="April 20, 2026"
        >
          <h2>1. Agreement</h2>
          <p>
            These Terms form a binding agreement between you and SevaPremi. If
            you use the services on behalf of an organisation (for example, as
            an NGO or a Circle organiser acting for a registered trust), you
            represent that you are authorised to bind that organisation.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            You must be at least 16 years old to create a SevaPremi account.
            Minors who wish to volunteer are welcome to do so under the
            supervision of a parent, guardian, school, or Circle organiser.
          </p>

          <h2>3. Your account</h2>
          <ul>
            <li>Provide accurate information when you sign up.</li>
            <li>Keep your credentials confidential — you are responsible for activity under your account.</li>
            <li>Notify us promptly of any unauthorised access.</li>
          </ul>

          <h2>4. Roles on SevaPremi</h2>
          <p>SevaPremi supports four primary roles:</p>
          <ul>
            <li><strong>Organizer</strong> — creates and runs Circles.</li>
            <li><strong>Volunteer</strong> — contributes time and effort to Circles.</li>
            <li><strong>Donor</strong> — contributes funds to Circles or NGOs.</li>
            <li><strong>NGO</strong> — a registered not-for-profit that may receive donations and partner on Circles.</li>
          </ul>
          <p>
            Different roles carry different responsibilities set out elsewhere
            in these Terms. You may take on more than one role over time.
          </p>

          <h2>5. Your content</h2>
          <p>
            You retain ownership of content you post — stories, ideas, events,
            Circle updates, problems, solutions, learning posts, comments, and
            media. By posting, you grant SevaPremi a worldwide, non-exclusive,
            royalty-free licence to host, display, reproduce, distribute, and
            adapt it to operate and promote the services.
          </p>
          <p>You represent that your content does not:</p>
          <ul>
            <li>Infringe any third-party intellectual property, privacy, or other rights.</li>
            <li>Contain unlawful, misleading, defamatory, hateful, or harassing material.</li>
            <li>Misrepresent fundraising purposes, the status of an NGO, or the use of donated funds.</li>
            <li>Contain malware or attempt to compromise the service or other users.</li>
          </ul>

          <h2>6. Circles</h2>
          <ul>
            <li>Circle organisers are responsible for the accuracy of their Circle&rsquo;s stated purpose, location, and any funding targets or milestones.</li>
            <li>Volunteers participate at their own initiative. SevaPremi does not employ volunteers or guarantee outcomes of volunteer activity.</li>
            <li>Organisers and NGOs must ensure that activities comply with applicable laws, including those relating to child safety, volunteer welfare, and charitable fundraising.</li>
          </ul>

          <h2>7. Donations</h2>
          <ul>
            <li>Donations are routed through a licensed payment processor. SevaPremi facilitates the transaction but is not itself a payment institution.</li>
            <li>Donations are generally non-refundable once successfully processed, except where required by law or where the receiving Circle or NGO agrees to a refund.</li>
            <li>Tax-deduction receipts (e.g. 80G receipts, where applicable) are issued by the receiving NGO and not by SevaPremi.</li>
            <li>Donors are responsible for the accuracy of the information they provide (including PAN where required).</li>
          </ul>

          <h2>8. NGO listings</h2>
          <p>
            NGOs listed on SevaPremi must provide accurate registration
            details and keep them current. Listing does not constitute an
            endorsement by SevaPremi of any specific NGO, programme, or
            activity.
          </p>

          <h2>9. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the services for unlawful purposes or to infringe others&rsquo; rights.</li>
            <li>Solicit or collect donations outside the processes provided by SevaPremi.</li>
            <li>Impersonate any person, NGO, or affiliation.</li>
            <li>Scrape or bulk-extract data without written permission.</li>
            <li>Spam, phish, or harass other users.</li>
            <li>Interfere with or probe the security of the service.</li>
          </ul>

          <h2>10. The ecosystem</h2>
          <p>
            SevaPremi is part of a shared ecosystem with SaSarjan and
            10xGrowth. You may choose to join other apps; each has its own
            terms. Your SevaPremi activity stays within SevaPremi unless you
            explicitly share it.
          </p>

          <h2>11. Third-party services</h2>
          <p>
            The services rely on vendors including Supabase, Vercel, Resend,
            Google OAuth, Razorpay (for donations), and AI model providers. We
            are not responsible for their acts or omissions beyond our
            contractual arrangements with them.
          </p>

          <h2>12. Our intellectual property</h2>
          <p>
            SevaPremi, its name, logo, bilingual wordmark, site design, and
            software are owned by SevaPremi or its licensors. Except for the
            limited licence to use the services, no rights are granted to
            you.
          </p>

          <h2>13. Termination</h2>
          <p>
            You may stop using the services at any time and request deletion
            of your account. We may suspend or terminate access, with or
            without notice, if you breach these Terms, create risk for users
            or the community, or if we discontinue a service. Outstanding
            donation obligations and receipts will still be processed to the
            extent required by law.
          </p>

          <h2>14. Disclaimers</h2>
          <p>
            The services are provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; without warranties of any kind. SevaPremi does
            not guarantee outcomes of any Circle, volunteer activity, or
            donation. We do not warrant that the services will be
            uninterrupted, secure, or error-free.
          </p>

          <h2>15. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, SevaPremi will not be
            liable for any indirect, incidental, special, consequential, or
            punitive damages, or any loss of profits, revenues, data, or
            goodwill. Our total liability for any claim relating to the
            services will not exceed INR 10,000.
          </p>

          <h2>16. Indemnity</h2>
          <p>
            You agree to indemnify and hold SevaPremi harmless from claims,
            liabilities, damages, and expenses arising from your use of the
            services, your content, your Circle or NGO activities, or your
            breach of these Terms.
          </p>

          <h2>17. Governing law</h2>
          <p>
            These Terms are governed by the laws of India. The courts at
            Mumbai, India shall have exclusive jurisdiction over any dispute.
          </p>

          <h2>18. Changes</h2>
          <p>
            We may update these Terms from time to time. Material changes will
            be notified through the site or by email. Continued use after the
            effective date constitutes acceptance.
          </p>
        </LegalArticle>
      </main>
      <Footer />
    </div>
  );
}

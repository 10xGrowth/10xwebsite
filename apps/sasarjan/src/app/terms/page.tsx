import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of SaSarjan — the collective prosperity ecosystem.",
  alternates: { canonical: "https://sasarjan.com/terms" },
  openGraph: {
    url: "https://sasarjan.com/terms",
    title: "Terms of Service | SaSarjan",
    description:
      "The terms that govern your use of SaSarjan.",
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
          subtitle="Please read these terms carefully before using SaSarjan. By using our services you agree to them."
          updatedDate="April 20, 2026"
        >
          <h2>1. Agreement</h2>
          <p>
            These Terms form a binding agreement between you and SaSarjan. If
            you use the services on behalf of an organisation, you represent
            that you are authorised to bind that organisation.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            You must be at least 16 years old to create a SaSarjan account. If
            you are between 16 and 18, you confirm that a parent or guardian
            is aware of your use.
          </p>

          <h2>3. Your account</h2>
          <ul>
            <li>Provide accurate information when you sign up.</li>
            <li>Keep your credentials confidential — you are responsible for activity under your account.</li>
            <li>Notify us of any unauthorised access promptly.</li>
          </ul>

          <h2>4. Your content</h2>
          <p>
            You retain ownership of the content you post — stories, ideas,
            internships, fellowships, problems, solutions, learning posts,
            comments, and other contributions. By posting, you grant SaSarjan
            a worldwide, non-exclusive, royalty-free licence to host, display,
            reproduce, distribute, and adapt your content to operate and
            promote the services.
          </p>
          <p>You represent that your content does not:</p>
          <ul>
            <li>Infringe any third-party intellectual property, privacy, or other rights.</li>
            <li>Contain unlawful, misleading, defamatory, hateful, or harassing material.</li>
            <li>Contain malware or attempts to compromise the service or other users.</li>
          </ul>

          <h2>5. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the services for unlawful purposes or to infringe others&rsquo; rights.</li>
            <li>Scrape, crawl, or bulk-extract data without written permission.</li>
            <li>Reverse-engineer, probe, or interfere with the security of the service.</li>
            <li>Spam, phish, or abuse community features or other users.</li>
            <li>Impersonate any person or misrepresent affiliation.</li>
            <li>Post misleading opportunities (fake jobs, internships, fellowships) or solicit money from other users under false pretences.</li>
          </ul>

          <h2>6. SaSarjan Guide (AI chat)</h2>
          <p>
            The Guide produces automated responses that can be inaccurate,
            incomplete, or out of date. It is for general guidance and must
            not be relied on for financial, legal, medical, or other
            professional advice.
          </p>

          <h2>7. Initiatives and partnerships</h2>
          <p>
            Any specific initiative, workshop, fellowship, or partnership may
            have its own terms that supplement these Terms. Where there is a
            conflict between a specific programme&rsquo;s terms and these, the
            programme-specific terms prevail for that programme.
          </p>

          <h2>8. The ecosystem</h2>
          <p>
            SaSarjan is part of a shared ecosystem that includes other
            platforms such as 10xGrowth and SevaPremi. You may choose to join
            other apps in the ecosystem; each has its own terms and
            app-specific profile. Your activity in other apps is governed by
            the terms of those apps.
          </p>

          <h2>9. Third-party services</h2>
          <p>
            The services rely on vendors such as Supabase, Vercel, Resend,
            Google OAuth, and AI model providers. We are not responsible for
            their acts or omissions beyond our contractual arrangements with
            them.
          </p>

          <h2>10. Our intellectual property</h2>
          <p>
            SaSarjan, its logos, the website design, and all software are
            owned by SaSarjan or its licensors. Except for the limited licence
            to use the services, no rights are granted to you.
          </p>

          <h2>11. Termination</h2>
          <p>
            You may stop using the services at any time and request deletion
            of your account. We may suspend or terminate access, with or
            without notice, if you breach these Terms, create risk for us or
            other users, or if we discontinue a service.
          </p>

          <h2>12. Disclaimers</h2>
          <p>
            The services are provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; without warranties of any kind, whether express or
            implied. We do not warrant that the services will be
            uninterrupted, secure, or error-free.
          </p>

          <h2>13. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, SaSarjan will not be
            liable for any indirect, incidental, special, consequential, or
            punitive damages, or any loss of profits, revenues, data, or
            goodwill. Our total liability for any claim relating to the
            services will not exceed INR 10,000.
          </p>

          <h2>14. Indemnity</h2>
          <p>
            You agree to indemnify and hold SaSarjan harmless from claims,
            liabilities, damages, and expenses arising from your use of the
            services, your content, or your breach of these Terms.
          </p>

          <h2>15. Governing law</h2>
          <p>
            These Terms are governed by the laws of India. The courts at
            Mumbai, India shall have exclusive jurisdiction over any dispute.
          </p>

          <h2>16. Changes</h2>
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

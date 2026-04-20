import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of 10xGrowth websites, community, AI Advisor, and advisory services.",
  alternates: { canonical: "https://10xgrowth.com/terms" },
  openGraph: {
    url: "https://10xgrowth.com/terms",
    title: "Terms of Service | 10xGrowth",
    description:
      "The terms that govern your use of 10xGrowth services.",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <LegalArticle
          title="Terms of Service"
          subtitle="Please read these terms carefully before using 10xGrowth. By using our services you agree to them."
          updatedDate="April 20, 2026"
        >
          <h2>1. Agreement</h2>
          <p>
            These Terms form a binding agreement between you and 10xGrowth. If
            you are using the services on behalf of an organisation, you
            represent that you are authorised to bind that organisation.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            You must be at least 16 years old to use 10xGrowth. If you use the
            services on behalf of a company, you confirm you have authority to
            act for it.
          </p>

          <h2>3. Your account</h2>
          <ul>
            <li>Provide accurate information when you sign up.</li>
            <li>Keep your credentials confidential — you are responsible for activity under your account.</li>
            <li>Notify us promptly of any unauthorised access.</li>
          </ul>

          <h2>4. Your content</h2>
          <p>
            You retain ownership of the content you post — stories, ideas, jobs,
            problems, solutions, comments, and other contributions. By posting,
            you grant 10xGrowth a worldwide, non-exclusive, royalty-free licence
            to host, display, reproduce, distribute, and adapt your content for
            the purpose of operating and promoting the services.
          </p>
          <p>You represent that your content does not:</p>
          <ul>
            <li>Infringe any third-party intellectual property, privacy, or other rights.</li>
            <li>Contain unlawful, misleading, defamatory, hateful, or harassing material.</li>
            <li>Contain malware or attempt to compromise the service or other users.</li>
          </ul>

          <h2>5. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the services for any illegal activity or to infringe others&rsquo; rights.</li>
            <li>Scrape, crawl, or bulk-extract data without our written permission.</li>
            <li>Reverse-engineer, probe, or interfere with the security of the service.</li>
            <li>Spam, phish, or otherwise abuse community features or other users.</li>
            <li>Impersonate any person or misrepresent your affiliation.</li>
          </ul>

          <h2>6. AI Advisor</h2>
          <p>
            The AI Advisor produces automated responses that can be inaccurate,
            incomplete, or out of date. Do not rely on it for financial, legal,
            medical, or other professional advice. You are responsible for how
            you use its output.
          </p>

          <h2>7. Consulting and advisory services</h2>
          <p>
            Any consulting, workshop, or advisory engagement is subject to a
            separate written statement of work or engagement letter. In case of
            conflict, that document prevails over these Terms for the specific
            engagement.
          </p>

          <h2>8. Third-party services</h2>
          <p>
            The services rely on third-party providers such as Supabase,
            Vercel, Resend, Google OAuth, and AI model vendors. We are not
            responsible for the acts or omissions of these providers beyond our
            contractual arrangements with them.
          </p>

          <h2>9. Our intellectual property</h2>
          <p>
            10xGrowth, its logos, the website design, our frameworks, and all
            software are owned by 10xGrowth or its licensors. Except for the
            limited licence to use the services, no rights are granted to you.
          </p>

          <h2>10. Termination</h2>
          <p>
            You may stop using the services at any time and delete your account.
            We may suspend or terminate access, with or without notice, if you
            breach these Terms, create risk for us or other users, or if we
            discontinue a service.
          </p>

          <h2>11. Disclaimers</h2>
          <p>
            The services are provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; without warranties of any kind, whether express or
            implied, including warranties of merchantability, fitness for a
            particular purpose, and non-infringement. We do not warrant that the
            services will be uninterrupted, secure, or error-free.
          </p>

          <h2>12. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, 10xGrowth will not be liable
            for any indirect, incidental, special, consequential, or punitive
            damages, or any loss of profits, revenues, data, or goodwill. Our
            total liability for any claim relating to the services will not
            exceed the greater of (a) the amount you paid us in the 12 months
            before the claim, or (b) INR 10,000.
          </p>

          <h2>13. Indemnity</h2>
          <p>
            You agree to indemnify and hold 10xGrowth harmless from claims,
            liabilities, damages, and expenses arising out of your use of the
            services, your content, or your breach of these Terms.
          </p>

          <h2>14. Governing law</h2>
          <p>
            These Terms are governed by the laws of India. The courts at
            Mumbai, India shall have exclusive jurisdiction over any dispute
            arising from these Terms or the services.
          </p>

          <h2>15. Changes</h2>
          <p>
            We may update these Terms from time to time. If changes are
            material, we will notify you through the site or by email. Your
            continued use after the effective date constitutes acceptance.
          </p>
        </LegalArticle>
      </main>
      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How 10xGrowth collects, uses, and protects your information when you use our websites, community, and advisory services.",
  alternates: { canonical: "https://10xgrowth.com/privacy" },
  openGraph: {
    url: "https://10xgrowth.com/privacy",
    title: "Privacy Policy | 10xGrowth",
    description:
      "How 10xGrowth collects, uses, and protects your information.",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <LegalArticle
          title="Privacy Policy"
          subtitle="We take your privacy seriously. This policy explains what we collect, why, and how we use it."
          updatedDate="April 20, 2026"
        >
          <h2>1. Who we are</h2>
          <p>
            10xGrowth operates the website at <strong>10xgrowth.com</strong> and
            provides growth consulting, advisory, and community services. In this
            policy, &ldquo;we&rdquo;, &ldquo;us&rdquo;, and &ldquo;10xGrowth&rdquo;
            refer to the company and its team. &ldquo;You&rdquo; refers to anyone
            who visits our site, creates an account, contacts us, or engages our
            services.
          </p>

          <h2>2. Information we collect</h2>
          <h3>Information you provide</h3>
          <ul>
            <li><strong>Account details</strong> — name, email, password (hashed), and any profile information you choose to add.</li>
            <li><strong>Contact form and newsletter submissions</strong> — name, email, message content, and related context.</li>
            <li><strong>Community posts</strong> — stories, ideas, jobs, problems, solutions, and other content you publish; associated media; comments, likes, and shares.</li>
            <li><strong>AI Advisor chats</strong> — the messages you send to our AI Advisor and the responses you receive.</li>
            <li><strong>Engagement records</strong> — workshop bookings, call requests, and communication with our team.</li>
          </ul>

          <h3>Information collected automatically</h3>
          <ul>
            <li><strong>Usage data</strong> — pages viewed, links clicked, session duration, referring URL.</li>
            <li><strong>Device data</strong> — browser type, operating system, approximate location derived from IP, device identifiers.</li>
            <li><strong>Cookies and similar technologies</strong> — used to keep you signed in, remember preferences, and measure traffic.</li>
          </ul>

          <h3>Information from third parties</h3>
          <p>
            If you sign in with Google or another OAuth provider, we receive your
            name, email, and profile image from that provider. We do not receive
            your password.
          </p>

          <h2>3. How we use your information</h2>
          <ul>
            <li>Operate, maintain, and improve our websites and services.</li>
            <li>Authenticate you and keep your account secure.</li>
            <li>Respond to enquiries, deliver consulting engagements, and fulfil bookings.</li>
            <li>Send transactional emails (e.g. sign-in links, booking confirmations) and, if you opt in, newsletters.</li>
            <li>Understand how our community is used so we can improve it.</li>
            <li>Detect, prevent, and address fraud, abuse, and security issues.</li>
            <li>Comply with legal obligations.</li>
          </ul>

          <h2>4. Legal basis</h2>
          <p>
            Where applicable law requires a legal basis, we rely on one or more of:
            your consent, performance of a contract, our legitimate interests in
            running and improving our services, and compliance with legal
            obligations.
          </p>

          <h2>5. Sharing your information</h2>
          <p>We share information only in the limited cases described below:</p>
          <ul>
            <li><strong>Service providers</strong> — hosting (Vercel), database and auth (Supabase), email delivery (Resend), analytics, and AI providers that power the AI Advisor. These vendors process data on our behalf under contractual terms.</li>
            <li><strong>Public content</strong> — anything you publish to the community feed (posts, comments, profile) is visible to other users by design.</li>
            <li><strong>Legal and safety</strong> — when required to comply with law, enforce our Terms, or protect the rights, property, or safety of our users or others.</li>
            <li><strong>Business transfers</strong> — in connection with a merger, acquisition, or sale of assets, subject to confidentiality.</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2>6. AI Advisor</h2>
          <p>
            Messages you send to our AI Advisor are processed by third-party large
            language model providers to generate responses. Do not share sensitive
            personal, financial, or confidential information through the AI
            Advisor. Chat history may be stored on your account so you can review
            past conversations.
          </p>

          <h2>7. Data retention</h2>
          <p>
            We keep your information for as long as your account is active or as
            needed to provide services, comply with legal obligations, resolve
            disputes, and enforce our agreements. You can request deletion of
            your account at any time.
          </p>

          <h2>8. Security</h2>
          <p>
            We use industry-standard safeguards including TLS encryption in
            transit, hashed passwords, and role-based database access. No system
            is perfectly secure; please use a strong, unique password and keep it
            confidential.
          </p>

          <h2>9. International transfers</h2>
          <p>
            Our infrastructure providers may process data outside your country of
            residence. Where required, we rely on appropriate safeguards for such
            transfers.
          </p>

          <h2>10. Your rights</h2>
          <p>
            Depending on where you live, you may have rights to access, correct,
            delete, export, or restrict processing of your personal information,
            and to object to certain uses. You can exercise most of these from
            your dashboard or by emailing us.
          </p>

          <h2>11. Children</h2>
          <p>
            Our services are not directed to children under 16. We do not
            knowingly collect personal information from children.
          </p>

          <h2>12. Cookies</h2>
          <p>
            We use strictly necessary cookies for authentication and functional
            cookies to remember preferences. You can disable cookies in your
            browser, but some features may stop working.
          </p>

          <h2>13. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Material changes will be
            notified through the site or by email. Your continued use after
            changes take effect constitutes acceptance.
          </p>
        </LegalArticle>
      </main>
      <Footer />
    </div>
  );
}

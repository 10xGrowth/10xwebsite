import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SaSarjan collects, uses, and protects your information across the collective prosperity ecosystem.",
  alternates: { canonical: "https://sasarjan.com/privacy" },
  openGraph: {
    url: "https://sasarjan.com/privacy",
    title: "Privacy Policy | SaSarjan",
    description:
      "How SaSarjan handles your information across the ecosystem.",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        <LegalArticle
          title="Privacy Policy"
          subtitle="Your trust matters. This policy explains what we collect when you join the SaSarjan ecosystem, and how we use it."
          updatedDate="April 20, 2026"
        >
          <h2>1. Who we are</h2>
          <p>
            SaSarjan operates the website at <strong>sasarjan.com</strong> and a
            shared ecosystem of platforms working towards collective prosperity.
            In this policy, &ldquo;we&rdquo;, &ldquo;us&rdquo;, and
            &ldquo;SaSarjan&rdquo; refer to the SaSarjan team. &ldquo;You&rdquo;
            refers to anyone who visits the site, creates a profile, joins a
            community, or contacts us.
          </p>

          <h2>2. Information we collect</h2>
          <h3>Information you provide</h3>
          <ul>
            <li><strong>Account and profile</strong> — name, email, password (hashed), profile photo, bio, profile type (entrepreneur, investor, student, professional), interests, and any other details you add.</li>
            <li><strong>Community posts</strong> — stories, ideas, internships, fellowships, problems, solutions, learning posts; media attachments; comments, likes, shares, bookmarks.</li>
            <li><strong>Initiative and booking forms</strong> — information you submit to express interest in an initiative or book a session.</li>
            <li><strong>Contact messages</strong> — name, email, subject, and message content.</li>
            <li><strong>Chat with the SaSarjan Guide</strong> — the messages you send and the responses returned.</li>
          </ul>

          <h3>Information collected automatically</h3>
          <ul>
            <li>Usage data — pages viewed, actions taken, referring URL.</li>
            <li>Device data — browser, operating system, approximate IP-based location, device identifiers.</li>
            <li>Cookies for authentication, preferences, and analytics.</li>
          </ul>

          <h3>Information from third parties</h3>
          <p>
            If you sign in with Google, we receive your name, email, and profile
            image from Google. We do not receive your Google password.
          </p>

          <h2>3. The ecosystem</h2>
          <p>
            SaSarjan is part of a larger family of platforms including
            10xGrowth and SevaPremi that share a common authentication system
            and a common database of user accounts. When you create an account,
            a single &ldquo;global profile&rdquo; is created for you. You
            separately choose which apps you want to join, and app-scoped
            profiles are created only for the apps you join. Content you post
            in one app is not automatically cross-posted to others.
          </p>

          <h2>4. How we use your information</h2>
          <ul>
            <li>Operate, maintain, and improve the platform and community.</li>
            <li>Authenticate you and keep your account secure.</li>
            <li>Respond to your messages and fulfil your requests.</li>
            <li>Send transactional emails (sign-in links, confirmations) and, if you opt in, updates about initiatives and events.</li>
            <li>Measure engagement to improve the experience.</li>
            <li>Detect and prevent abuse, fraud, and security incidents.</li>
            <li>Comply with legal obligations.</li>
          </ul>

          <h2>5. Sharing your information</h2>
          <ul>
            <li><strong>Service providers</strong> — hosting (Vercel), database and auth (Supabase), email (Resend), analytics, and AI providers that power the Guide. These vendors process data on our behalf.</li>
            <li><strong>Public content</strong> — posts, comments, and profile fields you mark public are visible to other users.</li>
            <li><strong>Legal and safety</strong> — when required by law or to protect rights, property, or safety.</li>
            <li><strong>Business transfers</strong> — in a merger, acquisition, or asset sale, subject to confidentiality.</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2>6. SaSarjan Guide (AI chat)</h2>
          <p>
            Messages sent to the Guide are processed by third-party large
            language model providers. Do not send sensitive personal,
            financial, or confidential information through the chat. Chat
            history may be stored so you can return to past conversations.
          </p>

          <h2>7. Data retention</h2>
          <p>
            We retain information while your account is active and for as long
            as needed to provide the services, comply with legal obligations,
            resolve disputes, and enforce our agreements. You can request
            deletion at any time.
          </p>

          <h2>8. Security</h2>
          <p>
            We use TLS in transit, hashed passwords, and role-based database
            access. No method of transmission or storage is perfectly secure;
            please use a strong, unique password.
          </p>

          <h2>9. International transfers</h2>
          <p>
            Our vendors may process data outside your country of residence.
            Where required, we rely on appropriate legal safeguards.
          </p>

          <h2>10. Your rights</h2>
          <p>
            Depending on your jurisdiction, you may have rights to access,
            correct, delete, export, restrict, or object to processing of your
            personal information. You can exercise most rights from your
            dashboard or by emailing us.
          </p>

          <h2>11. Children</h2>
          <p>
            The services are not directed to children under 16. We do not
            knowingly collect personal information from children.
          </p>

          <h2>12. Cookies</h2>
          <p>
            We use strictly necessary cookies for authentication and functional
            cookies for preferences. You can control cookies in your browser,
            but some features may stop working.
          </p>

          <h2>13. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Material changes will
            be announced through the site or by email. Continued use after the
            effective date constitutes acceptance.
          </p>
        </LegalArticle>
      </main>
      <Footer />
    </div>
  );
}

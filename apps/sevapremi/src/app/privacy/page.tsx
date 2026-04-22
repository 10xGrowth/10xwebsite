import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SevaPremi collects, uses, and protects your information as you take part in community Circles for change.",
  alternates: { canonical: "https://sevapremi.com/privacy" },
  openGraph: {
    url: "https://sevapremi.com/privacy",
    title: "Privacy Policy | SevaPremi",
    description:
      "How SevaPremi handles your information on the Circles platform.",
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
          subtitle="SevaPremi is built on trust. This policy explains what we collect when you join Circles, and how we use and protect it."
          updatedDate="April 20, 2026"
        >
          <h2>1. Who we are</h2>
          <p>
            SevaPremi operates the website at <strong>sevapremi.com</strong>, a
            platform for community Circles that bring changemakers, volunteers,
            donors, and NGOs together. In this policy, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;, and &ldquo;SevaPremi&rdquo; refer to the SevaPremi
            team. &ldquo;You&rdquo; refers to anyone who visits the site,
            creates a profile, joins a Circle, donates, or contacts us.
          </p>

          <h2>2. Information we collect</h2>
          <h3>Information you provide</h3>
          <ul>
            <li><strong>Account and profile</strong> — name, email, password (hashed), profile photo, bio, role (Organizer, Volunteer, Donor, NGO), and any details you choose to add.</li>
            <li><strong>Location</strong> — the state and city you select so we can show you relevant Circles. This is a coarse, user-selected location, not precise geolocation.</li>
            <li><strong>Circles activity</strong> — Circles you create or join, memberships, milestones, updates, and any content or media you contribute.</li>
            <li><strong>Community posts</strong> — stories, ideas, events, problems, solutions, circle updates, learning posts; comments, likes, shares, bookmarks.</li>
            <li><strong>Donations</strong> — when donation features are enabled, we collect the information required to process your contribution. Card and UPI details are handled by our payment processor; we do not store full card numbers.</li>
            <li><strong>Contact messages</strong> — name, email, and message content.</li>
          </ul>

          <h3>Information collected automatically</h3>
          <ul>
            <li>Usage data — pages viewed, Circles interacted with, referring URL.</li>
            <li>Device data — browser, operating system, approximate IP-based location, device identifiers.</li>
            <li>Cookies for authentication, preferences, and analytics.</li>
          </ul>

          <h3>Information from third parties</h3>
          <p>
            If you sign in with Google, we receive your name, email, and
            profile image from Google. For donations, our payment processor
            sends us transaction status and a reference, not your full payment
            instrument.
          </p>

          <h2>3. The ecosystem</h2>
          <p>
            SevaPremi is part of a shared ecosystem that also includes SaSarjan
            and 10xGrowth. A single account spans the ecosystem, but you
            separately choose which apps to join. Your SevaPremi activity —
            Circles, donations, community posts — stays within SevaPremi
            unless you explicitly share it elsewhere.
          </p>

          <h2>4. How we use your information</h2>
          <ul>
            <li>Operate Circles, profiles, the community feed, and related features.</li>
            <li>Match you with Circles and causes relevant to your location and interests.</li>
            <li>Process donations and issue receipts.</li>
            <li>Authenticate you and keep your account secure.</li>
            <li>Send transactional emails (sign-in links, donation receipts, Circle updates) and, if you opt in, newsletters.</li>
            <li>Measure impact and improve the platform.</li>
            <li>Detect and prevent abuse, fraud, and security incidents.</li>
            <li>Comply with legal, tax, and regulatory obligations (including, where applicable, records required for donation receipts).</li>
          </ul>

          <h2>5. Sharing your information</h2>
          <ul>
            <li><strong>Service providers</strong> — hosting (Vercel), database and auth (Supabase), email (Resend), analytics, payment processors (e.g. Razorpay for donations), and AI providers where used.</li>
            <li><strong>Circle organisers and NGOs</strong> — when you join a Circle or make a donation, the organiser or receiving NGO sees your name, profile, and relevant participation or contribution details so they can coordinate the work.</li>
            <li><strong>Public content</strong> — posts, comments, and profile fields you mark public are visible to other users.</li>
            <li><strong>Legal and safety</strong> — when required by law or to protect rights, property, or safety.</li>
            <li><strong>Business transfers</strong> — in a merger, acquisition, or asset sale, subject to confidentiality.</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2>6. Donations</h2>
          <p>
            Donations on SevaPremi are processed by a regulated payment
            processor. Card numbers, UPI credentials, and net-banking details
            are collected and stored by the processor, not by us. We store a
            transaction reference, amount, donor name, and (where you provide
            it) address and PAN necessary for receipt and tax purposes.
          </p>

          <h2>7. Data retention</h2>
          <p>
            We retain information while your account is active and for as long
            as needed to provide the services, comply with legal obligations
            (including donation and tax records), resolve disputes, and
            enforce our agreements.
          </p>

          <h2>8. Security</h2>
          <p>
            We use TLS in transit, hashed passwords, and role-based database
            access. Payment processing is delegated to PCI-compliant vendors.
            Please use a strong, unique password and keep it confidential.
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
            SevaPremi is not directed to children under 16. We do not
            knowingly collect personal information from children. If you are a
            minor looking to volunteer, please do so under the supervision of
            a parent, guardian, or institution.
          </p>

          <h2>12. Cookies</h2>
          <p>
            We use essential cookies for authentication and discovery
            preferences, and optional analytics cookies (Google Analytics)
            only after you give consent. For a full list of every cookie we
            set, its purpose, and its retention period, see our{" "}
            <a href="/cookie-policy">Cookie Policy</a>.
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

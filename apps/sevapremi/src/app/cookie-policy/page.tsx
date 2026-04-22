import type { Metadata } from "next";
import { LegalArticle } from "@platform/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies SevaPremi sets, why, and how long they last.",
  alternates: { canonical: "https://sevapremi.com/cookie-policy" },
  openGraph: {
    url: "https://sevapremi.com/cookie-policy",
    title: "Cookie Policy | SevaPremi",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        <LegalArticle
          title="Cookie Policy"
          subtitle="SevaPremi uses a small number of cookies. This page lists every one, explains its purpose, and tells you how long it lasts."
          updatedDate="April 22, 2026"
        >
          <h2>1. What are cookies?</h2>
          <p>
            Cookies are small text files stored in your browser by a website you
            visit. They allow the site to remember information across page loads
            — such as whether you are signed in or which city you selected.
          </p>

          <h2>2. How we use cookies</h2>
          <p>
            We use two categories of cookies: <strong>essential</strong> cookies
            that are required for the platform to work, and{" "}
            <strong>analytics</strong> cookies that are optional and only set
            after you give consent.
          </p>

          <h2>3. Cookie table</h2>

          <h3>Essential cookies — always active</h3>
          <p>
            These cookies are necessary for core functionality. They cannot be
            switched off without breaking authentication or the discovery
            experience. No personal data is shared with third parties through
            these cookies.
          </p>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Purpose</th>
                <th>Max age</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>sp_consent</code></td>
                <td>Stores your cookie preferences (analytics on/off) so we do not ask again.</td>
                <td>12 months</td>
              </tr>
              <tr>
                <td><code>sp_intent_cause</code></td>
                <td>Remembers the cause category you selected (e.g. Education, Health) to personalise Circle discovery on the home page.</td>
                <td>90 days</td>
              </tr>
              <tr>
                <td><code>sp_intent_location</code></td>
                <td>Remembers your selected city or location to show you local Circles and Changeleaders.</td>
                <td>90 days</td>
              </tr>
              <tr>
                <td><code>sb-*-auth-token</code></td>
                <td>Supabase authentication session — keeps you signed in between visits. Set by our auth provider (Supabase).</td>
                <td>7 days (rolling)</td>
              </tr>
            </tbody>
          </table>

          <h3>Analytics cookies — optional, consent required</h3>
          <p>
            These cookies are only set if you click <strong>Accept all</strong>{" "}
            or enable analytics in the <strong>Manage</strong> panel. They help
            us understand how people use SevaPremi so we can improve it. No
            personally identifiable information is sent to Google via these
            cookies.
          </p>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Purpose</th>
                <th>Max age</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>_ga</code></td>
                <td>Google Analytics — distinguishes unique visitors. Set by Google.</td>
                <td>2 years</td>
              </tr>
              <tr>
                <td><code>_ga_YELYHH7M36</code></td>
                <td>Google Analytics — maintains session state for property G-YELYHH7M36.</td>
                <td>24 hours</td>
              </tr>
            </tbody>
          </table>

          <h2>4. Managing your preferences</h2>
          <p>
            You can change your cookie preferences at any time by clicking the
            cookie icon in the footer, or by clearing cookies in your browser
            settings (which will cause the consent banner to reappear on your
            next visit).
          </p>
          <p>
            You can also opt out of Google Analytics across all sites using
            the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </p>

          <h2>5. No advertising or tracking cookies</h2>
          <p>
            We do not use advertising networks, retargeting pixels, social
            media tracking cookies, or any third-party cookies beyond Google
            Analytics (which is opt-in).
          </p>

          <h2>6. Changes to this policy</h2>
          <p>
            If we add new cookies we will update this table and revise the
            &ldquo;Updated&rdquo; date above. Material additions that require a
            new category of consent will trigger the consent banner again.
          </p>

          <h2>7. Contact</h2>
          <p>
            Questions about cookies? Email us at{" "}
            <a href="mailto:info@sevapremi.com">info@sevapremi.com</a>.
          </p>
        </LegalArticle>
      </main>
      <Footer />
    </div>
  );
}

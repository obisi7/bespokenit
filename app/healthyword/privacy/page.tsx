import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "HealThyWord Privacy Policy",
};

export default function HealThyWordPrivacy() {
  return (
    <>
      <Nav />
      <main style={{ maxWidth: 760, margin: "0 auto", padding: "var(--space-8) var(--space-4) var(--space-8)", fontSize: 14, lineHeight: 1.7 }}>
        <h1>HealThyWord Privacy Policy</h1>

        <p className="text-muted" style={{ fontSize: 12 }}>
          Last updated: December 24, 2026
        </p>

        <p>
          This policy explains what the HealThyWord app collects, why, who it is shared with and the choices you have. HealThyWord is provided by BespokenIT, Richmond, Virginia (&quot;we&quot;, &quot;us&quot;).
        </p>

        <p>
          What you write in HealThyWord can be deeply personal, and may reveal your religious beliefs, emotions or health. Please read the sections on AI features and on who can see your information.
        </p>

        <h3>1. What we collect</h3>

        <p>
          <strong>Account information</strong>
        </p>

        <ul>
          <li>Your email address, and your name if you give it or your sign-in provider shares it.</li>
          <li>Your password, stored only as a one-way hash, if you sign up with email.</li>
          <li>A profile picture from Google, or one you upload.</li>
          <li>A phone number or address, only if you have previously given us one.</li>
        </ul>

        <p>
          <strong>What you create in the app</strong>
        </p>

        <ul>
          <li>Journal entries, emotions you select and cover images.</li>
          <li>VentEase conversations, and the prayers, scripture and reflections generated from them.</li>
          <li>Habits, progress through faith journeys, and badges.</li>
        </ul>

        <p>
          <strong>Device and service information</strong>
        </p>

        <ul>
          <li>A push notification token, if you allow notifications.</li>
          <li>Subscription status and purchase history for HealThyWord. We never receive your card details.</li>
          <li>Technical information such as IP address, device type and error logs, handled by us and our service providers to run and secure the app.</li>
        </ul>

        <p>
          We do not collect your location or contacts, we do not show ads, and we do not use advertising or analytics trackers.
        </p>

        <h3>2. Camera, photos and microphone</h3>

        <p>
          We ask before using these, and you can change your answer in your device settings.
        </p>

        <ul>
          <li><strong>Camera and photos:</strong> to add a profile picture or journal cover image. We receive only the images you choose.</li>
          <li><strong>Microphone and speech recognition:</strong> to turn your speech into text. Your device&apos;s speech service (from Apple or Google) processes the audio and may send it to their servers. HealThyWord does not store your audio; it keeps only the resulting text if you send or save it.</li>
        </ul>

        <h3>3. How we use information</h3>

        <p>
          To run your account, save your content and progress, create the reflections you ask for, send reminders and the daily verse, manage subscriptions, send password reset emails, screen profile pictures for inappropriate content, keep the service secure, and meet legal obligations.
        </p>

        <h3>4. AI features</h3>

        <p>
          When you use VentEase or ask for a reflection, the text involved (your messages, recent messages in the conversation, your selected emotion, or your journal entry) is sent to <strong>Google&apos;s Gemini service</strong> to generate a response. Do not include information you are not comfortable having processed this way, such as other people&apos;s full names or identification numbers.
        </p>

        <p>
          Profile pictures you upload are sent to <strong>OpenAI</strong> to check for inappropriate content.
        </p>

        <h3>5. Who we share information with</h3>

        <p>
          We do not sell your personal information or share it for advertising. We use these service providers:
        </p>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><th style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Provider</th><th style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Purpose</th></tr></thead>
          <tbody>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Convex</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Database, file storage and server functions</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Google (Gemini)</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>AI replies and reflections</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>OpenAI</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Profile picture screening</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Resend</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Password reset emails</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>RevenueCat</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Subscription management</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Apple and Google</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Sign-in, payments, speech recognition and notification delivery</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Expo</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Notification delivery and app updates</td></tr>
            <tr><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Google Firebase Storage and Unsplash</td><td style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid #ddd", verticalAlign: "top" }}>Delivering images shown in the app</td></tr>
          </tbody>
        </table>

        <p>
          We may also disclose information if the law requires it, to protect someone&apos;s safety, or as part of a sale or transfer of the service, in which case this policy continues to apply to your information.
        </p>

        <p>
          These providers may process information in the United States and other countries.
        </p>

        <h3>6. Who can see your content</h3>

        <p>
          Other users cannot see your journal or VentEase conversations. They are not end-to-end encrypted: authorized BespokenIT personnel and our hosting provider are technically able to access stored data. We access it only when needed to support you, keep the service secure or comply with the law.
        </p>

        <p>
          Uploaded images are stored at a long, hard-to-guess web address. Anyone who has that address can open the image.
        </p>

        <h3>7. Security</h3>

        <p>
          Information is encrypted while it travels between the app and our servers. No system is completely secure, so we cannot guarantee security.
        </p>

        <h3>8. Keeping and deleting information</h3>

        <p>
          We keep your information while your account exists.
        </p>

        <p>
          <strong>To delete your account,</strong> open your Profile screen in the app and choose to delete your account. This removes your account details, journal entries, VentEase conversations, habits, progress and uploaded pictures.
        </p>

        <p>
          <strong>If you cannot use the app,</strong> email <a href="mailto:obisi7@gmail.com">obisi7@gmail.com</a> from the address on your account and ask us to delete it. We will respond within 30 days.
        </p>

        <p>
          Deleting your account does not cancel a subscription; cancel it in Google Play or your Apple settings. Purchase records may be kept by the app stores and RevenueCat, and copies may remain in our providers&apos; backups and logs for a limited time.
        </p>

        <h3>9. Your choices and rights</h3>

        <p>
          You can edit your journal entries in the app and turn off notifications and permissions in your device settings. To have a particular journal entry, VentEase conversation or other content deleted, email us. You can also ask us for a copy of your information, a correction or deletion. Depending on where you live, you may have further rights, including to object to or limit some processing, to withdraw consent, and to complain to your data protection authority. Where the law requires a legal basis, we rely on your consent (including for information about religious belief or health that you choose to write), on providing the service you asked for, and on our legitimate interest in keeping it secure.
        </p>

        <h3>10. Children</h3>

        <p>
          HealThyWord is not intended for children under 13, and we do not knowingly collect their information. If you believe a child has given us information, contact us and we will delete it.
        </p>

        <h3>11. Changes</h3>

        <p>
          We will update the date above when this policy changes, and tell you in the app or by email about material changes.
        </p>

        <h3>12. Contact</h3>

        <p>
          BespokenIT, Richmond, Virginia<br />
          Email: <a href="mailto:obisi7@gmail.com">obisi7@gmail.com</a>
        </p>
      </main>
      <Footer />
    </>
  );
}

export const metadata = {
  title: "Terms of Service | Its My Clock",
};

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex-1">
      <h1 className="text-3xl md:text-5xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
        <p className="text-sm text-gray-500">Last Updated: April 19, 2026</p>
        
        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Acceptance</h2>
          <p>By using Its My Clock, you agree to these terms.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. User Responsibilities</h2>
          <p>Users are responsible for any interactions or setups configured on their device using this PWA.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Prohibited Uses</h2>
          <p>No unlawful use, transmitting malware, or impersonating personnel.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">4. Liability</h2>
          <p>Its My Clock is not liable for indirect or consequential damages. This countdown is for entertainment and personal use.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">5. Termination</h2>
          <p>We reserve the right to suspend access for breaches of these terms.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">Contact</h2>
          <p>For questions, email <a href="mailto:hello@itsmyapp.co.uk" className="text-white hover:underline">hello@itsmyapp.co.uk</a>.</p>
        </section>
      </div>
    </main>
  );
}

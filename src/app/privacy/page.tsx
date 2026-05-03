export const metadata = {
  title: "Privacy Policy | Its My Clock",
};

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex-1">
      <h1 className="text-3xl md:text-5xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
        <p className="text-sm text-gray-500">Last Updated: April 19, 2026</p>
        
        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Data Collection</h2>
          <p>Includes Identity (Name), Contact (Email), Technical (IP), and Usage data where applicable.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. Legitimate Interests (2027 Update)</h2>
          <p>We process data for "Recognised Legitimate Interests" including security, emergency response, and crime prevention without requiring a balancing test.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Automated Decisions</h2>
          <p>If AI is used for significant user decisions, users have the right to meaningful human intervention.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">4. Complaint Rights</h2>
          <p>Users have a right to complain directly via our electronic form. We must acknowledge all complaints within 30 days.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">Contact</h2>
          <p>To exercise your rights, email <a href="mailto:hello@itsmyapp.co.uk" className="text-white hover:underline">hello@itsmyapp.co.uk</a>.</p>
        </section>
      </div>
    </main>
  );
}

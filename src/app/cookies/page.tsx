export const metadata = {
  title: "Cookie Policy | Its My Clock",
};

export default function CookiesPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex-1">
      <h1 className="text-3xl md:text-5xl font-bold mb-8">Cookie Policy</h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
        <p className="text-sm text-gray-500">Last Updated: April 19, 2026</p>
        
        <p>This policy explains how Its My Clock uses cookies and similar technologies.</p>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Strictly Necessary Cookies</h2>
          <p>These cookies are essential for security and basic app function (e.g., remembering your cookie preferences or UI appearance settings like Dark Mode).</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. Statistical/Performance Cookies</h2>
          <p>Used to improve our service by understanding how users interact with the site. You can opt out using our cookie banner.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Third-Party Tracking</h2>
          <p>Marketing and external scripts. These remain blocked until a positive "Accept" action occurs via our consent banner.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">Managing Your Cookies</h2>
          <p>You can manage your cookie preferences at any time by clearing your browser cookies, which will prompt our banner to appear again, or using browser settings to block cookies entirely.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">Contact</h2>
          <p>For more information, contact <a href="mailto:hello@itsmyapp.co.uk" className="text-white hover:underline">hello@itsmyapp.co.uk</a>.</p>
        </section>
      </div>
    </main>
  );
}

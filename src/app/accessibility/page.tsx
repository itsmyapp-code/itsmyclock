export const metadata = {
  title: "Accessibility Statement | Its My Clock",
};

export default function AccessibilityPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex-1">
      <h1 className="text-3xl md:text-5xl font-bold mb-8">Accessibility Statement</h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
        <p className="text-sm text-gray-500">Last Updated: April 19, 2026</p>
        
        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Commitment</h2>
          <p>Its My Clock targets WCAG 2.1 Level AA compliance to ensure that our application is accessible to everyone.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. Support & Features</h2>
          <p>We are continuously working to improve accessibility, which includes:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Keyboard navigation compatibility across all interactive elements.</li>
            <li>Screen reader compatibility with proper ARIA labels.</li>
            <li>High contrast visual elements for readability.</li>
            <li>Equal prominence for all critical consent and settings controls.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Feedback</h2>
          <p>If you encounter any accessibility barriers, please contact us at <a href="mailto:hello@itsmyapp.co.uk" className="text-white hover:underline">hello@itsmyapp.co.uk</a> so we can address the issue promptly.</p>
        </section>
      </div>
    </main>
  );
}

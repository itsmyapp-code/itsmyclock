import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 py-8 mt-auto z-40 relative">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Its My Clock. All rights reserved.
        </div>
        
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
            Cookie Policy
          </Link>
          <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
            Accessibility
          </Link>
          <a href="mailto:hello@itsmyapp.co.uk" className="text-gray-400 hover:text-white transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}

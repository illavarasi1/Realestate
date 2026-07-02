import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">🏠 RealEstate</h3>
          <p>
            Your trusted platform to buy, sell and rent properties across India.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/properties" className="hover:text-white transition">
                All Properties
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white transition">
                Login
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-white transition">
                Register
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <p>support@realestate.com</p>
          <p>+91 90000 00000</p>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-xs">
        © {new Date().getFullYear()} RealEstate Platform. Built with Next.js,
        Express & PostgreSQL.
      </div>
    </footer>
  );
}

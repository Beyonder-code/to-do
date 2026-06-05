import { Outfit } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap"
});

export const metadata = {
  title: "Simple To-Do List Application - College Project",
  description: "A straightforward To-Do List web application built for a college database project using Next.js and Firebase."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.className}>
      <body>
        {/* Navigation Navbar */}
        <nav className="navbar">
          <div className="navbar-container">
            <Link href="/" className="navbar-logo">
              🎓 TaskManager
            </Link>
            <ul className="navbar-menu">
              <li>
                <Link href="/" className="navbar-link">To-Do Dashboard</Link>
              </li>
              <li>
                <Link href="/notes" className="navbar-link">Quick Notes</Link>
              </li>
              <li>
                <Link href="/stats" className="navbar-link">Task Stats</Link>
              </li>
              <li>
                <Link href="/contact" className="navbar-link">Contact Us</Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content Area */}
        <div className="page-wrapper">
          {children}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-container">
            <p>© 2026 Student To-Do List Project. Developed for Academic Submission.</p>
            <p>Powered by Next.js & Firebase Firestore</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

import Link from 'next/link';
import './globals.css';

// The layout wraps every page: top bar above, footer below.
export const metadata = {
  title: 'CureRate',
  description:
    'Find out if a disease can be cured and what research is happening now.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <div className="container">
            <Link href="/" className="logo">
              CureRate
            </Link>
            <nav className="nav">
              <Link href="/#conditions">Conditions</Link>
              <a href="#">Numbers</a>
              <a href="#">Research</a>
              <a href="#">Updates</a>
              <a href="#">Sources</a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <div className="container">
            <p>Information on CureRate does not replace care from a doctor. If you have questions about your health, speak to one.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

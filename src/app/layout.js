import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <nav>Navbar yahan</nav>

        {children}

        <footer>Footer yahan</footer>
      </body>
    </html>
  );
}

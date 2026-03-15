
import "./globals.css";

export const metadata = {
  title: "Portfolio BTS SIO",
  description: "Portfolio SISR"
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}

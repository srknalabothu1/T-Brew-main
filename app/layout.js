import "./globals.css";

export const metadata = {
  title: "T-Brew Restaurant",
  description: "Modern restaurant web application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Rapid Crisis Response",
  description: "Emergency report management"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="app-shell">{children}</body>
    </html>
  );
}

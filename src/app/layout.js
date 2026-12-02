import "./globals.css";

export const metadata = {
  title: "Yogitha | Portfolio",
  description: "Portfolio of Yogitha - Computer Science Engineering Student",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
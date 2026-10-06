import "./globals.css";

export const metadata = {
  title: "Thushar J | Portfolio",
  description: "Portfolio of Thushar J - Computer Science Engineering Student",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
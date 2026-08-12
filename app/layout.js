import "./globals.css";

export const metadata = {
  title: "AquaVest | Sustainable Aquaculture Investment",
  description:
    "AquaVest connects you to verified fish farming projects with transparent operations, real farm data, and competitive returns.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
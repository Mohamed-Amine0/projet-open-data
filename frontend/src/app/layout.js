import "./globals.css";

export const metadata = {
  title: "NYPD Crime Analytics",
  description: "Analyse spatio-temporelle et cartographie de la criminalité à New York",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

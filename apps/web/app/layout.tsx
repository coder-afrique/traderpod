import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Trader's Pod MVP",
  description: "Discipline enforcement mirror for traders"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

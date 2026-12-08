import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata = {
  title: {
    default: "Marching Band Simphony",
    template: "%s | Marching Band Simphony"
  },
  description: "Official website and documentation portal for Marching Band Simphony.",
  openGraph: {
    title: "Marching Band Simphony",
    description: "Precision in every step. Harmony in every sound.",
    type: "website"
  },
  icons: {
    icon: "/images/marching-band-simphony-logo.png",
    apple: "/images/marching-band-simphony-logo.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

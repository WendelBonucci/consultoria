import "./globals.css";
import Header from "@/layout/Header/Header";
import Footer from "@/layout/Footer/Footer";

export const metadata = {
  title: "Consultoria-Online || Lare Sampaio",
  description: "Consultoria Online para lhe ajudar na sua vida Fitness",
  icon: {
    icon: '/icon.png'
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body className={''}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

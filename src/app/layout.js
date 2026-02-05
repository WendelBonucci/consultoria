import "./globals.css";
import Header from "@/layout/Header/Header";

export const metadata = {
  title: "Consultoria-Online || Lare Sampaio",
  description: "Consultoria Online para lhe ajudar na sua vida Fitness",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body className={''}>
        <Header />
        {children}
      </body>
    </html>
  );
}

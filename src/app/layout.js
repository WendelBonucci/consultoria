import "./globals.css";
import Header from "@/layout/Header/Header";
import Footer from "@/layout/Footer/Footer";
import Loading from "@/components/Loading/Loading";

export const metadata = {
  metadataBase: new URL("https://consultoria-ls.vercel.app"),
  title: { default: "Team Lare | Consultoria online com Lareska Sampaio", template: "%s | Team Lare" },
  description: "Conheça a consultoria online Team Lare, o acompanhamento, os resultados de alunos e os canais de contato.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Team Lare", title: "Team Lare | Consultoria online", description: "Acompanhamento e evolução na sua rotina fitness.", images: [{ url: "/lare.jpeg", alt: "Lareska Sampaio" }] },
  twitter: { card: "summary_large_image", images: ["/lare.jpeg"] },
};

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body><Loading /><a className="skip-link" href="#conteudo">Ir para o conteúdo</a><Header /><main id="conteudo">{children}</main><Footer /></body></html>;
}

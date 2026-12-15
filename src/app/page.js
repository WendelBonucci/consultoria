import InitialContent from "@/components/InitialContent/InitialContent";
import About from "@/components/About/About";
import Consulting from "@/components/Consulting/Consulting";
import Results from "@/components/Results/Results";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <><InitialContent /><About /><Results /><Consulting /></>;
}

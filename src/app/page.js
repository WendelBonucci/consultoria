import styles from "./page.module.css";
import InitialContent from "@/components/InitialContent/InitialContent";
import About from "@/components/About/About";
import Consulting from "@/components/Consulting/Consulting";
import Results from "@/components/Results/Results";

export default function Home() {
  return (
    <div className={styles.page}>
      <InitialContent />
      <About />
      <Results/>
      <Consulting />
    </div>
  );
}

import styles from "./page.module.css";
import InitialContent from "@/components/InitialContent/InitialContent";
import About from "@/components/About/About";
import Consulting from "@/components/Consulting/Consulting";

export default function Home() {
  return (
    <div className={styles.page}>
      <InitialContent />
      <About />
      <Consulting />
    </div>
  );
}

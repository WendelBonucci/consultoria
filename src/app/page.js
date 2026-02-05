import styles from "./page.module.css";
import InitialContent from "@/components/InitialContent/InitialContent";

export default function Home() {
  return (
    <div className={styles.page}>
      <InitialContent />
    </div>
  );
}

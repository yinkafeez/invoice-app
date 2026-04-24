import styles from "./EmptyState.module.css";
import empty from "../../assets/empty.png";

export default function EmptyState() {
  return (
    <div className={styles.container}>
      <img
        src={empty}
        alt="No invoices illustration"
        className={styles.illustration}
      />
      <div className={styles.content}>
        <h2 className={styles.title}>There is nothing here</h2>
        <p className={styles.description}>
          Create an invoice by clicking the <br />
          <strong>New Invoice</strong> button and get started
        </p>
      </div>
    </div>
  );
}

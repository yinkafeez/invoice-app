import styles from "./StatusBadge.module.css";

export default function StatusBadge({ status }) {
  // Ensure status is lowercase for CSS class matching
  const statusClass = status.toLowerCase();

  return (
    <div className={`${styles.badge} ${styles[statusClass]}`}>
      <div className={styles.dot}></div>
      <span>{status}</span>
    </div>
  );
}

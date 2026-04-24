import styles from "./DetailHeader.module.css";
import StatusBadge from "../..//ui/StatusBadge";

export default function DetailHeader({ invoice }) {
  return (
    <div className={styles.header}>
      <div className={styles.statusGroup}>
        <span className={styles.statusLabel}>Status</span>
        <StatusBadge status={invoice.status} />
      </div>
      <div className={styles.desktopActions}>
        <button className={styles.editBtn}>Edit</button>
        <button
          className={styles.deleteBtn}
          onClick={() => deleteInvoice(invoice.id)}
        >
          Delete
        </button>
        <button
          className={styles.paidBtn}
          onClick={() => markAsPaid(invoice.id)}
        >
          Mark as Paid
        </button>
      </div>
    </div>
  );
}

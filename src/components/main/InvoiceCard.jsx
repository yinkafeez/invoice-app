import { Link } from "react-router-dom";
import styles from "./InvoiceList.module.css";
import { IoChevronForward } from "react-icons/io5";
export default function InvoiceCard({ invoice }) {
  return (
    <Link to={`/invoice/${invoice.id}`} className={styles.linkWrapper}>
      <div className={styles.card}>
        <span className={styles.id}>
          <span>#</span>
          {invoice.id}
        </span>
        <span className={styles.date}>Due {invoice.date}</span>
        <span className={styles.name}>{invoice.name}</span>
        <span className={styles.total}>£ {invoice.total}</span>
        <div
          className={`${styles.status} ${styles[invoice.status.toLowerCase()]}`}
        >
          <div className={styles.dot}></div>
          {invoice.status}
        </div>
        <IoChevronForward className={styles.arrow} />
      </div>
    </Link>
  );
}

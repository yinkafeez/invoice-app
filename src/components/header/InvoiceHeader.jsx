import styles from "./InvoiceHeader.module.css";
import { IoAddCircle, IoChevronDown } from "react-icons/io5";

export default function InvoiceHeader({ count, onClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.titleArea}>
        <h1>Invoices</h1>
        <p>There are {count} total invoices</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.filter}>
          <span>Filter by status</span>
          <IoChevronDown color="#7C5DFA" />
        </div>

        <button className={styles.newBtn} onClick={onClick}>
          <div className={styles.plusCircle}>
            <IoAddCircle size={32} />
          </div>
          <span>New Invoice</span>
        </button>
      </div>
    </header>
  );
}

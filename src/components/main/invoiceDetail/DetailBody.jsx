import styles from "./DetailBody.module.css";

export default function DetailBody({ invoice }) {
  return (
    <div className={styles.body}>
      <div className={styles.topSection}>
        <div>
          <h1 className={styles.id}>
            <span>#</span>
            {invoice.id}
          </h1>
          <p className={styles.category}>{invoice.description}</p>
        </div>
        <div className={styles.senderAddress}>
          <p>{invoice.senderAddress.street}</p>
          <p>{invoice.senderAddress.city}</p>
          <p>{invoice.senderAddress.postCode}</p>
          <p>{invoice.senderAddress.country}</p>
        </div>
      </div>

      <div className={styles.middleSection}>
        <div className={styles.dateCol}>
          <div>
            <p className={styles.label}>Invoice Date</p>
            <p className={styles.bold}>{invoice.createdAt}</p>
          </div>
          <div>
            <p className={styles.label}>Payment Due</p>
            <p className={styles.bold}>{invoice.paymentDue}</p>
          </div>
        </div>

        <div className={styles.billTo}>
          <p className={styles.label}>Bill To</p>
          <p className={styles.bold}>{invoice.clientName}</p>
          <div className={styles.clientAddress}>
            <p>{invoice.clientAddress.street}</p>
            <p>{invoice.clientAddress.city}</p>
            <p>{invoice.clientAddress.postCode}</p>
            <p>{invoice.clientAddress.country}</p>
          </div>
        </div>

        <div className={styles.sentTo}>
          <p className={styles.label}>Sent to</p>
          <p className={styles.bold}>{invoice.clientEmail}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.table}>
          {invoice.items.map((item, index) => (
            <div key={index} className={styles.itemRow}>
              <div>
                <p className={styles.bold}>{item.name}</p>
                <p className={styles.qtyMobile}>
                  {item.quantity} x £ {item.price.toFixed(2)}
                </p>
              </div>
              <p className={`${styles.desktopOnly} ${styles.label}`}>
                {" "}
                {item.quantity}
              </p>
              <p className={`${styles.desktopOnly} ${styles.label}`}>
                £ {item.price.toFixed(2)}
              </p>
              <p className={styles.bold}>£ {item.total.toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className={styles.totalBar}>
          <p>Amount Due</p>
          <p className={styles.grandTotal}>£ {invoice.total.toFixed(2)}</p>
        </div>
      </div>

      {/* Mobile Action Bar (Fixed at bottom) */}
      <div className={styles.mobileActions}>
        <button className={styles.editBtn}>Edit</button>
        <button className={styles.deleteBtn}>Delete</button>
        <button className={styles.paidBtn}>Mark as Paid</button>
      </div>
    </div>
  );
}

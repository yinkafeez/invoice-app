import { useState } from "react";
import styles from "./InvoiceList.module.css";
import InvoiceHeader from "../header/InvoiceHeader";
import InvoiceCard from "./InvoiceCard";
import EmptyState from "./EmptyState";
import { useInvoices } from "../../context/InvoiceContext";
import CreateInvoiceForm from "./createInvoice/CreateInvoiceForm";

export default function InvoiceList() {
  const { invoices } = useInvoices();
  const [isFormOpen, setIsFormOpen] = useState(false);
  return (
    <div className={styles.wrapper}>
      <InvoiceHeader
        count={invoices.length}
        onClick={() => setIsFormOpen(true)}
      />

      <div className={styles.list}>
        {invoices.length > 0 ? (
          invoices.map((inv) => <InvoiceCard key={inv.id} invoice={inv} />)
        ) : (
          <EmptyState />
        )}
      </div>

      {/* create invoice form */}
      <CreateInvoiceForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}

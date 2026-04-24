import { useParams, useNavigate } from "react-router-dom";
import { IoChevronBack } from "react-icons/io5";
import { useInvoices } from "../../../context/InvoiceContext";
import DetailHeader from "./DetailHeader";
import DetailBody from "./DetailBody";
import styles from "./DetailBody.module.css";

export default function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { filteredInvoices, markAsPaid } = useInvoices();

  const invoice = filteredInvoices.find((inv) => inv.id === id);

  if (!invoice) return <div className={styles.container}>Loading...</div>;

  if (!invoice) return <p>Invoice not found</p>;

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate("/")}>
        <IoChevronBack color="#7C5DFA" /> Go back
      </button>

      <DetailHeader invoice={invoice} onPaid={() => markAsPaid(invoice.id)} />
      <DetailBody invoice={invoice} />
    </div>
  );
}

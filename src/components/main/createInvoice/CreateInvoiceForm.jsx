import { useState } from "react";
import { IoTrash, IoCalendarOutline, IoChevronDown } from "react-icons/io5";
import { useInvoices } from "../../../context/InvoiceContext";
import styles from "./CreateInvoiceForm.module.css";

export default function CreateInvoiceForm({
  isOpen,
  onClose,
  isEdit = false,
  invoiceData = null,
}) {
  const { addInvoice } = useInvoices();

  const initialFormState = invoiceData || {
    senderAddress: { street: "", city: "", postCode: "", country: "" },
    clientName: "",
    clientEmail: "",
    clientAddress: { street: "", city: "", postCode: "", country: "" },
    createdAt: new Date().toISOString().slice(0, 10),
    paymentTerms: 30,
    description: "",
    items: [{ name: "", quantity: 1, price: 0, total: 0 }],
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleNestedChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  return (
    <div
      className={`${styles.overlay} ${isOpen ? styles.show : ""}`}
      onClick={onClose}
    >
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <form className={styles.formScroll}>
          <h1 className={styles.title}>
            {isEdit ? `Edit #${formData.id}` : "New Invoice"}
          </h1>

          {/* BILL FROM */}
          <section className={styles.section}>
            <h4 className={styles.groupLabel}>Bill From</h4>
            <div className={styles.inputGroup}>
              <label>Street Address</label>
              <input
                type="text"
                value={formData.senderAddress.street}
                onChange={(e) =>
                  handleNestedChange("senderAddress", "street", e.target.value)
                }
              />
            </div>
            <div className={styles.grid3Cols}>
              <div className={styles.inputGroup}>
                <label>City</label>
                <input
                  type="text"
                  value={formData.senderAddress.city}
                  onChange={(e) =>
                    handleNestedChange("senderAddress", "city", e.target.value)
                  }
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Post Code</label>
                <input
                  type="text"
                  value={formData.senderAddress.postCode}
                  onChange={(e) =>
                    handleNestedChange(
                      "senderAddress",
                      "postCode",
                      e.target.value,
                    )
                  }
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Country</label>
                <input
                  type="text"
                  value={formData.senderAddress.country}
                  onChange={(e) =>
                    handleNestedChange(
                      "senderAddress",
                      "country",
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>
          </section>

          {/* BILL TO */}
          <section className={styles.section}>
            <h4 className={styles.groupLabel}>Bill To</h4>
            <div className={styles.inputGroup}>
              <label>Client's Name</label>
              <input type="text" value={formData.clientName} />
            </div>
            <div className={styles.inputGroup}>
              <label>Client's Email</label>
              <input
                type="email"
                placeholder="e.g. email@example.com"
                value={formData.clientEmail}
              />
            </div>
            <div className={styles.inputGroup}>
              <label>Street Address</label>
              <input type="text" value={formData.clientAddress.street} />
            </div>
            <div className={styles.grid3Cols}>
              <div className={styles.inputGroup}>
                <label>City</label>
                <input type="text" value={formData.clientAddress.city} />
              </div>
              <div className={styles.inputGroup}>
                <label>Post Code</label>
                <input type="text" value={formData.clientAddress.postCode} />
              </div>
              <div className={styles.inputGroup}>
                <label>Country</label>
                <input type="text" value={formData.clientAddress.country} />
              </div>
            </div>
          </section>

          {/* DATE & DESCRIPTION */}
          <section className={styles.grid2Cols}>
            <div className={styles.inputGroup}>
              <label>Invoice Date</label>
              <div className={styles.inputWithIcon}>
                <input type="date" value={formData.createdAt} />
                <IoCalendarOutline className={styles.icon} />
              </div>
            </div>
            <div className={styles.inputGroup}>
              <label>Payment Terms</label>
              <div className={styles.inputWithIcon}>
                <select
                  value={formData.paymentTerms}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentTerms: e.target.value })
                  }
                >
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={30}>Net 30 Days</option>
                </select>
                <IoChevronDown className={styles.iconPurple} />
              </div>
            </div>
          </section>

          <div className={styles.inputGroup}>
            <label>Project Description</label>
            <input
              type="text"
              placeholder="e.g. Graphic Design Service"
              value={formData.description}
            />
          </div>

          {/* ITEM LIST */}
          <section className={styles.itemSection}>
            <h3 className={styles.itemHeader}>Item List</h3>
            <div className={styles.itemGridHeader}>
              <span>Item Name</span>
              <span>Qty.</span>
              <span>Price</span>
              <span>Total</span>
              <span></span>
            </div>
            {formData.items.map((item, index) => (
              <div key={index} className={styles.itemRow}>
                <input
                  className={styles.itemNameInput}
                  type="text"
                  value={item.name}
                />
                <input
                  className={styles.itemQtyInput}
                  type="number"
                  value={item.quantity}
                />
                <input
                  className={styles.itemPriceInput}
                  type="number"
                  value={item.price}
                />
                <div className={styles.itemTotalDisplay}>
                  {item.total.toFixed(2)}
                </div>
                <button type="button" className={styles.deleteBtn}>
                  <IoTrash />
                </button>
              </div>
            ))}
            <button type="button" className={styles.addNewBtn}>
              + Add New Item
            </button>
          </section>
        </form>

        <div className={styles.footer}>
          {isEdit ? (
            <>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className={styles.saveChangesBtn}>
                Save Changes
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.discardBtn}
                onClick={onClose}
              >
                Discard
              </button>
              <div className={styles.footerRight}>
                <button type="button" className={styles.draftBtn}>
                  Save as Draft
                </button>
                <button type="submit" className={styles.sendBtn}>
                  Save & Send
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

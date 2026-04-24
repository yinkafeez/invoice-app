import { createContext, useContext, useState, useEffect } from "react";

import { DEMO_INVOICES } from "../data/demoData";
import { generateId } from "../utils/generateId";

const InvoiceContext = createContext();

export const InvoiceProvider = ({ children }) => {
  // Load from localStorage or use empty array
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem("invoices");
    // If local storage is empty, use the Demo Data as a starting point
    if (!saved || JSON.parse(saved).length === 0) {
      localStorage.setItem("invoices", JSON.stringify(DEMO_INVOICES));
      return DEMO_INVOICES;
    }
    return JSON.parse(saved);
  });

  const [filter, setFilter] = useState([]);

  // Sync to localStorage whenever invoices change
  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  function addInvoice(newInvoiceData) {
    // Generate the complex ID
    const newId = generateId();

    // Convert form quantity/price into actual numbers and compute item totals
    const finalItems = newInvoiceData.items.map((item) => {
      const qty = Number(item.quantity);
      const price = Number(item.price);
      return {
        ...item,
        quantity: qty,
        price: price,
        total: qty * price,
      };
    });

    // Compute grand total
    const grandTotal = finalItems.reduce((sum, item) => sum + item.total, 0);

    const completeInvoice = {
      id: newId,
      ...newInvoiceData,
      status: "pending", // Per design, 'Save & Send' makes it Pending
      items: finalItems,
      total: grandTotal,
    };

    setInvoices((prev) => [completeInvoice, ...prev]);
  }

  function editInvoice(id, updatedInvoice) {
    setInvoices(invoices.map((inv) => (inv.id === id ? updatedInvoice : inv)));
  }

  function deleteInvoice(id) {
    setInvoices(invoices.filter((inv) => inv.id !== id));
  }

  function markAsPaid(id) {
    setInvoices(
      invoices.map((inv) => (inv.id === id ? { ...inv, status: "paid" } : inv)),
    );
  }

  // Logic to filter invoices by status
  const filteredInvoices = invoices.filter((inv) => {
    if (filter.length === 0) return true;
    return filter.includes(
      inv.status.charAt(0).toUpperCase() + inv.status.slice(1),
    );
  });

  return (
    <InvoiceContext.Provider
      value={{
        invoices,
        filteredInvoices,
        addInvoice,
        editInvoice,
        deleteInvoice,
        markAsPaid,
        filter,
        setFilter,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoices = () => useContext(InvoiceContext);

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";
import Sidebar from "./components/sidebar/Sidebar";
import InvoiceList from "./components/main/InvoiceList";
import InvoiceDetail from "./components/main/invoiceDetail/InvoiceDetail";
import styles from "./App.module.css";
import { InvoiceProvider } from "./context/InvoiceContext";
import { ThemeProvider } from "./context/ThemeContext";

function Layout() {
  return (
    <div className={styles.appLayout}>
      <Sidebar />
      <main className={styles.mainContent}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <InvoiceProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<InvoiceList />} />
              <Route path="/invoice/:id" element={<InvoiceDetail />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </InvoiceProvider>
    </ThemeProvider>
  );
}

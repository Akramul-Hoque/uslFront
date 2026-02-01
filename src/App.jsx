import React, { useEffect, useState } from "react";
import { getLoans } from "./api";
import LoanList from "./components/LoanList";
import LoanSummary from "./components/LoanSummary";

export default function App() {
  const [loansPage, setLoansPage] = useState({ content: [] });
  const [selectedLoanId, setSelectedLoanId] = useState(null);
  const [page, setPage] = useState(0);

  const fetchLoans = async (p = 0) => {
    try {
      const data = await getLoans(p, 10);
      setLoansPage(data);
      // Do NOT auto-select a loan on load
    } catch (err) {
      console.error("Failed to load loans", err);
      alert("Failed to load loans. See console.");
    }
  };

  useEffect(() => {
    fetchLoans(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <div className="app">
      <header>
        <h1>Loan Dashboard</h1>
      </header>

      <main>
        <section className="left">
          <div className="controls">
            <button onClick={() => fetchLoans(page)}>Refresh</button>
            <button disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
              Prev
            </button>
            <button disabled={loansPage.last} onClick={() => setPage((p) => p + 1)}>
              Next
            </button>
          </div>

          <LoanList loans={loansPage.content || []} selectedLoanId={selectedLoanId} onSelect={(id) => setSelectedLoanId(id)} />
        </section>
      </main>

      {selectedLoanId && (
        <div className="modal-overlay" onClick={() => setSelectedLoanId(null)}>
          <div className="modal-summary" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedLoanId(null)} aria-label="Close summary">&times;</button>
            <LoanSummary loanId={selectedLoanId} onPaymentMade={() => fetchLoans(page)} />
          </div>
        </div>
      )}
    </div>
  );
}

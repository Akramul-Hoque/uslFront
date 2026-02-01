import React, { useEffect, useState } from "react";
import { getLoanSummary, addPayment } from "../api";

export default function LoanSummary({ loanId, onPaymentMade }) {
  const [summary, setSummary] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchSummary = async (id) => {
    setLoading(true);
    try {
      const data = await getLoanSummary(id);
      setSummary(data);
    } catch (err) {
      console.error("Failed to fetch summary", err);
      alert("Failed to load loan summary.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loanId) fetchSummary(loanId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loanId]);

  const submitPayment = async (e) => {
    e.preventDefault();
    if (!payAmount || isNaN(payAmount)) return alert("Enter valid amount");
    try {
      await addPayment({ loanId, amountPaid: parseFloat(payAmount) });
      setPayAmount("");
      await fetchSummary(loanId);
      if (onPaymentMade) onPaymentMade();
      alert("Payment recorded");
    } catch (err) {
      console.error("Payment error", err);
      alert("Failed to add payment.");
    }
  };

  if (loading || !summary)
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "180px",
        }}
      >
        <div className="lds-spinner" style={{ marginBottom: "18px" }}>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div style={{ color: "#64748b", fontSize: "1.1rem" }}>
          Loading summary...
        </div>
      </div>
    );

  return (
    <div className="summary">
      <h2>{summary.customerName}</h2>
      <div className="fields">
        <div>Loan ID: {summary.id}</div>
        <div>Principal: {Number(summary.principalAmount).toFixed(2)}</div>
        <div>Interest Rate: {summary.interestRate}%</div>
        <div>Tenure: {summary.tenureMonths} months</div>
        <div>
          Status: <strong>{summary.status}</strong>
        </div>
        <div>Created: {summary.createDate}</div>
        <div>Total Expected EMI: {summary.totalExpectedEmi?.toFixed(2)}</div>
        <div>Total Paid: {summary.totalPaid?.toFixed(2) ?? 0}</div>
        <div>
          Remaining Balance:{" "}
          {summary.remainingBalance?.toFixed(2) ?? "-"}
        </div>
      </div>

      <form onSubmit={submitPayment} className="payment-form">
        <input
          type="number"
          step="0.01"
          placeholder="Amount to pay"
          value={payAmount}
          onChange={(e) => setPayAmount(e.target.value)}
        />
        <button type="submit">Add Payment</button>
      </form>
    </div>
  );
}

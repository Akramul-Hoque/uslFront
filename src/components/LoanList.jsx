import React from "react";

export default function LoanList({ loans, selectedLoanId, onSelect }) {
  if (!loans || loans.length === 0)
    return (
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 2px 8px #0001",
          padding: "32px 0",
          textAlign: "center",
          color: "#64748b",
          fontSize: "1.1rem",
          marginTop: "32px",
        }}
      >
        <span
          style={{
            fontSize: "2.2rem",
            display: "block",
            marginBottom: "10px",
          }}
        >
          📭
        </span>
        No loans found.
      </div>
    );

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "18px",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.3rem",
            color: "#1e293b",
            letterSpacing: "0.5px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          Loans
          <span
            style={{
              background: "#2563eb",
              color: "#fff",
              borderRadius: "12px",
              fontSize: "0.98rem",
              fontWeight: 600,
              padding: "2px 12px",
              marginLeft: "6px",
              letterSpacing: "0.5px",
              boxShadow: "0 1px 4px #2563eb22",
            }}
          >
            {loans.length}
          </span>
        </h2>
      </div>
      <div className="loan-list">
        {loans.map((l) => (
          <div
            key={l.id}
            className={`loan-item ${
              selectedLoanId === l.id ? "selected" : ""
            }`}
            onClick={() => onSelect(l.id)}
            style={{ position: "relative", paddingTop: "28px" }}
          >
            <div
              style={{
                position: "absolute",
                top: "8px",
                left: "16px",
                fontSize: "1.05rem",
                color: "#64748b",
                fontWeight: 500,
                letterSpacing: "0.5px",
              }}
              title={`Loan ID: ${l.id}`}
            >
              #{l.id}
            </div>
            <div className="loan-top">
              <span
                style={{
                  fontSize: "1.5rem",
                  marginRight: "10px",
                }}
                role="img"
                aria-label="user"
              >
                👤
              </span>
              <strong>{l.customerName}</strong>
              <span className={`status ${l.status.toLowerCase()}`}>
                {l.status}
              </span>
            </div>
            <div className="loan-meta">
              <span title="Principal">
                💰{" "}
                {Number(l.principalAmount).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
              <span title="EMI Total">
                📅 {l.totalExpectedEmi?.toFixed(2) ?? "-"}
              </span>
              <span title="Tenure">⏳ {l.tenureMonths}m</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

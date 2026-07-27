import React from "react";
import { X, Sliders, Shield } from "lucide-react";

export function SettingsModal({ onClose, slippageTolerance, setSlippageTolerance, deadlineMinutes, setDeadlineMinutes }) {
  const PRESETS = [0.1, 0.5, 1.0];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Sliders size={18} color="#059669" />
            <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-heading)" }}>Swap & Protection Settings</h3>
          </div>
          <button className="icon-btn" onClick={onClose} style={{ width: "30px", height: "30px" }}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          {/* Slippage Tolerance */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
              Slippage Tolerance
            </label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSlippageTolerance(p)}
                  style={{
                    flex: 1,
                    padding: "0.5rem",
                    borderRadius: "8px",
                    border: slippageTolerance === p ? "2px solid var(--primary-brand)" : "1px solid var(--border-color)",
                    background: slippageTolerance === p ? "var(--primary-brand-light)" : "var(--bg-subtle)",
                    color: slippageTolerance === p ? "var(--primary-brand-hover)" : "var(--text-primary)",
                    fontWeight: "700",
                    fontSize: "0.85rem",
                    cursor: "pointer"
                  }}
                >
                  {p}%
                </button>
              ))}
            </div>
          </div>

          {/* Transaction Deadline */}
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
              Transaction Deadline (Minutes)
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="number"
                min="1"
                max="180"
                value={deadlineMinutes}
                onChange={(e) => setDeadlineMinutes(parseInt(e.target.value || "20"))}
                style={{
                  flex: 1,
                  padding: "0.5rem 0.75rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-color)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.9rem"
                }}
              />
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>minutes</span>
            </div>
          </div>

          <div style={{
            marginTop: "1.5rem",
            background: "var(--bg-subtle)",
            padding: "0.75rem",
            borderRadius: "8px",
            fontSize: "0.75rem",
            color: "var(--text-secondary)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <Shield size={16} color="#059669" /> Front-running protection active via deadline expiration check.
          </div>
        </div>
      </div>
    </div>
  );
}

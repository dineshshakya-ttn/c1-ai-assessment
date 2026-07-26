type Props = {
  open: boolean;
  onClose: () => void;
};

export default function StatusFlowModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="status-flow-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 id="status-flow-title">Status flow</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <p className="muted modal-intro">
          Tickets move only through these steps. Closed and Cancelled are final.
        </p>

        <div className="flow-chart" aria-hidden="true">
          <div className="flow-row">
            <span className="flow-node">Open</span>
            <span className="flow-arrow">→</span>
            <span className="flow-node">In Progress</span>
            <span className="flow-arrow">→</span>
            <span className="flow-node">Resolved</span>
            <span className="flow-arrow">→</span>
            <span className="flow-node">Closed</span>
          </div>
          <div className="flow-branch">
            <div className="flow-branch-line">
              <span className="flow-node flow-node-muted">Open</span>
              <span className="flow-arrow">→</span>
              <span className="flow-node flow-node-cancel">Cancelled</span>
            </div>
            <div className="flow-branch-line">
              <span className="flow-node flow-node-muted">In Progress</span>
              <span className="flow-arrow">→</span>
              <span className="flow-node flow-node-cancel">Cancelled</span>
            </div>
          </div>
        </div>

        <button type="button" className="secondary" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}

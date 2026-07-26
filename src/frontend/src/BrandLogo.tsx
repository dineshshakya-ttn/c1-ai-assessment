/** Simple wordmark logo for TTN Support (inline SVG — no image assets). */
export default function BrandLogo() {
  return (
    <div className="brand">
      <svg
        className="brand-mark"
        viewBox="0 0 40 40"
        width="40"
        height="40"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#14b8a6" />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fill="#ecfdf5"
          fontSize="14"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        >
          TTN
        </text>
      </svg>
      <div className="brand-text">
        <span className="brand-name">TTN Support</span>
        <span className="brand-tag">Internal helpdesk</span>
      </div>
    </div>
  );
}

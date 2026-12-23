/** The logo tile and the name. `rising` is the large one that sits behind a bill. */
const Brand = ({ rising = false }) => (
  <span className={rising ? "brand brand-rising" : "brand"}>
    <span className="brand-tile" aria-hidden="true">
      <Receipt />
    </span>
    <span className="brand-name">BillPlease</span>
  </span>
);

/** "receipt-indian-rupee" from Lucide (ISC licence). */
const Receipt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>
    <path d="M8 11h8"/>
    <path d="M8 7h8"/>
    <path d="M9 7a4 4 0 0 1 0 8H8l3 2"/>
  </svg>
);

export default Brand;

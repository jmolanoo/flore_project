export function TableContainer({ children }) {
  return (
    <div className="flex-1 overflow-auto rounded-3xl bg-white ring-1 ring-[#9C7696]/10 shadow-sm">
      <table className="min-w-full text-sm text-slate-700">{children}</table>
    </div>
  );
}

export function Th({ children, className = "" }) {
  return <th className={`px-6 py-4 text-left font-semibold ${className}`}>{children}</th>;
}

export function Td({ children, colSpan, className = "" }) {
  return (
    <td colSpan={colSpan} className={`px-6 py-4 ${className}`}>
      {children}
    </td>
  );
}

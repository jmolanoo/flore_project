export default function PaginationControls({ pagination, onPageChange }) {
  const { page = 1, totalPages = 1, total = 0 } = pagination || {};
  if (totalPages <= 1 && total <= 8) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-slate-600">
      <span>
        Página <strong>{page}</strong> de <strong>{totalPages}</strong> ({total} registros)
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Anterior
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

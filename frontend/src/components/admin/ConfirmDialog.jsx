import { LoaderCircle, TriangleAlert } from 'lucide-react'

// A box in the middle of the screen that asks "Are you sure?" before something that can't be undone.
// Show it with {isOpen && <ConfirmDialog ... />}.
function ConfirmDialog({ title, message, confirmLabel, isBusy, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Dark background. Clicking it is the same as Cancel. */}
      <div onClick={onCancel} className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" />

      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <TriangleAlert size={24} />
        </div>
        <h2 className="mt-4 font-serif text-xl font-bold text-navy-950">{title}</h2>
        <p className="mt-2 text-sm text-slate-500">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={isBusy}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isBusy}
            className="flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {isBusy && <LoaderCircle size={16} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog

"use client";

export default function ConfirmModal({ isOpen, onClose, onConfirm, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-semibold mb-3">Delete Product</h2>
        <p className="text-gray-600 mb-6">
          {message || "this will remove the product."}
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-1 border border-gray-200 rounded-full"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-1 bg-red-400 text-white rounded-full hover:bg-red-400"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

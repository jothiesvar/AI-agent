import React, { useState } from "react";

interface NameModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

export function NameModal({ open, onClose, onSubmit }: NameModalProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a flow name.");
      return;
    }
    setError("");
    onSubmit(name.trim());
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <form className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative" onSubmit={handleSubmit}>
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          onClick={onClose}
          aria-label="Close"
          type="button"
        >
          ×
        </button>
        <h2 className="text-lg font-semibold mb-4">Enter Flow Name</h2>
        <input
          className="border border-gray-300 rounded-md py-2 px-3 w-full mb-2 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="Flow Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
        <button
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 mt-2"
          type="submit"
        >
          Continue
        </button>
      </form>
    </div>
  );
}

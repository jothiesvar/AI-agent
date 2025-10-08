import React, { useState, useEffect } from "react";

interface ExistingModelsModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (agentId: string) => void;
}

export function ExistingModelsModal({ open, onClose, onSelect }: ExistingModelsModalProps) {
  // Example: Replace with real model list as needed
  const models = [
    { id: '1', name: 'Customer Support Agent' },
    { id: '2', name: 'Sales Assistant' },
  ];
  const [search, setSearch] = useState("");
  const filteredModels = models.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <h2 className="text-lg font-semibold mb-4">Select Existing Flow Model</h2>
        <input
          className="mb-3 w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="Search models..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
          {filteredModels.length === 0 ? (
            <div className="text-gray-500 text-center py-4">No models found.</div>
          ) : (
            filteredModels.map(model => (
              <button
                key={model.id}
                className="w-full px-4 py-2 bg-indigo-100 text-indigo-800 rounded hover:bg-indigo-200 text-left"
                onClick={() => onSelect(model.id)}
              >
                {model.name}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

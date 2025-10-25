// SIPRegistration.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export function SIPRegistration() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<"free" | "byo">("free");

  // Free Number form state
  const [freeNumber, setFreeNumber] = useState("");
  const [freeLabel, setFreeLabel] = useState("");
  const [freeSuccess, setFreeSuccess] = useState("");

  // BYO SIP Trunk form state
  const [byoNumber, setByoNumber] = useState("");
  const [byoTrunk, setByoTrunk] = useState("");
  const [byoLabel, setByoLabel] = useState("");
  const [byoSuccess, setByoSuccess] = useState("");

  // Handlers
  const handleFreeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFreeSuccess("Free number registered successfully!");
    setTimeout(() => setFreeSuccess(""), 2500);
    setFreeNumber("");
    setFreeLabel("");
  };

  const handleByoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (byoTrunk === "create") {
      navigate("/integrations");
      return;
    }
    setByoSuccess("SIP Trunk number registered successfully!");
    setTimeout(() => setByoSuccess(""), 2500);
    setByoNumber("");
    setByoTrunk("");
    setByoLabel("");
  };

  return (
    <div className="flex h-[70vh] bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-gray-800 flex flex-col p-6 h-full shadow-lg">
        <h2 className="text-xl font-bold mb-8 border-b border-gray-200 pb-4">
          SIP Registration
        </h2>
        <nav className="flex flex-col space-y-2">
          <button
            className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedTab === "free"
                ? "bg-indigo-100 text-indigo-700"
                : "hover:bg-gray-100 text-gray-700"
            }`}
            onClick={() => setSelectedTab("free")}
          >
            Get Free Number
          </button>
          <button
            className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedTab === "byo"
                ? "bg-indigo-100 text-indigo-700"
                : "hover:bg-gray-100 text-gray-700"
            }`}
            onClick={() => setSelectedTab("byo")}
          >
            SIP Trunk Number
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-auto">
        <div className="max-w-lg mx-auto">
          {selectedTab === "free" ? (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Get a Free Number
              </h3>
              <form className="space-y-4" onSubmit={handleFreeSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    placeholder="e.g. +12065550123"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    required
                    value={freeNumber}
                    onChange={(e) => setFreeNumber(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Label
                  </label>
                  <input
                    type="text"
                    name="label"
                    placeholder="e.g. Main Line"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    required
                    value={freeLabel}
                    onChange={(e) => setFreeLabel(e.target.value)}
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition-colors"
                  >
                    Get Free Number
                  </button>
                  {freeSuccess && (
                    <div className="mt-4 text-green-600 text-sm text-center font-medium">
                      {freeSuccess}
                    </div>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Register BYO SIP Trunk Number
              </h3>
              <form className="space-y-4" onSubmit={handleByoSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    placeholder="e.g. 100200300 or +12065550123"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    required
                    value={byoNumber}
                    onChange={(e) => setByoNumber(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Can be E.164 or non-E.164 (e.g. extension, short code)
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SIP Trunk Credential
                  </label>
                  <select
                    name="sipTrunk"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    required
                    value={byoTrunk}
                    onChange={(e) => {
                      if (e.target.value === "create") {
                        setByoTrunk("create");
                        navigate("/integrations");
                      } else {
                        setByoTrunk(e.target.value);
                      }
                    }}
                  >
                    <option value="">Select SIP Trunk</option>
                    <option value="trunk1">Main Office Trunk</option>
                    <option value="trunk2">Backup Trunk</option>
                    <option value="create">Create SIP Trunk</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Label
                  </label>
                  <input
                    type="text"
                    name="label"
                    placeholder="e.g. Sales Line"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    required
                    value={byoLabel}
                    onChange={(e) => setByoLabel(e.target.value)}
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition-colors"
                  >
                    Register Number
                  </button>
                  {byoSuccess && (
                    <div className="mt-4 text-green-600 text-sm text-center font-medium">
                      {byoSuccess}
                    </div>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

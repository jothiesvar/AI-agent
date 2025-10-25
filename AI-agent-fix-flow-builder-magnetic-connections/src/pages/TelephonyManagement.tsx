import { useState } from "react";
import { SIPRegistration } from "./SIPRegistration";

const TABS = [{ label: "SIP Registration", value: "sip" }];

export function TelephonyManagement() {
  const [tab, setTab] = useState("sip");
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Number Center</h1>
      <div className="mb-6 flex space-x-2 border-b">
        {TABS.map((t) => (
          <button
            key={t.value}
            className={`px-4 py-2 -mb-px border-b-2 font-medium focus:outline-none ${
              tab === t.value
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-gray-500 hover:text-indigo-600"
            }`}
            onClick={() => setTab(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div>{tab === "sip" && <SIPRegistration />}</div>
    </div>
  );
}

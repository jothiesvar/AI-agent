import React, { useState, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  SaveIcon,
  PlayIcon,
  UndoIcon,
  RedoIcon,
  PlusIcon,
  HelpCircleIcon,
} from "lucide-react";
import { FlowCanvas } from "../components/flow/FlowCanvas";
import { FlowSidebar } from "../components/flow/FlowSidebar";
import { ReactFlowProvider } from "@xyflow/react";
import { Modal } from "../components/ui/Modal";
import { NameModal } from "../components/ui/NameModal";
import { ExistingModelsModal } from "../components/ui/ExistingModelsModal";

export function FlowBuilder() {
  const { agentId: urlAgentId } = useParams();
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  // Only show entry modal if there is no agentId in the URL (i.e., not coming from Agents page)
  const [showEntryModal, setShowEntryModal] = useState(!urlAgentId);
  const [showNameModal, setShowNameModal] = useState(false);
  const [showExistingModal, setShowExistingModal] = useState(false);
  const [customFlowName, setCustomFlowName] = useState("");
  const [newFlowMode, setNewFlowMode] = useState(false);
  const [agentId, setAgentId] = useState<string | undefined>(urlAgentId);
  const flowCanvasRef = useRef<{ runFlow: () => void }>(null);

  // Example: Load flow data based on agentId (for demo, just show agent name)
  let agentName =
    agentId === "1"
      ? "Customer Support Agent"
      : agentId === "2"
      ? "Sales Assistant"
      : "Untitled Flow";
  if (newFlowMode && customFlowName) agentName = customFlowName;

  const handleTestFlow = () => {
    if (
      flowCanvasRef.current &&
      typeof flowCanvasRef.current.runFlow === "function"
    ) {
      flowCanvasRef.current.runFlow();
    }
  };

  const handleNewFlow = () => {
    setShowEntryModal(false);
    setShowNameModal(true);
    setNewFlowMode(true);
    setAgentId(undefined);
  };
  const handleViewExisting = () => {
    setShowEntryModal(false);
    setShowExistingModal(true);
    setNewFlowMode(false);
    setCustomFlowName("");
  };
  const handleNameSubmit = (name: string) => {
    setCustomFlowName(name);
    setShowNameModal(false);
    setNewFlowMode(true);
    setAgentId(undefined);
  };
  const handleSelectExisting = (id: string) => {
    setAgentId(id);
    setShowExistingModal(false);
    setNewFlowMode(false);
    setCustomFlowName("");
  };

  return (
    <div className="h-full flex flex-col">
      <Modal
        open={showEntryModal}
        onClose={() => setShowEntryModal(false)}
        title="Welcome to Flow Builder"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Would you like to create a new flow or view existing flow models?
          </p>
          <div className="flex gap-3">
            <button
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              onClick={handleNewFlow}
            >
              Create New Flow
            </button>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              onClick={handleViewExisting}
            >
              View Existing Models
            </button>
          </div>
        </div>
      </Modal>
      <NameModal
        open={showNameModal}
        onClose={() => setShowNameModal(false)}
        onSubmit={handleNameSubmit}
      />
      <ExistingModelsModal
        open={showExistingModal}
        onClose={() => setShowExistingModal(false)}
        onSelect={handleSelectExisting}
      />
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-xl font-semibold text-gray-900 mr-4">
            Flow Builder
          </h1>
          <div className="relative">
            <input
              type="text"
              className="border border-gray-300 rounded-md py-1 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 w-48"
              value={agentName}
              readOnly
            />
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
            <UndoIcon size={18} />
          </button>
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
            <RedoIcon size={18} />
          </button>
          <div className="h-6 w-px bg-gray-300 mx-1"></div>
          <button
            className={`px-3 py-1 text-sm rounded-md ${
              isPreviewMode
                ? "bg-indigo-50 text-indigo-700"
                : "hover:bg-gray-100"
            }`}
            onClick={() => setIsPreviewMode(!isPreviewMode)}
          >
            {isPreviewMode ? "Exit Preview" : "Preview"}
          </button>
          <button
            className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center"
            onClick={handleTestFlow}
          >
            <PlayIcon size={16} className="mr-1" />
            Test Flow
          </button>
          <button className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center">
            <SaveIcon size={16} className="mr-1" />
            Save
          </button>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <ReactFlowProvider>
          <FlowSidebar />
          <FlowCanvas
            isPreviewMode={isPreviewMode}
            ref={flowCanvasRef}
            agentId={newFlowMode ? undefined : agentId}
          />
        </ReactFlowProvider>
      </div>
    </div>
  );
}

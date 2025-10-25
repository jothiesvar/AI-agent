import React, { useState } from "react";

// Define types for the node data structure
interface NodeData {
  label?: string;
  firstMessage?: string;
  prompt?: string;
  globalNode?: boolean;
  tools?: string[];
  modelProvider?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  voiceProvider?: string;
  voice?: string;
  transcriberProvider?: string;
  transcriberModel?: string;
  extractVariables?: string;
  message?: string;
  headers?: Array<{ key: string; value: string }>;
  conditions?: string[];
  destinations?: Array<{
    type: "phone" | "sip";
    phoneNumber?: string;
    enforceE164?: boolean;
    extension?: string;
    callerId?: string;
    sipAddress?: string;
    message?: string;
    description?: string;
    transferMode?: string;
  }>;
  messages?: Array<{
    type: string;
    content?: string;
    endCall?: boolean;
    conditions?: Array<{ param: string; operator: string; value: string }>;
    waitForMessage?: boolean;
  }>;
  operation?: string;
  key?: string;
  value?: string;
  defaultValue?: string;
  scope?: string;
  outputMapping?: string;
  modelVersion?: string;
  customVersion?: string;
  errorHandling?: string;
  requestUrl?: string;
  httpMethod?: string;
  authCredential?: string;
  requestBodyName?: string;
  requestBodyType?: string;
  requestBodyDefaultValue?: string;
  requestBodyDescription?: string;
  requestBodyRequired?: boolean;
  requestStart?: string;
  waitForMessage?: boolean;
  properties?: Array<{ name: string; type: string; required: boolean }>;
  aliases?: string[];
}

interface Node {
  type: string;
  data: NodeData;
}

interface NodePropertiesPanelProps {
  node: Node | null;
  onChange: (data: NodeData) => void;
  onClose?: () => void;
}

// EnumValueInput component for local UI state
function EnumValueInput() {
  const [input, setInput] = useState<string>("");
  const [values, setValues] = useState<string[]>([]);

  return (
    <>
      <div className="flex gap-2 mb-2 ">
        <input
          className="flex-1 border rounded px-3 py-2 text-sm"
          placeholder="Value"
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
        />
        <button
          className="border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
          type="button"
          onClick={() => {
            if (input.trim() && !values.includes(input.trim())) {
              setValues([...values, input.trim()]);
              setInput("");
            }
          }}
        >
          + Add Value
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {values.map((val, idx) => (
          <span
            key={idx}
            className="inline-flex items-center px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs font-medium"
          >
            {val}
            <button
              className="ml-1 text-blue-500 hover:text-red-500 text-xs"
              type="button"
              onClick={() => setValues(values.filter((_, i) => i !== idx))}
              aria-label="Remove value"
            >
              &times;
            </button>
          </span>
        ))}
      </div>
    </>
  );
}

const modelOptions = [
  { value: "gpt", label: "GPT" },
  { value: "llama", label: "Llama" },
  { value: "mistral", label: "Mistral" },
  { value: "custom", label: "Custom..." },
] as const;

const versionOptions: Record<string, { value: string; label: string }[]> = {
  gpt: [
    { value: "3.5", label: "3.5" },
    { value: "4", label: "4" },
    { value: "4o", label: "4o" },
  ],
  llama: [
    { value: "2", label: "2" },
    { value: "3", label: "3" },
  ],
  mistral: [
    { value: "7B", label: "7B" },
    { value: "8x7B", label: "8x7B" },
    { value: "Mixtral", label: "Mixtral" },
  ],
};

export function NodePropertiesPanel({
  node,
  onChange,
  onClose,
}: NodePropertiesPanelProps) {
  // Message configuration state
  const MESSAGE_TYPES = [
    { key: "requestSent", label: "Request Sent" },
    { key: "requestComplete", label: "Request Complete" },
    { key: "requestFailed", label: "Request Failed" },
    { key: "requestResponseDelayed", label: "Request Response Delayed" },
  ] as const;

  const [showMessageMenu, setShowMessageMenu] = useState<boolean>(false);
  const messages = node?.data.messages ?? [];
  const availableMessageTypes = MESSAGE_TYPES.filter(
    (mt) => !messages.some((m) => m.type === mt.key)
  );

  const handleAddMessage = (type: string) => {
    setShowMessageMenu(false);
    const newMsg: { type: string; conditions?: any[] } = { type };
    if (type === "requestFailed" || type === "requestComplete") {
      newMsg.conditions = [];
    }
    onChange({
      ...node!.data,
      messages: [...messages, newMsg],
    });
  };

  const handleDeleteMessage = (type: string) => {
    onChange({
      ...node!.data,
      messages: messages.filter((m) => m.type !== type),
    });
  };

  type ResponseVar = { name: string; type: string; required: boolean };
  const [responseVars, setResponseVars] = useState<ResponseVar[]>([]);

  // Transfer node dynamic state
  const isTransfer = node?.type === "transfer";
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const destinations = isTransfer ? node.data.destinations ?? [] : [];

  const handleAddDestination = (type: "phone" | "sip") => {
    setShowMenu(false);
    const newDest =
      type === "phone"
        ? {
            type: "phone" as const,
            phoneNumber: "",
            enforceE164: true,
            extension: "",
            callerId: "",
            message: "",
            description: "",
            transferMode: "Blind Transfer",
          }
        : {
            type: "sip" as const,
            sipAddress: "",
            message: "",
            description: "",
            transferMode: "Blind Transfer",
          };
    onChange({ ...node!.data, destinations: [...destinations, newDest] });
  };

  const handleDeleteDestination = (idx: number) => {
    onChange({
      ...node!.data,
      destinations: destinations.filter((_, i: number) => i !== idx),
    });
  };

  // Condition node state
  const [newCondition, setNewCondition] = useState<string>("");
  const isConditionNode = Array.isArray(node?.data.conditions);

  const handleAddCondition = () => {
    if (newCondition.trim() && node) {
      onChange({
        ...node.data,
        conditions: [...(node.data.conditions ?? []), newCondition.trim()],
      });
      setNewCondition("");
    }
  };

  const handleEditCondition = (idx: number, value: string) => {
    if (node) {
      const updated = [...(node.data.conditions ?? [])];
      updated[idx] = value;
      onChange({ ...node.data, conditions: updated });
    }
  };

  const handleDeleteCondition = (idx: number) => {
    if (node) {
      const updated = (node.data.conditions ?? []).filter(
        (_, i: number) => i !== idx
      );
      onChange({ ...node.data, conditions: updated });
    }
  };

  if (!node) return null;

  return (
    <div className="h-full flex flex-col">
      {node.type === "conversation" && (
        <>
          <div
            className="sticky top-0 z-10 bg-white flex items-center justify-between mb-4 border-b border-gray-200"
            style={{ paddingTop: 0, paddingBottom: "1rem" }}
          >
            <h2 className="text-xl font-semibold">Edit Conversation Node</h2>
            {onClose && (
              <button
                className="text-gray-400 hover:text-gray-600 text-lg px-2 focus:outline-none"
                aria-label="Close"
                onClick={onClose}
                type="button"
              >
                &times;
              </button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Node Type
              </label>
              <input
                className="w-full border rounded px-3 py-2 bg-gray-100"
                value="Conversation"
                readOnly
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Label</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={node.data.label ?? ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onChange({ ...node.data, label: e.target.value })
                }
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                First Message
              </label>
              <textarea
                className="w-full border rounded px-3 py-2"
                value={node.data.firstMessage ?? ""}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  onChange({ ...node.data, firstMessage: e.target.value })
                }
                placeholder="Hey there!"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Prompt</label>
              <textarea
                className="w-full border rounded px-3 py-2"
                value={node.data.prompt ?? ""}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  onChange({ ...node.data, prompt: e.target.value })
                }
                placeholder="You are a helpful assistant"
              />
              <div className="text-xs text-gray-500 mt-1">
                Enter the prompt for this conversation node
              </div>
            </div>
            <div className="mt-6 mb-2">
              <div className="px-4 py-2 font-medium text-sm">
                Advanced Settings
              </div>
              <div className="space-y-4">
                <details className="rounded border border-gray-100 bg-white">
                  <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
                    Global Node{" "}
                    <span className="text-xs text-gray-400 ml-2">
                      Make this node available from any point in the
                      conversation
                    </span>
                  </summary>
                  <div className="p-3">
                    <label className="flex items-center gap-2">
                      <span>Enable Global Node</span>
                      <span className="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={node.data.globalNode ?? false}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            onChange({
                              ...node.data,
                              globalNode: e.target.checked,
                            })
                          }
                        />
                        <span className="block w-10 h-6 bg-gray-200 rounded-full shadow-inner peer-checked:bg-green-500 transition" />
                        <span className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-4" />
                      </span>
                    </label>
                  </div>
                </details>
                <details className="rounded border border-gray-100 bg-white">
                  <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
                    Tools{" "}
                    <span className="text-xs text-gray-400 ml-2">
                      Attach tools that can be used during the conversation
                    </span>
                  </summary>
                  <div className="p-3">
                    <label className="block text-xs text-gray-500 mb-1">
                      Select Tools
                    </label>
                    <div className="flex flex-col gap-2">
                      {[
                        "google_calendar_tool",
                        "google_calendar_check_availability_tool",
                        "transfer_call_tool",
                        "query_tool",
                      ].map((tool) => (
                        <label
                          key={tool}
                          className="inline-flex items-center gap-2 text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={
                              Array.isArray(node.data.tools)
                                ? node.data.tools.includes(tool)
                                : false
                            }
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              const prev = Array.isArray(node.data.tools)
                                ? node.data.tools
                                : [];
                              const next = e.target.checked
                                ? [...prev, tool]
                                : prev.filter((t: string) => t !== tool);
                              onChange({ ...node.data, tools: next });
                            }}
                          />
                          <span>{tool}</span>
                        </label>
                      ))}
                    </div>
                    {Array.isArray(node.data.tools) &&
                      node.data.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {node.data.tools.map((tool: string) => (
                            <span
                              key={tool}
                              className="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 text-xs font-medium"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                </details>
                <details className="rounded border border-gray-100 bg-white">
                  <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
                    Model Settings{" "}
                    <span className="text-xs text-gray-400 ml-2">
                      Configure the LLM model
                    </span>
                  </summary>
                  <div className="p-3">
                    <label className="block text-xs text-gray-500 mb-1">
                      Model Provider
                    </label>
                    <select
                      className="w-full rounded border border-gray-200 px-2 py-1 text-sm"
                      value={node.data.modelProvider ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        onChange({
                          ...node.data,
                          modelProvider: e.target.value,
                        })
                      }
                    >
                      <option value="">Select provider...</option>
                      <option>OpenAI</option>
                      <option>Anthropic</option>
                      <option>Google</option>
                      <option>Custom...</option>
                    </select>
                    <label className="block text-xs text-gray-500 mb-1 mt-2">
                      Model
                    </label>
                    <select
                      className="w-full rounded border border-gray-200 px-2 py-1 text-sm"
                      value={node.data.model ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        onChange({ ...node.data, model: e.target.value })
                      }
                    >
                      <option value="">Select model...</option>
                      <option>GPT 4.1</option>
                      <option>GPT 3.5</option>
                      <option>Claude 3</option>
                      <option>Gemini 1.5</option>
                    </select>
                    <label className="block text-xs text-gray-500 mb-1 mt-2">
                      Temperature
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.1"
                      className="w-full"
                      value={node.data.temperature ?? 0.7}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          temperature: Number(e.target.value),
                        })
                      }
                    />
                    <label className="block text-xs text-gray-500 mb-1 mt-2">
                      Max Tokens
                    </label>
                    <input
                      type="number"
                      className="w-full border border-gray-200 px-2 py-1 text-sm"
                      min="1"
                      max="4096"
                      value={node.data.maxTokens ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          maxTokens: Number(e.target.value) || undefined,
                        })
                      }
                    />
                  </div>
                </details>
                <details className="rounded border border-gray-100 bg-white">
                  <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
                    Voice Settings{" "}
                    <span className="text-xs text-gray-400 ml-2">
                      Configure the text-to-speech engine
                    </span>
                  </summary>
                  <div className="p-3">
                    <label className="block text-xs text-gray-500 mb-1">
                      Voice Provider
                    </label>
                    <select
                      className="w-full rounded border border-gray-200 px-2 py-1 text-sm"
                      value={node.data.voiceProvider ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        onChange({
                          ...node.data,
                          voiceProvider: e.target.value,
                        })
                      }
                    >
                      <option value="">Select provider...</option>
                      <option>Vapi</option>
                      <option>ElevenLabs</option>
                      <option>Google</option>
                      <option>Custom...</option>
                    </select>
                    <label className="block text-xs text-gray-500 mb-1 mt-2">
                      Voice
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-200 px-2 py-1 text-sm"
                      placeholder="Voice name"
                      value={node.data.voice ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({ ...node.data, voice: e.target.value })
                      }
                    />
                  </div>
                </details>
                <details className="rounded border border-gray-100 bg-white">
                  <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
                    Transcriber Settings{" "}
                    <span className="text-xs text-gray-400 ml-2">
                      Configure the speech-to-text engine
                    </span>
                  </summary>
                  <div className="p-3">
                    <label className="block text-xs text-gray-500 mb-1">
                      Transcriber Provider
                    </label>
                    <select
                      className="w-full rounded border border-gray-200 px-2 py-1 text-sm"
                      value={node.data.transcriberProvider ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        onChange({
                          ...node.data,
                          transcriberProvider: e.target.value,
                        })
                      }
                    >
                      <option value="">Select provider...</option>
                      <option>Deepgram</option>
                      <option>OpenAI Whisper</option>
                      <option>Google</option>
                      <option>Custom...</option>
                    </select>
                    <label className="block text-xs text-gray-500 mb-1 mt-2">
                      Model
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-200 px-2 py-1 text-sm"
                      placeholder="Model name"
                      value={node.data.transcriberModel ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          transcriberModel: e.target.value,
                        })
                      }
                    />
                  </div>
                </details>
                <details className="rounded border border-gray-100 bg-white">
                  <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
                    Extract Variables{" "}
                    <span className="text-xs text-gray-400 ml-2">
                      Extract data from the conversation. Extracted data will be
                      available to use as dynamic variables for the rest of the
                      workflow.
                    </span>
                  </summary>
                  <div className="p-3">
                    <label className="block text-xs text-gray-500 mb-1">
                      Variables to Extract
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-200 px-2 py-1 text-sm"
                      placeholder="e.g. user_name, phone_number"
                      value={node.data.extractVariables ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          extractVariables: e.target.value,
                        })
                      }
                    />
                  </div>
                </details>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Action Node */}
      {node.type === "action" && (
        <>
          <h2 className="text-lg font-semibold mb-4">Edit Action Node</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Node Type</label>
            <input
              className="w-full border rounded px-3 py-2 bg-gray-100"
              value="API Request"
              readOnly
            />
          </div>
          <details
            open
            className="rounded border border-gray-200 bg-white mb-4"
          >
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Base Configuration
            </summary>
            <div className="p-3 space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Tool Name
                </label>
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="e.g., getUserData, sendNotification"
                  value={node.data.label ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    onChange({ ...node.data, label: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Request URL <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="https://api.example.com/endpoint"
                  value={node.data.requestUrl ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    onChange({ ...node.data, requestUrl: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Request HTTP Method <span className="text-red-500">*</span>
                </label>
                <select
                  className="w-full border rounded px-3 py-2"
                  value={node.data.httpMethod ?? "GET"}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    onChange({ ...node.data, httpMethod: e.target.value })
                  }
                >
                  <option>GET</option>
                  <option>POST</option>
                  <option>PUT</option>
                  <option>PATCH</option>
                  <option>DELETE</option>
                </select>
              </div>
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Authorization
            </summary>
            <div className="p-3 space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Authentication Credential
                </label>
                <div className="flex gap-2 items-center">
                  <select
                    className="border rounded px-2 py-1 text-sm"
                    value={node.data.authCredential ?? ""}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      onChange({ ...node.data, authCredential: e.target.value })
                    }
                  >
                    <option>No authentication</option>
                  </select>
                  <button className="text-xs text-blue-600 hover:underline">
                    + Add New Credential
                  </button>
                </div>
                <button
                  className="mt-2 w-full border rounded px-3 py-2 text-xs text-gray-600 bg-gray-50"
                  type="button"
                >
                  + Create Custom Credential
                </button>
              </div>
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Request Headers
            </summary>
            <div className="p-3">
              <button
                className="mb-2 border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
                type="button"
                onClick={() => {
                  const headers = Array.isArray(node.data.headers)
                    ? node.data.headers
                    : [];
                  onChange({
                    ...node.data,
                    headers: [...headers, { key: "", value: "" }],
                  });
                }}
              >
                + Add Header
              </button>
              {Array.isArray(node.data.headers) &&
              node.data.headers.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {node.data.headers.map((header, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        className="border rounded px-2 py-1 text-xs w-1/3"
                        placeholder="Authorization"
                        value={header.key}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const headers = [...node.data.headers!];
                          headers[idx] = {
                            ...headers[idx],
                            key: e.target.value,
                          };
                          onChange({ ...node.data, headers });
                        }}
                      />
                      <input
                        className="border rounded px-2 py-1 text-xs w-1/2"
                        placeholder="Bearer 123"
                        value={header.value}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const headers = [...node.data.headers!];
                          headers[idx] = {
                            ...headers[idx],
                            value: e.target.value,
                          };
                          onChange({ ...node.data, headers });
                        }}
                      />
                      <button
                        className="text-gray-400 hover:text-red-500 text-lg px-1"
                        type="button"
                        aria-label="Delete header"
                        onClick={() => {
                          const headers = node.data.headers!.filter(
                            (_, i: number) => i !== idx
                          );
                          onChange({ ...node.data, headers });
                        }}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-gray-400">
                  No headers configured. Click "Add Header" to add one.
                </div>
              )}
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Request Body
            </summary>
            <div className="p-3">
              <div className="text-xs text-gray-400 mb-4">
                Define the structure of your request body using the schema
                builder.
              </div>
              <div className="mb-4">
                <div className="font-medium mb-2">Properties</div>
                <div className="flex flex-col gap-3 bg-gray-50 p-4 rounded">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">
                      Name
                    </label>
                    <input
                      className="w-full border rounded px-3 py-2 text-sm"
                      placeholder="Property key"
                      value={node.data.requestBodyName ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          requestBodyName: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">
                      Type
                    </label>
                    <select
                      className="w-full border rounded px-3 py-2 text-sm"
                      value={node.data.requestBodyType ?? "string"}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        onChange({
                          ...node.data,
                          requestBodyType: e.target.value,
                        })
                      }
                    >
                      <option>string</option>
                      <option>number</option>
                      <option>boolean</option>
                      <option>object</option>
                      <option>array</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">
                      Default Value
                    </label>
                    <input
                      className="w-full border rounded px-3 py-2 text-sm"
                      placeholder="Property default value"
                      value={node.data.requestBodyDefaultValue ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          requestBodyDefaultValue: e.target.value,
                        })
                      }
                    />
                    <div className="text-xs text-gray-400 mt-1">
                      Default or fixed value for this property
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">
                      Description
                    </label>
                    <textarea
                      className="w-full border rounded px-3 py-2 text-sm"
                      placeholder="Property description (optional)"
                      value={node.data.requestBodyDescription ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        onChange({
                          ...node.data,
                          requestBodyDescription: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">
                      Enum Values
                    </label>
                    <EnumValueInput />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      className="accent-green-600"
                      id="request-body-required"
                      checked={node.data.requestBodyRequired ?? false}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onChange({
                          ...node.data,
                          requestBodyRequired: e.target.checked,
                        })
                      }
                    />
                    <label
                      htmlFor="request-body-required"
                      className="text-xs text-gray-700"
                    >
                      Required
                    </label>
                  </div>
                  <div className="flex gap-2 mt-4 justify-end">
                    <button
                      className="px-4 py-1 rounded border text-sm text-gray-600 bg-gray-100"
                      type="button"
                    >
                      Cancel
                    </button>
                    <button
                      className="px-4 py-1 rounded bg-blue-600 text-white text-sm font-semibold"
                      type="button"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Properties
            </summary>
            <div className="p-3">
              <button
                className="mb-2 border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
                type="button"
                onClick={() => {
                  const properties = Array.isArray(node.data.properties)
                    ? node.data.properties
                    : [];
                  onChange({
                    ...node.data,
                    properties: [
                      ...properties,
                      { name: "", type: "string", required: false },
                    ],
                  });
                }}
              >
                + Add Property
              </button>
              <div className="text-xs text-gray-400">
                No properties configured. Click "Add Property" to add your first
                property.
              </div>
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Response Body
            </summary>
            <div className="p-3">
              <div className="text-xs text-gray-400 mb-2">
                Assign dynamic variables extracted from the API response data.
              </div>
              <div className="overflow-x-auto rounded border border-gray-100 bg-gray-50">
                <table className="min-w-full text-xs">
                  <thead>
                    <tr className="bg-gray-100 text-gray-500">
                      <th className="px-3 py-2 text-left font-medium">Var</th>
                      <th className="px-3 py-2 text-left font-medium">Type</th>
                      <th className="px-3 py-2 text-center font-medium">
                        Required
                      </th>
                      <th className="px-3 py-2 text-center font-medium">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {responseVars.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-3 py-2 text-gray-400 text-center"
                        >
                          No properties configured.
                        </td>
                      </tr>
                    ) : (
                      responseVars.map((prop, idx) => (
                        <tr key={idx} className="border-t border-gray-200">
                          <td className="px-3 py-2">{prop.name}</td>
                          <td className="px-3 py-2">
                            <span className="inline-flex items-center gap-1">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  prop.type === "string"
                                    ? "bg-blue-500"
                                    : prop.type === "number"
                                    ? "bg-green-500"
                                    : prop.type === "boolean"
                                    ? "bg-yellow-500"
                                    : "bg-gray-400"
                                }`}
                              ></span>
                              <span className="capitalize">{prop.type}</span>
                            </span>
                          </td>
                          <td className="px-3 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={prop.required}
                              readOnly
                              className="accent-green-600"
                            />
                          </td>
                          <td className="px-3 py-2 text-center">
                            <button
                              className="text-gray-400 hover:text-red-500 text-lg px-1"
                              type="button"
                              aria-label="Delete property"
                              onClick={() =>
                                setResponseVars(
                                  responseVars.filter((_, i) => i !== idx)
                                )
                              }
                            >
                              &times;
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <button
                className="mt-3 border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
                type="button"
                onClick={() =>
                  setResponseVars([
                    ...responseVars,
                    { name: "Var", type: "string", required: false },
                  ])
                }
              >
                + Add Property
              </button>
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Aliases
            </summary>
            <div className="p-3">
              <button
                className="mb-2 border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
                type="button"
                onClick={() => {
                  const aliases = Array.isArray(node.data.aliases)
                    ? node.data.aliases
                    : [];
                  onChange({ ...node.data, aliases: [...aliases, ""] });
                }}
              >
                + Add Alias
              </button>
              <div className="text-xs text-gray-400">
                No aliases configured. Click "Add Alias" to add one.
              </div>
            </div>
          </details>
          <details className="rounded border border-gray-200 bg-white mb-4">
            <summary className="px-3 py-2 cursor-pointer font-medium text-sm">
              Messages Configuration
            </summary>
            <div className="p-3">
              <button
                className="mb-2 border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
                type="button"
                onClick={() => setShowMessageMenu(true)}
              >
                + Add Message
              </button>
              <div className="text-xs text-gray-400">
                Configure system and user messages for the tool.
              </div>
            </div>
          </details>
          <div className="mb-4 border border-gray-200 rounded bg-white p-3">
            <label className="block text-xs text-gray-500 mb-2">
              Request Start
            </label>
            <div className="flex flex-col gap-1 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="requestStart"
                  defaultChecked
                  onChange={() =>
                    onChange({ ...node.data, requestStart: "default" })
                  }
                />
                Default (server will use default message)
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="requestStart"
                  onChange={() =>
                    onChange({ ...node.data, requestStart: "none" })
                  }
                />
                None (no message will be spoken)
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="requestStart"
                  onChange={() =>
                    onChange({ ...node.data, requestStart: "custom" })
                  }
                />
                Custom
              </label>
              <label className="inline-flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  checked={node.data.waitForMessage ?? false}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    onChange({ ...node.data, waitForMessage: e.target.checked })
                  }
                />
                Wait for message to be spoken before triggering tool call
              </label>
            </div>
          </div>
          <div className="mb-4 border border-gray-200 rounded bg-white p-3">
            <label className="block text-xs text-gray-500 mb-2">
              Conditions
            </label>
            <button
              className="mb-2 border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
              type="button"
              onClick={handleAddCondition}
            >
              + Add Condition
            </button>
            <div className="text-xs text-gray-400">No conditions defined</div>
          </div>
        </>
      )}

      {/* Data Node */}
      {node.type === "data" && (
        <>
          <h2 className="text-lg font-semibold mb-4">Edit Data Node</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Operation</label>
            <select
              className="w-full border rounded px-3 py-2"
              value={node.data.operation ?? "get"}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                onChange({ ...node.data, operation: e.target.value })
              }
            >
              <option value="get">Get</option>
              <option value="set">Set</option>
              <option value="delete">Delete</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Key / Variable Name
            </label>
            <input
              className="w-full border rounded px-3 py-2"
              value={node.data.key ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange({ ...node.data, key: e.target.value })
              }
              placeholder="e.g. user_email"
            />
          </div>
          {node.data.operation === "set" && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Value</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={node.data.value ?? ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onChange({ ...node.data, value: e.target.value })
                }
                placeholder="Value to store"
              />
            </div>
          )}
          {node.data.operation === "get" && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Default Value (optional)
              </label>
              <input
                className="w-full border rounded px-3 py-2"
                value={node.data.defaultValue ?? ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onChange({ ...node.data, defaultValue: e.target.value })
                }
                placeholder="Default if not found"
              />
            </div>
          )}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Scope</label>
            <select
              className="w-full border rounded px-3 py-2"
              value={node.data.scope ?? "session"}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                onChange({ ...node.data, scope: e.target.value })
              }
            >
              <option value="session">Session</option>
              <option value="user">User</option>
              <option value="global">Global</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Output Mapping (optional)
            </label>
            <input
              className="w-full border rounded px-3 py-2"
              value={node.data.outputMapping ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange({ ...node.data, outputMapping: e.target.value })
              }
              placeholder="e.g. result -> next step"
            />
          </div>
        </>
      )}

      {/* AI Node */}
      {node.type === "ai" && (
        <>
          <h2 className="text-lg font-semibold mb-4">Edit AI Node</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Label</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={node.data.label ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange({ ...node.data, label: e.target.value })
              }
              placeholder="AI Node Label"
            />
          </div>
          <div className="mb-4 flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Model</label>
              <select
                className="w-full border rounded px-3 py-2 appearance-none pr-8"
                value={node.data.model ?? ""}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  onChange({
                    ...node.data,
                    model: e.target.value,
                    modelVersion: "",
                    customVersion: "",
                  })
                }
              >
                <option value="">Select model...</option>
                {modelOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {node.data.model === "custom" && (
                <input
                  className="w-full border rounded px-3 py-2 mt-2"
                  value={node.data.modelVersion ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    onChange({ ...node.data, modelVersion: e.target.value })
                  }
                  placeholder="Enter custom model name/version"
                />
              )}
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Version</label>
              <select
                className="w-full border rounded px-3 py-2 appearance-none pr-8"
                value={node.data.modelVersion ?? ""}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  onChange({
                    ...node.data,
                    modelVersion: e.target.value,
                    customVersion: "",
                  })
                }
                disabled={node.data.model === "custom"}
              >
                <option value="">Select version...</option>
                {(versionOptions[node.data.model ?? ""] ?? []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
                <option value="custom">Custom...</option>
              </select>
              {node.data.modelVersion === "custom" && (
                <input
                  className="w-full border rounded px-3 py-2 mt-2"
                  value={node.data.customVersion ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    onChange({ ...node.data, customVersion: e.target.value })
                  }
                  placeholder="Enter custom version"
                />
              )}
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Prompt</label>
            <textarea
              className="w-full border rounded px-3 py-2"
              value={node.data.prompt ?? ""}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                onChange({ ...node.data, prompt: e.target.value })
              }
              placeholder="Enter prompt for the AI model"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Output Mapping
            </label>
            <input
              className="w-full border rounded px-3 py-2"
              value={node.data.outputMapping ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange({ ...node.data, outputMapping: e.target.value })
              }
              placeholder="e.g. ai_result"
            />
          </div>
          <div className="mb-4 flex space-x-2">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Temperature (optional)
              </label>
              <input
                type="number"
                className="w-full border rounded px-3 py-2"
                value={node.data.temperature ?? ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onChange({
                    ...node.data,
                    temperature:
                      e.target.value === ""
                        ? undefined
                        : Number(e.target.value),
                  })
                }
                placeholder="0.7"
                min="0"
                max="2"
                step="0.01"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Max Tokens (optional)
              </label>
              <input
                type="number"
                className="w-full border rounded px-3 py-2"
                value={node.data.maxTokens ?? ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onChange({
                    ...node.data,
                    maxTokens:
                      e.target.value === ""
                        ? undefined
                        : Number(e.target.value),
                  })
                }
                placeholder="256"
                min="1"
                step="1"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Error Handling (optional)
            </label>
            <input
              className="w-full border rounded px-3 py-2"
              value={node.data.errorHandling ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange({ ...node.data, errorHandling: e.target.value })
              }
              placeholder="e.g. fallback message or variable"
            />
          </div>
        </>
      )}

      {/* Transfer Node */}
      {node.type === "transfer" && (
        <>
          <h2 className="text-lg font-semibold mb-4">Edit Transfer Node</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Node Type</label>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-1 rounded bg-green-500/20 text-green-600 text-sm font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 256 256"
                >
                  <path d="M136,72a8,8,0,0,1,8-8h52.69L178.34,45.66a8,8,0,0,1,11.32-11.32l32,32a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32-11.32L196.69,80H144A8,8,0,0,1,136,72Zm78.36,94.46-47.11-21.11-.11-.06a16,16,0,0,0-15.18,1.4,8.12,8.12,0,0,0-.75.56L126.87,168c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.50.57-.77a16,16,0,0,0,1.32-15.06l0-.12L89.54,41.64a16,16,0,0,0-16.62-9.51A56.24,56.24,0,0,0,24,88c0,79.4,64.6,144,144,144a56.24,56.24,0,0,0,55.87-48.92A16,16,0,0,0,214.36,166.46Z"></path>
                </svg>
                Transfer Call
              </span>
            </div>
          </div>
          <div className="mb-4">
            <div className="relative">
              <button
                type="button"
                className="border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50 mb-2"
                onClick={() => setShowMenu((v) => !v)}
              >
                + Add Destination
              </button>
              {showMenu && (
                <div className="absolute left-0 mt-2 w-40 bg-white border rounded shadow z-10">
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => {
                      e.preventDefault();
                      handleAddDestination("phone");
                    }}
                  >
                    Phone Number
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => {
                      e.preventDefault();
                      handleAddDestination("sip");
                    }}
                  >
                    SIP
                  </button>
                </div>
              )}
            </div>
            <div className="text-xs text-gray-500 mb-2">
              Configure destinations for call transfers
            </div>
            {destinations.length === 0 && (
              <div className="rounded-md border border-dashed border-gray-300 bg-gray-50 p-4 text-center text-sm text-gray-500">
                No destinations configured. Click "Add Destination" to add your
                first destination.
              </div>
            )}
            {destinations.map((dest, idx) => (
              <div
                key={idx}
                className="border rounded bg-gray-50 p-4 mb-2 relative"
              >
                <div className="font-medium mb-2 flex items-center justify-between">
                  {dest.type === "phone" ? "Phone Number" : "SIP"}
                  <button
                    className="text-gray-400 hover:text-red-500 ml-2"
                    type="button"
                    aria-label="Delete destination"
                    onClick={() => handleDeleteDestination(idx)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                {dest.type === "phone" ? (
                  <>
                    <div className="mb-2 flex items-center gap-2">
                      <label className="text-xs font-medium">
                        Phone Number
                      </label>
                      <input
                        type="checkbox"
                        className="accent-green-600 ml-2"
                        checked={dest.enforceE164 ?? true}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const updated = [...destinations];
                          updated[idx] = {
                            ...updated[idx],
                            enforceE164: e.target.checked,
                          };
                          onChange({ ...node.data, destinations: updated });
                        }}
                      />
                      <span className="text-xs text-gray-500">
                        Enforce E164 format
                      </span>
                    </div>
                    <input
                      className="w-full border rounded px-3 py-2 mb-2"
                      placeholder="Enter phone number (e.g. +14155551234)"
                      value={dest.phoneNumber ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const updated = [...destinations];
                        updated[idx] = {
                          ...updated[idx],
                          phoneNumber: e.target.value,
                        };
                        onChange({ ...node.data, destinations: updated });
                      }}
                    />
                    <input
                      className="w-full border rounded px-3 py-2 mb-2"
                      placeholder="Enter extension (e.g. 1234)"
                      value={dest.extension ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const updated = [...destinations];
                        updated[idx] = {
                          ...updated[idx],
                          extension: e.target.value,
                        };
                        onChange({ ...node.data, destinations: updated });
                      }}
                    />
                    <input
                      className="w-full border rounded px-3 py-2 mb-2"
                      placeholder="Enter caller ID (e.g. +14155551234)"
                      value={dest.callerId ?? ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const updated = [...destinations];
                        updated[idx] = {
                          ...updated[idx],
                          callerId: e.target.value,
                        };
                        onChange({ ...node.data, destinations: updated });
                      }}
                    />
                  </>
                ) : (
                  <>
                    <div className="mb-2">
                      <label className="text-xs font-medium">SIP URI</label>
                      <input
                        className="w-full border rounded px-3 py-2 mb-2"
                        placeholder="Enter SIP URI (e.g. sip:user@example.com)"
                        value={dest.sipAddress ?? ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const updated = [...destinations];
                          updated[idx] = {
                            ...updated[idx],
                            sipAddress: e.target.value,
                          };
                          onChange({ ...node.data, destinations: updated });
                        }}
                      />
                    </div>
                  </>
                )}
                <div className="mb-2">
                  <label className="text-xs font-medium">
                    Message to Customer
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    placeholder="Enter message to be spoken to the customer before transfer"
                    value={dest.message ?? ""}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                      const updated = [...destinations];
                      updated[idx] = {
                        ...updated[idx],
                        message: e.target.value,
                      };
                      onChange({ ...node.data, destinations: updated });
                    }}
                  />
                </div>
                <div className="mb-2">
                  <label className="text-xs font-medium">Description</label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    placeholder="Enter details to help AI decide when to use this destination"
                    value={dest.description ?? ""}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                      const updated = [...destinations];
                      updated[idx] = {
                        ...updated[idx],
                        description: e.target.value,
                      };
                      onChange({ ...node.data, destinations: updated });
                    }}
                  />
                </div>
                <div className="mb-2">
                  <label className="text-xs font-medium">Transfer Plan</label>
                  <select
                    className="w-full border rounded px-3 py-2"
                    value={dest.transferMode ?? "Blind Transfer"}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                      const updated = [...destinations];
                      updated[idx] = {
                        ...updated[idx],
                        transferMode: e.target.value,
                      };
                      onChange({ ...node.data, destinations: updated });
                    }}
                  >
                    <option>Blind Transfer</option>
                    <option>Attended Transfer</option>
                  </select>
                  <div className="text-xs text-gray-500 mt-1">
                    The assistant forwards the call to the destination without
                    any message or summary.
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mb-4">
            <div className="flex items-center justify-end mb-2">
              <div className="relative">
                <button
                  type="button"
                  className="border rounded px-3 py-1 text-xs text-white bg-black hover:bg-gray-800"
                  onClick={() => setShowMessageMenu((v) => !v)}
                  disabled={availableMessageTypes.length === 0}
                >
                  + Add Message
                </button>
                {showMessageMenu && availableMessageTypes.length > 0 && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border rounded shadow z-10">
                    {availableMessageTypes.map((mt) => (
                      <button
                        key={mt.key}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                        onMouseDown={(
                          e: React.MouseEvent<HTMLButtonElement>
                        ) => {
                          e.preventDefault();
                          handleAddMessage(mt.key);
                        }}
                      >
                        {mt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {messages.length === 0 && (
              <div className="rounded-md border-2 border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500 mt-4">
                No messages configured. Click "Add Message" to add your first
                message.
              </div>
            )}
            {messages.map((msg) => {
              const mt = MESSAGE_TYPES.find((m) => m.key === msg.type);
              return (
                <div
                  key={msg.type}
                  className="border rounded bg-white p-4 my-3 relative"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-base text-gray-900">
                      {mt ? mt.label : msg.type}
                    </span>
                    <button
                      className="text-gray-400 hover:text-red-500 ml-2"
                      type="button"
                      aria-label="Delete message"
                      onClick={() => handleDeleteMessage(msg.type)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                  {msg.type === "requestSent" ? (
                    <div className="flex flex-col gap-2 mb-2 mt-6">
                      <label className="inline-flex items-center gap-2 text-xs">
                        <input
                          type="radio"
                          name={`requestStart-${msg.type}`}
                          defaultChecked
                          onChange={() =>
                            onChange({ ...node.data, requestStart: "default" })
                          }
                        />
                        Default (server will use default message)
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs">
                        <input
                          type="radio"
                          name={`requestStart-${msg.type}`}
                          onChange={() =>
                            onChange({ ...node.data, requestStart: "none" })
                          }
                        />
                        None (no message will be spoken)
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs">
                        <input
                          type="radio"
                          name={`requestStart-${msg.type}`}
                          onChange={() =>
                            onChange({ ...node.data, requestStart: "custom" })
                          }
                        />
                        Custom
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={msg.waitForMessage ?? false}
                          onChange={(
                            e: React.ChangeEvent<HTMLInputElement>
                          ) => {
                            const updated = messages.map((m) =>
                              m.type === "requestSent"
                                ? { ...m, waitForMessage: e.target.checked }
                                : m
                            );
                            onChange({ ...node.data, messages: updated });
                          }}
                        />
                        Wait for message to be spoken before triggering tool
                        call
                      </label>
                    </div>
                  ) : msg.type === "requestComplete" ||
                    msg.type === "requestFailed" ? (
                    <>
                      <div className="mb-3">
                        <label className="block text-xs font-medium mb-1">
                          Content
                        </label>
                        <textarea
                          className="w-full border rounded px-3 py-2"
                          placeholder="Enter message content"
                          value={msg.content ?? ""}
                          onChange={(
                            e: React.ChangeEvent<HTMLTextAreaElement>
                          ) => {
                            const updated = messages.map((m) =>
                              m.type === msg.type
                                ? { ...m, content: e.target.value }
                                : m
                            );
                            onChange({ ...node.data, messages: updated });
                          }}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="inline-flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={msg.endCall ?? false}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              const updated = messages.map((m) =>
                                m.type === msg.type
                                  ? { ...m, endCall: e.target.checked }
                                  : m
                              );
                              onChange({ ...node.data, messages: updated });
                            }}
                          />
                          End the call after message is spoken
                        </label>
                      </div>
                      <div className="mb-2">
                        <span className="font-medium text-xs">Conditions</span>
                        <button
                          className="border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50 ml-2"
                          type="button"
                          onClick={() => {
                            const updated = messages.map((m) =>
                              m.type === msg.type
                                ? {
                                    ...m,
                                    conditions: [
                                      ...(m.conditions ?? []),
                                      { param: "", operator: "==", value: "" },
                                    ],
                                  }
                                : m
                            );
                            onChange({ ...node.data, messages: updated });
                          }}
                        >
                          + Add Condition
                        </button>
                        {msg.conditions && msg.conditions.length > 0 ? (
                          <div className="mt-2">
                            <div className="flex text-xs font-medium mb-1">
                              <div className="flex-1">Parameter</div>
                              <div className="flex-1">Operator</div>
                              <div className="flex-1">Value</div>
                              <div style={{ width: 32 }}></div>
                            </div>
                            {msg.conditions.map(
                              (
                                cond: {
                                  param: string;
                                  operator: string;
                                  value: string;
                                },
                                cidx: number
                              ) => (
                                <div
                                  key={cidx}
                                  className="flex items-start gap-2 mb-2"
                                >
                                  <div className="flex-1">
                                    <input
                                      type="text"
                                      className="flex h-9 w-full rounded-md text-sm border bg-transparent px-3 py-1"
                                      placeholder="Name"
                                      value={cond.param}
                                      onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                      ) => {
                                        const updated = messages.map((m) =>
                                          m.type === msg.type
                                            ? {
                                                ...m,
                                                conditions: m.conditions!.map(
                                                  (cc, i) =>
                                                    i === cidx
                                                      ? {
                                                          ...cc,
                                                          param: e.target.value,
                                                        }
                                                      : cc
                                                ),
                                              }
                                            : m
                                        );
                                        onChange({
                                          ...node.data,
                                          messages: updated,
                                        });
                                      }}
                                    />
                                  </div>
                                  <div className="flex-1">
                                    <select
                                      className="flex h-9 w-full rounded-md text-sm border bg-transparent px-3 py-2"
                                      value={cond.operator}
                                      onChange={(
                                        e: React.ChangeEvent<HTMLSelectElement>
                                      ) => {
                                        const updated = messages.map((m) =>
                                          m.type === msg.type
                                            ? {
                                                ...m,
                                                conditions: m.conditions!.map(
                                                  (cc, i) =>
                                                    i === cidx
                                                      ? {
                                                          ...cc,
                                                          operator:
                                                            e.target.value,
                                                        }
                                                      : cc
                                                ),
                                              }
                                            : m
                                        );
                                        onChange({
                                          ...node.data,
                                          messages: updated,
                                        });
                                      }}
                                    >
                                      <option value="==">Equal (==)</option>
                                      <option value="!=">Not Equal (!=)</option>
                                      <option value=">">
                                        Greater Than (&gt;)
                                      </option>
                                      <option value=">=">
                                        Greater Than or Equal (&gt;=)
                                      </option>
                                      <option value="<">
                                        Less Than (&lt;)
                                      </option>
                                      <option value="<=">
                                        Less Than or Equal (&lt;=)
                                      </option>
                                    </select>
                                  </div>
                                  <div className="flex-1">
                                    <input
                                      type="text"
                                      className="flex h-9 w-full rounded-md text-sm border bg-transparent px-3 py-1"
                                      placeholder="Value"
                                      value={cond.value}
                                      onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                      ) => {
                                        const updated = messages.map((m) =>
                                          m.type === msg.type
                                            ? {
                                                ...m,
                                                conditions: m.conditions!.map(
                                                  (cc, i) =>
                                                    i === cidx
                                                      ? {
                                                          ...cc,
                                                          value: e.target.value,
                                                        }
                                                      : cc
                                                ),
                                              }
                                            : m
                                        );
                                        onChange({
                                          ...node.data,
                                          messages: updated,
                                        });
                                      }}
                                    />
                                  </div>
                                  <div className="pt-2">
                                    <button
                                      className="inline-flex w-full select-none items-center justify-center rounded-md p-2 text-text/60 hover:text-red-500"
                                      type="button"
                                      aria-label="Remove condition"
                                      onClick={() => {
                                        const updated = messages.map((m) =>
                                          m.type === msg.type
                                            ? {
                                                ...m,
                                                conditions:
                                                  m.conditions!.filter(
                                                    (_, i: number) => i !== cidx
                                                  ),
                                              }
                                            : m
                                        );
                                        onChange({
                                          ...node.data,
                                          messages: updated,
                                        });
                                      }}
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        fill="currentColor"
                                        viewBox="0 0 256 256"
                                      >
                                        <path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"></path>
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          <div className="text-xs text-gray-400 mt-1">
                            No conditions defined
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="mb-3">
                      <label className="block text-xs font-medium mb-1">
                        Content
                      </label>
                      <textarea
                        className="w-full border rounded px-3 py-2"
                        placeholder="Enter message content"
                        value={msg.content ?? ""}
                        onChange={(
                          e: React.ChangeEvent<HTMLTextAreaElement>
                        ) => {
                          const updated = messages.map((m) =>
                            m.type === msg.type
                              ? { ...m, content: e.target.value }
                              : m
                          );
                          onChange({ ...node.data, messages: updated });
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Generic Properties */}
      {node.data.label !== undefined &&
        node.type !== "conversation" &&
        node.type !== "action" &&
        node.type !== "data" &&
        node.type !== "ai" &&
        node.type !== "transfer" && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Label</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={node.data.label ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange({ ...node.data, label: e.target.value })
              }
            />
          </div>
        )}
      {node.data.message !== undefined && (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            className="w-full border rounded px-3 py-2"
            value={node.data.message ?? ""}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              onChange({ ...node.data, message: e.target.value })
            }
          />
        </div>
      )}
      {isConditionNode && (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Conditions</label>
          <div className="flex gap-2 mb-2">
            <input
              className="flex-1 border rounded px-3 py-2 text-sm"
              placeholder="Enter condition"
              value={newCondition}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setNewCondition(e.target.value)
              }
            />
            <button
              className="border rounded px-3 py-1 text-xs text-gray-600 bg-gray-50"
              type="button"
              onClick={handleAddCondition}
            >
              + Add
            </button>
          </div>
          {node.data.conditions?.length ? (
            <div className="flex flex-col gap-2">
              {node.data.conditions.map((condition, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    className="flex-1 border rounded px-3 py-2 text-sm"
                    value={condition}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      handleEditCondition(idx, e.target.value)
                    }
                  />
                  <button
                    className="text-gray-400 hover:text-red-500 text-lg px-1"
                    type="button"
                    aria-label="Delete condition"
                    onClick={() => handleDeleteCondition(idx)}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-gray-400">
              No conditions configured.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

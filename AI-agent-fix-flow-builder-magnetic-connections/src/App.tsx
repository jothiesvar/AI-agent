import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { Dashboard } from "./pages/Dashboard";
import { Agents } from "./pages/Agents";
import { FlowBuilder } from "./pages/FlowBuilder";
import Workflow from "./pages/Workflow";
import { Integrations } from "./pages/Integrations";
import { Logs } from "./pages/Logs";
import { Settings } from "./pages/Settings";
import { TelephonyManagement } from "./pages/TelephonyManagement";
import { LogsPage } from "./pages/LogsPage";
import { CallControl } from "./pages/CallControl";
import WidgetPlayground from "./pages/WidgetPlayground";
import StructuredOutputEditor from "./pages/StructuredOutputEditor";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="agents" element={<Agents />} />
          <Route path="agents/widget-playground" element={<WidgetPlayground />} />
          <Route path="agents/structured-output/new" element={<StructuredOutputEditor />} />
          <Route path="workflow" element={<Workflow />} />
          <Route path="flow-builder" element={<FlowBuilder />} />
          <Route path="flow/:agentId" element={<FlowBuilder />} />
          <Route path="integrations" element={<Integrations />} />
          <Route path="logs" element={<Logs />} />
          <Route path="settings" element={<Settings />} />
          <Route path="telephony" element={<TelephonyManagement />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="call-control" element={<CallControl />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
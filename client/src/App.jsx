import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminConversationDetails from "./pages/AdminConversationDetails";
import KnowledgeBase from "./pages/KnowledgeBase";
import ChatWindow from "./components/chat/ChatWindow";
import AdminConversations from "./pages/AdminConversations";
import HandoffRequests from "./pages/HandoffRequests";
function App() {
  return (
    <BrowserRouter>
     <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/dashboard" element={<Dashboard />} />

  <Route
    path="/admin/conversations"
    element={<AdminConversations />}
  />

  <Route
    path="/admin/conversations/:conversationId"
    element={<AdminConversationDetails />}
  />
  <Route
  path="/admin/handoff-requests"
  element={<HandoffRequests />}
/>

  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/chat" element={<ChatWindow />} />
  <Route
  path="/admin/knowledge-base"
  element={<KnowledgeBase />}
/>
</Routes>
    </BrowserRouter>
  );
}

export default App;
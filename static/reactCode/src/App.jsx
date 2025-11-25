import { Routes, Route } from "react-router-dom";
import Chat from "./components/Chat";
import LiveAgent from "./components/LiveAgent";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Chat />} />
      <Route path="/:sessionId" element={<LiveAgent />} />
    </Routes>
  );
}

import React, { useState, useEffect, useRef } from "react";
import Message from "./Message";
import QuoteForm from "./QuoteForm";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [emailCollected, setEmailCollected] = useState(false);
  const chatEndRef = useRef(null);

  const navigate = useNavigate();

  const { routeIds } = useParams();

  const sessionId =
    localStorage.getItem("sessionId") ||
    `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    localStorage.setItem("sessionId", sessionId);
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      const { data } = await axios.get(
        `http://127.0.0.1:5000/session/${sessionId}/messages`
      );
      // console.log(data.email);
      if (data.success)
        setMessages(
          data.messages.map((m) => ({
            sender: m.role === "user" ? "user" : "ai",
            content: m.content,
          }))
        );
      if (data.email) {
        setUserEmail(data.email);
        setEmailCollected(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessageToBot = async (message) => {
    setIsTyping(true);
    setMessages((prev) => [...prev, { sender: "user", content: message }]);
    setMessageInput("");

    try {
      const { data } = await axios.post("http://127.0.0.1:5000/chat", {
        message,
        session_id: sessionId,
        email: userEmail,
      });
      setMessages((prev) => [...prev, { sender: "ai", content: data.message }]);
      if (data.quote_form_triggered && emailCollected) setShowQuoteForm(true);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", content: "Error communicating with bot." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = () => {
    if (messageInput.trim()) sendMessageToBot(messageInput.trim());
  };

  const handleRoute = (route, email) => {
    navigate(route, { state: { email } });
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  console.log(userEmail);

  return (
    <div className="chat-container fixed bottom-4 right-4 w-96 max-w-full bg-white shadow-lg rounded-lg flex flex-col">
      <div className="chat-messages overflow-y-auto p-4 flex-1">
        {messages.map((m, i) => (
          <Message key={i} {...m} />
        ))}
        {isTyping && <Message sender="ai" content="..." />}
        <div ref={chatEndRef} />
      </div>
      <div className="chat-input-container p-2 flex gap-2">
        <input
          type="text"
          className="border rounded p-2 flex-1"
          placeholder="Type your message..."
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />
        {emailCollected && (
          <button
            className="bg-green-700 hover:bg-green-800 text-white p-2 rounded"
            onClick={() => handleRoute(`/${sessionId}`, userEmail)}
          >
            Live Agent
          </button>
        )}
        <button
          className="bg-blue-700 hover:bg-blue-800 text-white p-2 rounded"
          onClick={handleSend}
        >
          Send
        </button>
      </div>

      {showQuoteForm && (
        <QuoteForm
          sessionId={sessionId}
          userEmail={userEmail}
          onSubmit={(data) => {
            console.log(data);
            setShowQuoteForm(false);
          }}
        />
      )}
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

export default function LiveAgent() {
  const { sessionId } = useParams();
  const location = useLocation();

  const email = location.state?.email;
  const [chatData, setChatData] = useState([]);

  useEffect(() => {
    const liveAgent = async () => {
      try {
        const response = await axios.post("http://127.0.0.1:5000/live_agent", {
          email: email,
        });
        console.log(response.data)
        setChatData(response.data.chats);
      } catch (error) {
        console.error("Error fetching live chat:", error);
      }
    };
    if (email) liveAgent();
  }, [email]);

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Live Agent</h1>
      {/* <p className="text-gray-600">Session ID: {sessionId}</p> */}

      {chatData.length === 0 ? (
        <p className="text-gray-500">Loading chat messages...</p>
      ) : (
        chatData.map((chat, idx) => (
          <div key={idx} className="border p-4 rounded shadow-sm">
            <h2 className="font-semibold mb-2">Chat {chat.session_id}</h2>
            {chat.messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-2 p-2 rounded ${
                  msg.role === "user"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                <strong>{msg.role.toUpperCase()}:</strong> {msg.content}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

import React from "react";

export default function Message({ sender, content }) {
  const isAI = sender === "ai";
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const formatContent = (text) => {
    const linkified = text.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
    );
    return linkified.split("\n").map((line, i) => <p key={i} dangerouslySetInnerHTML={{ __html: line }} />);
  };

  return (
    <div className={`message ${isAI ? 'ai-message' : 'user-message'} slide-up flex gap-2 my-2`}>
      <div className="message-avatar">
        {isAI ? (
          <img src="https://45733428.fs1.hubspotusercontent-na2.net/hub/45733428/hubfs/unnamed%20(2)%20(1).png?width=108&height=108" className="robot-avatar w-10 h-10 rounded-full" alt="AI" />
        ) : (
          <i className="fas fa-user text-xl"></i>
        )}
      </div>
      <div className="message-content">
        <div className="message-bubble bg-gray-200 p-2 rounded-lg">
          {formatContent(content)}
        </div>
        <div className="message-time text-xs text-gray-400">{currentTime}</div>
      </div>
    </div>
  );
}

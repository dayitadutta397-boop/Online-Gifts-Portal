import React, { useState } from "react";
import { IoSend } from "react-icons/io5";

export default function GiftEaseChatbot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! 👋 I'm your GiftEase assistant. How can I help you today?" },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    // Create sound here so it's allowed by browser
    const sendSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-interface-click-1126.mp3");
    sendSound.volume = 0.5;
    sendSound.play().catch(() => {});

    const userMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const lower = input.toLowerCase();
    let botReply = "Sorry, I didn't understand that. Can you rephrase?";

    if (lower.includes("birthday")) botReply = "Check out our Birthday Gifts section 🎉";
    else if (lower.includes("anniversary")) botReply = "Here are the top Anniversary Gifts ❤️";
    else if (lower.includes("wedding")) botReply = "Our Wedding Gift sets are beautiful 💍";
    else if (lower.includes("custom")) botReply = "We can make personalised gifts! ✨";

    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      // Bot sound must be created HERE inside timeout
      const botSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-software-interface-back-2575.mp3");
      botSound.volume = 0.5;
      botSound.play().catch(() => {});

      setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    }, 900);

    setInput("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-5 right-5 w-80 bg-white shadow-2xl rounded-2xl border p-4 flex flex-col h-96 z-50">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-pink-600">GiftEase Chatbot</h2>
        <button onClick={onClose} className="text-xl">×</button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto pr-1 mb-2 space-y-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-2 rounded-xl text-sm max-w-[85%] ${
              msg.from === "bot" ? "bg-pink-100 text-pink-800" : "bg-gray-200 ml-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {/* Typing Animation */}
        {typing && (
          <div className="flex gap-1 p-2 rounded-xl bg-pink-100 w-16">
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-150"></div>
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-300"></div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type something..."
          className="flex-1 border rounded-xl px-3 py-2"
        />
        <button onClick={handleSend} className="p-3 bg-pink-500 rounded-xl text-white">
          <IoSend />
        </button>
      </div>
    </div>
  );
}

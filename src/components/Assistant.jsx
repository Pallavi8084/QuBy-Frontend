
import { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  X,
  Send,
  Bot,
  RotateCcw,
  ArrowUpRight,
  TrendingUp,
  Globe,
  Target,
  Image
} from "lucide-react";

const welcomeMessage = {
  role: "bot",
  text: "Hello! I'm QuBy, your business assistant. I can help you explore your workspace, plan growth strategies and understand your business tools."
};

const suggestions = [
  { label: "Grow my business", icon: TrendingUp },
  { label: "Analyze my website", icon: Globe },
  { label: "Create a growth plan", icon: Target },
  { label: "Social media ideas", icon: Image }
];

export default function Assistant({ open, onToggle }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([welcomeMessage]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = (text = message) => {
    const userMessage = text.trim();

    if (!userMessage) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage },
      {
        role: "bot",
        text: "Thanks for sharing! I'm currently running in demo mode, so live AI responses are not enabled yet. You can explore the available tools in your workspace to get started."
      }
    ]);

    setMessage("");
  };

  const clearChat = () => {
    setMessages([welcomeMessage]);
    setMessage("");
  };

  return (
    <>
      {open && (
        <div className="assistant-panel">
          <div className="assistant-header">
            <div className="assistant-brand">
              <div className="assistant-avatar">
                <Sparkles size={18} />
              </div>

              <div>
                <strong>Ask QuBy</strong>
                <span>
                  <i className="assistant-status-dot" />
                  Business AI Assistant · Demo
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                className="icon-button"
                onClick={clearChat}
                title="Clear conversation"
              >
                <RotateCcw size={16} />
              </button>

              <button
                className="icon-button"
                onClick={onToggle}
                title="Close assistant"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          <div className="assistant-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${item.role}`}
              >
                {item.role === "bot" && <Bot size={16} />}
                <p>{item.text}</p>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="assistant-suggestions">
                <span>QUICK SUGGESTIONS</span>

                {suggestions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.label}
                      onClick={() => sendMessage(item.label)}
                    >
                      <Icon size={16} />
                      {item.label}
                      <ArrowUpRight size={14} />
                    </button>
                  );
                })}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="assistant-input">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask QuBy anything..."
            />

            <button
              className="send-button"
              onClick={() => sendMessage()}
              disabled={!message.trim()}
              title="Send message"
            >
              <Send size={16} />
            </button>
          </div>

          <div className="assistant-footer">
            QuBy Demo · AI responses are currently simulated
          </div>
        </div>
      )}

      <button className="floating-assistant" onClick={onToggle}>
        <Sparkles size={19} />
        <span>Ask QuBy</span>
      </button>
    </>
  );
}

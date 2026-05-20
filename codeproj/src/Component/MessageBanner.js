import { useState, useEffect } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export default function MessageBanner({ type = "info", message, show, onClose }) {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    setVisible(show);
  }, [show]);

  const variants = {
    error: {
      bg: "#dc2626", // red-600
      icon: <AlertCircle size={20} color="white" />,
    },
    success: {
      bg: "#16a34a", // green-600
      icon: <CheckCircle2 size={20} color="white" />,
    },
    info: {
      bg: "#eab308", // yellow-500
      icon: <Info size={20} color="white" />,
    },
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: variants[type].bg,
        color: "white",
        padding: "12px 16px",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center", // <-- ensures vertical alignment
        minWidth: "300px",
        zIndex: 9999,
      }}
    >
      {/* Icon */}
      <span style={{ marginRight: "10px", display: "flex", alignItems: "center" }}>
        {variants[type].icon}
      </span>

      {/* Message */}
      <span style={{ flex: 1 }}>{message}</span>

      {/* Close Button */}
      <button
        onClick={() => {
          setVisible(false);
          if (onClose) onClose();
        }}
        style={{
          marginLeft: "10px",
          background: "transparent",
          border: "none",
          color: "white",
          fontWeight: "bold",
          fontSize: "16px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
        }}
      >
        ✕
      </button>
    </div>
  );
}

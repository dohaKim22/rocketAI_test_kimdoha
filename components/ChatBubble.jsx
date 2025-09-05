export default function ChatBubble({ text, type = "received" }) {
    const baseStyle = "p-4 rounded-lg break-words max-w-[80%] text-[clamp(12px,2.5vw,16px)]";
    const style =
      type === "sent"
        ? "bg-blue-500 text-white self-end"
        : "bg-gray-200 text-black self-start";
  
    return (
      <div className={`flex my-2 ${type === "sent" ? "justify-end" : "justify-start"}`}>
        <div className={`${baseStyle} ${style}`}>{text}</div>
      </div>
    );
  }
  
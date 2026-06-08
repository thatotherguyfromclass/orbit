import { useEffect, useState, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import { socket } from "../socket/socket";
import { Send } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { api } from "../config/api";

const Chat = () => {
  const { id } = useParams();
  const location = useLocation();
  const room = location.state?.room;

  const user = useAuthStore((state) => state.user);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    if (!id) return;

    socket.emit("join_room", id);

    const handleMessage = (data) => {
      setMessages((prev) => {
        const exists = prev.some((m) => m.id === data.id);
        if (exists) return prev;
        return [...prev, data];
      });
    };

    socket.on("receive_message", handleMessage);

    return () => {
      socket.emit("leave_room", id);
      socket.off("receive_message", handleMessage);
    };
  }, [id]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await api.get(`/api/rooms/${id}/messages`);
        setMessages(res.data.messages || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMessages();
  }, [id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    socket.emit("send_message", {
      roomId: id,
      content: input.trim(),
    });

    setInput("");
  };

  return (
    <div className="h-screen flex flex-col bg-[#111110] text-white overflow-hidden">

      <div className="px-6 py-4 border-b border-[#2C2C2A] shrink-0">
        <h1 className="text-lg font-semibold">
          # {room?.name || "Room"}
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 min-h-0">

        {messages.map((msg) => {
          const senderId = msg.userId || msg.user_id;
          const isMe = String(senderId) === String(user?.id);

          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 rounded-xl text-sm max-w-[70%]
                ${isMe ? "bg-[#534AB7]" : "bg-[#1A1A18]"}`}
              >
                {!isMe && (
                  <p className="text-xs text-gray-400">
                    {msg.username}
                  </p>
                )}

                <p className="wrap-break-word">
                  {msg.content}
                </p>
              </div>
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t border-[#2C2C2A] flex gap-2 shrink-0">

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 px-4 py-3 bg-[#1A1A18] rounded-xl outline-none"
          placeholder="Type..."
        />

        <button
          onClick={sendMessage}
          className="bg-[#534AB7] px-4 rounded-xl"
        >
          <Send size={18} />
        </button>

      </div>

    </div>
  );
};

export default Chat;
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { api } from "../config/api";
import toast from "react-hot-toast";
import { Plus, Hash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { socket } from "../socket/socket";

const Rooms = () => {

  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/rooms");
      setRooms(res.data.rooms);
    } catch (err) {
      toast.error("Failed to load rooms");
    } finally {
      setLoading(false);
    }
  };

  const createRoom = async () => {
    if (!name.trim()) return;

    try {
      setCreating(true);

      await api.post("/api/rooms", { name });

      toast.success("Room created");
      setName("");
      fetchRooms();

    } catch (err) {
      toast.error("Failed to create room");
    } finally {
      setCreating(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const enterRoom = (room) => {
    navigate(`/rooms/${room.id}`, {
        state: { room }
    });
    };

  return (
    <div className="p-6 text-white max-w-2xl">

      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Rooms</h1>
        <p className="text-gray-400 text-sm">
          Create and join chat rooms
        </p>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter room name..."
          className="flex-1 p-3 bg-[#1A1A18] border border-[#2C2C2A] rounded-lg outline-none focus:border-[#534AB7]"
        />

        <button
          onClick={createRoom}
          disabled={creating}
          className="flex items-center gap-2 bg-[#534AB7] px-4 rounded-lg disabled:opacity-50"
        >
          <Plus size={16} />
          {creating ? "Creating..." : "Create"}
        </button>
      </div>

      <div className="space-y-2">

        {loading ? (
          <div className="text-gray-400 text-sm">Loading rooms...</div>

        ) : rooms.length === 0 ? (
          <div className="text-gray-500 text-sm">No rooms yet</div>

        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              onClick={() => enterRoom(room)}
              className="flex items-center gap-2 p-3 bg-[#1A1A18] border border-[#2C2C2A] rounded-lg hover:bg-[#2C2C2A] cursor-pointer transition"
            >
              <Hash size={16} className="text-[#5F5E5A]" />
              <span className="text-sm">{room.name}</span>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default Rooms;
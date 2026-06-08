import { LogOutIcon, MessageCircle, Orbit, User2 } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { api } from "../config/api";
import { useAuthStore } from "../store/authStore";

const Sidebar = ({ setOpen }) => {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  const items = [
    { name: "Profile", icon: User2, link: "/profile" },
    { name: "Rooms", icon: MessageCircle, link: "/rooms" },
  ];

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");

      setUser(null);

      navigate("/login");

      if (setOpen) setOpen(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="w-72 h-screen bg-[#111110] border-r border-[#2C2C2A] flex flex-col p-4">

      <div className="flex items-center gap-2 mb-8 px-2">
        <Orbit className="text-[#534AB7]" />
        <h1 className="text-white font-semibold tracking-wide">
          ORBIT
        </h1>
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              onClick={() => setOpen(false)}
              to={item.link}
              className={({ isActive }) =>
                `
                flex items-center gap-3
                px-3 py-2
                rounded-lg
                cursor-pointer
                transition

                ${
                  isActive
                    ? "bg-[#534AB7]/20 text-white"
                    : "text-[#B4B2A9] hover:bg-[#534AB7]/10 hover:text-white"
                }
                `
              }
            >
              <Icon size={18} className="text-inherit" />

              <h2 className="text-sm font-medium">
                {item.name}
              </h2>
            </NavLink>
          );
        })}
      </div>

      <div className="mt-auto pb-4">
        <button
          onClick={logout}
          className="
            flex items-center gap-3
            px-3 py-2
            rounded-lg
            text-[#A32D2D]
            hover:bg-[#A32D2D]/10
            transition
            w-full
          "
        >
          <LogOutIcon size={18} />
          <h2 className="text-sm font-medium">Logout</h2>
        </button>
      </div>

    </div>
  );
};

export default Sidebar;
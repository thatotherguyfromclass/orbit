import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const MainLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#111110] min-h-screen flex">

      <div className="md:hidden fixed top-0 left-0 right-0 h-12 bg-[#111110] border-b border-[#2C2C2A] flex items-center px-4 z-40">
        <button
          onClick={() => setOpen(true)}
          className="text-white text-xl"
        >
          ☰
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`
          fixed md:static z-50
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <Sidebar setOpen={setOpen} />
      </div>

      <main className="flex-1 overflow-y-scroll pt-12 md:pt-0">
        <Outlet />
      </main>

    </div>
  );
};

export default MainLayout;
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { useAuthStore } from "./store/authStore";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import Profile from "./pages/Profile";
import Rooms from "./pages/Rooms";
import { socket } from "./socket/socket";
import Chat from "./pages/Chat";

function App() {
  const fetchUser = useAuthStore((state) => state.fetchUser);

  useEffect(() => {
    fetchUser();

    socket.on("connect", () => {
      console.log("Frontend connected", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("DISCONNECTED");
    });
  }, []);

  return (
    <>
      <Toaster />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
           <Route path="/" element={<Navigate to="/profile" />} />
           <Route path="/profile" element={<Profile />} />
           <Route path="/rooms" element={<Rooms />} />
           <Route path="/rooms/:id" element={<Chat />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
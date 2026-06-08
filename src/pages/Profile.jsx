/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { api } from "../config/api";
import toast from "react-hot-toast";

const defaultAvatar =
  "https://img.magnific.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740&q=80";

const Profile = () => {
  const { user, fetchUser } = useAuthStore();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    display_name: "",
    bio: "",
    avatar_url: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        display_name: user.display_name || "",
        bio: user.bio || "",
        avatar_url: user.avatar_url || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      await api.post(
        "/api/profile/update-profile",
        form,
        { withCredentials: true }
      );

      toast.success("Profile updated");
      await fetchUser();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-full flex items-center justify-center px-6 py-10 text-white">
      <div className="w-full max-w-lg bg-[#1A1A18] border border-[#2C2C2A] rounded-2xl p-6 shadow-lg">

        <div className="flex flex-col items-center mb-6">
          <img
            src={form.avatar_url || defaultAvatar}
            className="w-24 h-24 rounded-full object-cover border border-[#2C2C2A]"
          />
          <p className="mt-3 text-sm text-gray-400">@{user.username}</p>
        </div>

        <div className="space-y-3">
          <input
            name="display_name"
            value={form.display_name}
            onChange={handleChange}
            placeholder="Display Name"
            className="w-full px-4 py-3 bg-[#111110] border border-[#2C2C2A] rounded-lg outline-none focus:border-[#534AB7]"
          />

          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Bio"
            rows="3"
            className="w-full px-4 py-3 bg-[#111110] border border-[#2C2C2A] rounded-lg outline-none resize-none focus:border-[#534AB7]"
          />

          <input
            name="avatar_url"
            value={form.avatar_url}
            onChange={handleChange}
            placeholder="Avatar URL"
            className="w-full px-4 py-3 bg-[#111110] border border-[#2C2C2A] rounded-lg outline-none focus:border-[#534AB7]"
          />
        </div>

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="w-full mt-5 py-3 rounded-lg bg-[#534AB7] hover:bg-[#433aa0] transition font-medium"
        >
          {loading ? "Updating..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default Profile;
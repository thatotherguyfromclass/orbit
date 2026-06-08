import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Lock,
  MessageCircleMore,
  LoaderCircle,
} from "lucide-react";

export default function Login() {
  const login = useAuthStore((state) => state.login);

  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      await login(form);

      navigate("/profile", {replace: true});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111110] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#534AB7]">
            <MessageCircleMore size={30} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-2 text-[#5F5E5A]">
            Sign in to continue chatting.
          </p>
        </div>

        <div className="rounded-3xl border border-[#2C2C2A] bg-[#18181A] p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="mb-2 block text-sm text-[#B4B2A9]">
                Username
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5F5E5A]"
                />

                <input
                  value={form.username}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      username: e.target.value,
                    })
                  }
                  placeholder="Enter username"
                  className="w-full rounded-xl border border-[#2C2C2A] bg-[#111110] py-3 pl-11 pr-4 text-[#B4B2A9] outline-none transition focus:border-[#534AB7]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#B4B2A9]">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5F5E5A]"
                />

                <input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-[#2C2C2A] bg-[#111110] py-3 pl-11 pr-4 text-[#B4B2A9] outline-none transition focus:border-[#534AB7]"
                />
              </div>
            </div>

            <button
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#534AB7] px-4 py-3 font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-[#2C2C2A] pt-6 text-center">
            <p className="text-sm text-[#5F5E5A]">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#534AB7] hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#5F5E5A]">
          codedbyprince
        </p>
      </div>
    </div>
  );
}
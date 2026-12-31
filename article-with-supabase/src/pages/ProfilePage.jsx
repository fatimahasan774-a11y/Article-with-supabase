import { useEffect, useRef, useState } from "react";
import { FaCamera, FaUser, FaEnvelope } from "react-icons/fa";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const fileInputRef = useRef(null);

  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setUsername(profile?.username || user?.user_metadata?.username || "");
    setAvatarUrl(profile?.avatar_url || "");
  }, [profile, user]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setError("");
    setMessage("");

    if (!file.type.startsWith("image/")) {
      setError("Fadlan dooro fayl sawir ah (PNG, JPG, WebP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Sawirku waa inuu ka yaraadaa 2MB.");
      return;
    }

    try {
      setUploading(true);
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `${user.id}/avatar.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      const publicUrlWithBust = `${data.publicUrl}?t=${Date.now()}`;

      const { error: dbError } = await supabase
        .from("users")
        .update({ avatar_url: publicUrlWithBust })
        .eq("id", user.id);

      if (dbError) throw dbError;

      setAvatarUrl(publicUrlWithBust);
      if (typeof refreshProfile === "function") {
        await refreshProfile();
      }
      setMessage("Sawirka profile-ka waa la cusboonaysiiyay.");
    } catch (err) {
      setError(err?.message || "Waa lagu guul darraystay soo gelinta sawirka.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!user) return;

    setError("");
    setMessage("");

    const cleanUsername = username.trim();
    if (!cleanUsername) {
      setError("Username ma madhnaan karo.");
      return;
    }

    try {
      setSaving(true);
      const { error: updateError } = await supabase
        .from("users")
        .update({ username: cleanUsername })
        .eq("id", user.id);

      if (updateError) throw updateError;

      if (typeof refreshProfile === "function") {
        await refreshProfile();
      }
      setMessage("Isbeddellada waa la kaydiyay.");
    } catch (err) {
      setError(err?.message || "Kaydintu way fashilantay.");
    } finally {
      setSaving(false);
    }
  };

  const initial = (username || user?.email || "U").charAt(0).toUpperCase();

  return (
    <div className="min-h-[calc(100vh-140px)] bg-gray-100 py-10 px-4 flex justify-center items-start">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-md overflow-hidden">
        {/* Orange Header Banner */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-500 py-8 px-6 flex flex-col items-center text-white">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={username || "Profile avatar"}
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-orange-800 border-4 border-white flex items-center justify-center text-3xl font-bold shadow">
                {initial}
              </div>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              title="Change profile picture"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white text-orange-600 flex items-center justify-center shadow hover:bg-orange-50 disabled:opacity-60"
            >
              <FaCamera className="w-3.5 h-3.5" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          <h1 className="mt-3 text-xl font-bold">
            {uploading ? "Uploading..." : username || "User"}
          </h1>
          <p className="text-sm text-orange-100">{user?.email}</p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSaveChanges} className="p-6 space-y-5">
          {error && (
            <div className="rounded-md bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}
          {message && (
            <div className="rounded-md bg-green-50 border border-green-200 px-4 py-2.5 text-sm text-green-700">
              {message}
            </div>
          )}

          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Username
            </label>
            <div className="relative">
              <FaUser className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md text-sm text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <div className="relative">
              <FaEnvelope className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="email"
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full pl-10 pr-3 py-2.5 border border-gray-200 bg-gray-50 rounded-md text-sm text-gray-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 px-5 rounded-md bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
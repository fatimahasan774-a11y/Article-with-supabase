import React, { useEffect, useState } from "react";
import supabase from "../lib/supabase";

const HomePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const displayName =
    user?.user_metadata?.username ||
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    "Guest";

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 min-h-[65vh]">
      <h1 className="text-2xl font-bold text-gray-900">Homepage</h1>

      {loading ? (
        <p className="mt-4 text-sm text-gray-500">Checking session...</p>
      ) : user ? (
        <div className="mt-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm max-w-xl">
          <p className="text-sm text-gray-500">Signed in as</p>
          <p className="mt-1 text-lg font-bold text-gray-900">{displayName}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-600">
          You are browsing as a guest.
        </p>
      )}
    </main>
  );
};

export default HomePage;
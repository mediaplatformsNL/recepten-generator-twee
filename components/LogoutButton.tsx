import { useRouter } from "next/router";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LogoutButton() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await signOut();
    await router.replace("/login");
    setLoading(false);
  }

  return (
    <button type="button" onClick={handleLogout} disabled={loading}>
      {loading ? "Uitloggen..." : "Log uit"}
    </button>
  );
}

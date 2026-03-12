import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function LogoutPage() {
  const router = useRouter();
  const { signOut } = useAuth();

  useEffect(() => {
    async function runLogout() {
      await signOut();
      await router.replace("/login");
    }

    void runLogout();
  }, [router, signOut]);

  return <p className="screen-center">Uitloggen...</p>;
}

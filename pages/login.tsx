import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { user, signIn } = useAuth();

  useEffect(() => {
    if (user) {
      void router.replace("/");
    }
  }, [router, user]);

  return (
    <AuthForm
      title="Inloggen"
      submitLabel="Log in"
      onSubmit={async (email, password) => {
        const result = await signIn(email, password);
        if (!result.error) {
          await router.push("/");
        }
        return result;
      }}
      footer={
        <p>
          Nog geen account? <Link href="/register">Registreer hier</Link>
        </p>
      }
    />
  );
}

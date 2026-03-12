import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { user, signUp } = useAuth();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      void router.replace("/");
    }
  }, [router, user]);

  return (
    <>
      <AuthForm
        title="Registreren"
        submitLabel="Account aanmaken"
        onSubmit={async (email, password) => {
          const result = await signUp(email, password);
          if (!result.error) {
            setSuccessMessage(
              "Registratie gelukt. Controleer je mail als e-mailverificatie aan staat."
            );
          }
          return result;
        }}
        footer={
          <p>
            Heb je al een account? <Link href="/login">Log in</Link>
          </p>
        }
      />
      {successMessage ? <p className="register-success">{successMessage}</p> : null}
    </>
  );
}

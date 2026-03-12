import { useRouter } from "next/router";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const PUBLIC_ROUTES = ["/login", "/register"];

export default function RouteGuard({ children }: PropsWithChildren) {
  const router = useRouter();
  const { user, loading } = useAuth();

  const isPublicRoute = PUBLIC_ROUTES.includes(router.pathname);

  useEffect(() => {
    if (!loading && !user && !isPublicRoute) {
      void router.replace("/login");
    }
  }, [isPublicRoute, loading, router, user]);

  if (loading) {
    return <p className="screen-center">Sessie wordt geladen...</p>;
  }

  if (!user && !isPublicRoute) {
    return <p className="screen-center">Doorsturen naar login...</p>;
  }

  return <>{children}</>;
}

'use client';

import { useAuthContext } from "./AuthProvider";

export function useAuth() {
  const { user, loading, signOut } = useAuthContext();
  return { user, loading, signOut };
}


'use client';

import { Profile } from "@platform/auth";
import { Navigation } from "@/components/Navigation";

export default function ProfilePage() {
  return <Profile navigation={<Navigation />} />;
}

'use client';

import { DashboardLayout } from "@platform/ui/components/dashboard";
import { LayoutDashboard, UserCircle, CreditCard, Settings } from "lucide-react";
import { Navigation } from "@/components/Navigation";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/myprofile", icon: UserCircle },
  { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function BillingPage() {
  return (
    <>
      <Navigation />
      <DashboardLayout menuItems={menuItems}>
        <div className="p-6">
          <div className="bg-card p-12 rounded-3xl border border-border text-center shadow-sm">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold">$</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Billing</h2>
            <p className="text-muted-foreground text-lg">Billing – Work in Progress</p>
            <div className="mt-8 pt-8 border-t border-border max-w-sm mx-auto">
              <p className="text-sm text-muted-foreground">Our financial systems are being integrated to provide you with seamless billing and seat management.</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}

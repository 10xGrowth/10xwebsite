'use client';

import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Navigation } from "@/components/Navigation";

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Navigation />
      <div className="flex w-full mx-auto max-w-[1600px] flex-1">
        <Sidebar className="z-10" />
        <main className="flex-1 flex flex-col min-h-screen pt-[110px]">
          <DashboardHeader />
          <div className="p-6">
            <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center shadow-sm">
              <div className="w-16 h-16 bg-blue-50 text-[hsl(var(--blue-tech))] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">$</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Billing</h2>
              <p className="text-slate-500 text-lg">Billing – Work in Progress</p>
              <div className="mt-8 pt-8 border-t border-slate-50 max-w-sm mx-auto">
                 <p className="text-sm text-slate-400">Our financial systems are being integrated to provide you with seamless billing and seat management.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

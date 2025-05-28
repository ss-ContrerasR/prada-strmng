'use client';

import { HeaderSection } from "@/components/dashboard/HeaderSection";
import { StatCard } from "@/components/dashboard/StatCard";
import { UserManagementSection } from "@/components/dashboard/UserManagement/UserManagementSection";
import { ProfileTable } from "@/components/dashboard/ProfileTable/ProfileTable";
import { SearchCard } from "@/components/dashboard/SearchCard";
import { AddUserSection } from "@/components/dashboard/AddUserSection";
import { UserEditSection } from "@/components/dashboard/UserEditSection";
import { PlatformKeyItem } from "@/components/dashboard/PlatformKeyItem";
import { ResellersSection } from "@/components/ResellersSection";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LayoutPanelLeft, CircleUserRound } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <HeaderSection />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Clientes con Panel"
            value="24"
            icon={<LayoutPanelLeft className="h-8 w-8 text-purple-600" />}
          />
          <StatCard
            title="Cuentas en el Sistema"
            value="210"
            icon={<CircleUserRound className="h-8 w-8 text-blue-600" />}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <AddUserSection />
            <UserManagementSection />
            <ProfileTable />
            <ResellersSection />
          </div>

          <div className="space-y-6">
            <SearchCard />
            <UserEditSection />
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-800">
                  Palabras Clave por Plataforma
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <PlatformKeyItem platform="Netflix" />
                <PlatformKeyItem platform="Disney+" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import HeaderSection from "@/components/dashboard/HeaderSection";
import { StatCard } from "@/components/dashboard/StatCard";
import { UserManagementSection } from "@/components/dashboard/UserManagement/UserManagementSection";
import { ProfileTable } from "@/components/dashboard/ProfileTable/ProfileTable";
import { SearchCard } from "@/components/dashboard/SearchCard";
import { AddUserSection } from "@/components/dashboard/AddUserSection";
import { UserEditSection } from "@/components/dashboard/UserEditSection";
import { PlatformKeyItem } from "@/components/dashboard/PlatformKeyItem";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LayoutPanelLeft, CircleUserRound } from "lucide-react";
import { ThemeProvider } from "next-themes";

export default function Dashboard() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 p-4 sm:p-6 md:p-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-8">
          <HeaderSection />

          {/* Estadísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Clientes con Panel"
              value="24"
              icon={<LayoutPanelLeft className="h-8 w-8 text-purple-600 dark:text-purple-400" />}
            />
            <StatCard
              title="Cuentas en el Sistema"
              value="210"
              icon={<CircleUserRound className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
            />
          </div>

          {/* Contenido principal */}
          <div className="flex flex-col lg:flex-row lg:space-x-6 gap-6">
            {/* Sección principal */}
            <div className="flex flex-col space-y-6 lg:flex-1 lg:max-w-[66%]">
              <AddUserSection />
              <UserManagementSection />
              <ProfileTable />
              {/* <ResellersSection /> */}
            </div>

            {/* Sidebar */}
            <div className="flex flex-col space-y-6 lg:flex-1 lg:max-w-[34%]">
              <SearchCard />
              <UserEditSection />
              <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-slate-800 dark:text-slate-100">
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
    </ThemeProvider>
  );
}

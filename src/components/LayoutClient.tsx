"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import AuthGuard from "@/components/AuthGuard";

type Props = {
  children: React.ReactNode;
};

export default function LayoutClient({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  
  // Rutas que NO requieren autenticación
  const publicRoutes = ['/auth/login', '/auth/register', '/'];
  const isPublicRoute = publicRoutes.includes(pathname);
  
  // También verificar si es una ruta de autenticación (que incluya cualquier subruta de /auth)
  const isAuthRoute = pathname.startsWith('/auth');
  const shouldBypassAuth = isPublicRoute || isAuthRoute;

  function toggleSidebar() {
    setSidebarOpen((s) => !s);
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  // Si es una ruta pública, no mostrar navbar/sidebar ni AuthGuard
  if (shouldBypassAuth) {
    return (
      <div className="min-h-screen bg-gray-50">
        {children}
      </div>
    );
  }

  // Para rutas protegidas, usar AuthGuard
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar onToggleSidebar={toggleSidebar} />

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        {/* Main content: add top padding for navbar and left margin when sidebar is open */}
        <main 
          className={`pt-16 min-h-screen transition-all duration-200 ${
            sidebarOpen ? 'ml-64' : 'ml-0'
          }`}
        >
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}

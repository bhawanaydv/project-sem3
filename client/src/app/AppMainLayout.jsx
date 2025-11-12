import React, { useState, useCallback } from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import SideNavbar from "../components/SideNavbar";

export default function AppMainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = useCallback(
    () => setIsSidebarOpen((prev) => !prev),
    []
  );

  return (
    <div className="flex flex-col   sm:pt-20  min-h-screen bg-[#111827] text-gray-100 overflow-hidden">
      
      <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />

      
      <div className="flex flex-1 ">
        
        <SideNavbar isSidebarOpen={isSidebarOpen} />

        
        <main
          className={`flex-1 transition-all duration-300 ${
            isSidebarOpen ? "ml-0 lg:ml-64" : "ml-0 lg:ml-20"
          } pt-16 lg:pt-0`} 
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
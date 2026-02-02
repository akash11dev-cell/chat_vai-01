'use client';

import Navbar from "@/Layouts/UsersDashboard/Components/Navbar/Navbar";
import ChatContent from "@/Layouts/UsersDashboard/Components/Side_Content/ChatContent";
import React from "react";


const Layout = ({ children }) => {

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:grid md:grid-cols-12">
      <div className="col-span-1 order-2 md:order-1">
        <Navbar />
      </div>
      <div className="md:col-span-4 hidden md:block order-3 md:order-2">
        <ChatContent />
      </div>
      <div className="md:col-span-7 w-full order-1 md:order-3 grow">
        {children}
      </div>
    </div>
  );
};

export default Layout;

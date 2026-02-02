'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, MessageSquare, Settings, Shield, User, Users } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();

  
    const navItems = [
      { href: "/", label: "Home", icon: Home },
      { href: "/users/chats", label: "Chats", icon: MessageSquare },
      { href: "/users/contacts", label: "Contacts", icon: Users },
      { href: "/users/groups", label: "Groups", icon: MessageCircle },
      { href: "/users/profile", label: "Profile", icon: User },
      { href: "/users/settings", label: "Settings", icon: Settings },
      { href: "/admins", label: "Admin", icon: Shield },
    ];

  return (
    <div className="h-full bg-white shadow-md flex flex-col md:flex-row justify-center">
     
      <nav className="flex gap-10 md:flex-col justify-around md:justify-start p-2 md:p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center justify-center md:justify-start p-2 md:p-3 rounded-md transition-colors ${pathname === item.href
              ? "bg-blue-500 text-white"
              : "text-gray-700 hover:bg-gray-100"
              }`}
          >
          <Icon className="text-sm md:text-base" />
        </Link>
        )})}
      </nav>
    </div>
  );
};

export default Navbar;

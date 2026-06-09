import { useState } from 'react';
import SidebarWeb from '@/Components/Web/SidebarWeb'; 
import NavbarWeb from '@/Components/Web/NavbarWeb';   

export default function WebLayout({ children }) {
    return (
        <div className="flex h-screen bg-[#F8FAFC] dark:bg-gray-900 overflow-hidden">
            <SidebarWeb />
            <div className="flex-1 flex flex-col min-w-0">
                <NavbarWeb />
                {/* Ajout de scrollbar-hide ici */}
                <main className="flex-1 overflow-y-auto scrollbar-hide p-6 md:p-10">
                    <div className="max-w-[1400px] mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
import React, { useState } from 'react';
import Sidebar from './Navbar';
import Footer from './Footer';
import { Icon } from '@iconify/react';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Responsive Admin Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Topbar Header */}
        <header className="bg-white border-b border-slate-100 h-16 flex items-center justify-between px-6 sticky top-0 z-40 shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Toggle */}
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              title="Open menu"
            >
              <Icon icon="ph:list-bold" className="text-xl" />
            </button>
            
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800 text-sm md:text-base hidden sm:inline-block">
                ⚡ SPK LOOKMANSTORE.ID - Pemilihan Produk Terlayak Promosi Marketplace
              </span>
              <span className="font-semibold text-slate-800 text-sm sm:hidden">
                ⚡ SPK Lookmanstore.id
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs bg-indigo-50 text-indigo-700 font-medium px-2.5 py-1 rounded-full border border-indigo-100/50">
              Metode SAW
            </span>
          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Layout;


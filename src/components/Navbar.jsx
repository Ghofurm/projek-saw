import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Navbar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: 'ph:house-bold' },
    { name: 'Alternatif', path: '/alternatif', icon: 'ph:users-three-bold' },
    { name: 'Kriteria & Bobot', path: '/kriteria', icon: 'ph:sliders-horizontal-bold' },
    { name: 'Kalkulator SAW', path: '/kalkulator', icon: 'ph:calculator-bold' },
    { name: 'Perangkingan', path: '/perangkingan', icon: 'ph:trophy-bold' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 flex flex-col
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static lg:h-screen transition-transform duration-300 ease-in-out shrink-0
      `}>
        {/* Brand Header */}
        <div className="h-16 px-6 border-b border-slate-100 flex items-center justify-between">
          <NavLink 
            to="/" 
            className="flex items-center gap-2.5 font-bold text-slate-800 hover:text-indigo-600 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Icon icon="ph:storefront-bold" className="text-lg" />
            </div>
            <span className="text-lg tracking-tight font-extrabold">Lookmanstore.id</span>
          </NavLink>

          {/* Close button for mobile */}
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
          >
            <Icon icon="ph:x-bold" className="text-lg" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-indigo-50/80 text-indigo-600' 
                    : 'text-slate-600 hover:bg-slate-50/50 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon 
                    icon={item.icon} 
                    className={`text-lg transition-colors ${
                      isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-500'
                    }`} 
                  />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User / Org Profile Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 p-2 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs uppercase">
              LM
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-semibold text-slate-800 truncate">Administrator</h4>
              <p className="text-[10px] text-slate-400 truncate">Lookmanstore.id SPK</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;


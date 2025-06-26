import React, { useContext, useState } from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'schedule', label: 'Schedule' }
];

const Navbar = ({ activeSection, setActiveSection }) => {
  const navClass = (id) => {
    const base = "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium";
    if (activeSection === id) {
      return `${base} border-primary-500 text-gray-900 dark:text-white`;
    }
    return `${base} border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200`;
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <i className="fas fa-home text-primary-600 dark:text-primary-400 text-2xl mr-2"></i>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">Room Manager</span>
            </div>
            <nav className="hidden sm:ml-6 sm:flex sm:space-x-8 ml-4">
              {navItems.map(item => (
                <a
                  key={item.id}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection(item.id);
                  }}
                  className={navClass(item.id)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center">
            {/* Toggle dark mode */}
            <button
              onClick={() => document.documentElement.classList.toggle('dark')}
              type="button"
              className="group flex items-center text-gray-600 hover:text-blue-600 font-medium dark:text-gray-400 dark:hover:text-gray-500"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

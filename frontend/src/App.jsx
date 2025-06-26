import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import Inventory from './components/Inventory';
import Schedule from './components/Schedule';
import Footer from './components/Footer';
import { AppProvider } from './context/AppContext';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-grow">
          {activeSection === 'dashboard' && <Dashboard />}
          {activeSection === 'tasks' && <Tasks />}
          {activeSection === 'inventory' && <Inventory />}
          {activeSection === 'schedule' && <Schedule />}
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;

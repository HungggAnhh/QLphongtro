import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Dashboard = () => {
  const { tasks, inventory, schedule } = useContext(AppContext);

  const [today, setToday] = useState('');
  const [completedToday, setCompletedToday] = useState(0);
  const [nextCleaning, setNextCleaning] = useState('-');
  const [upcomingTasks, setUpcomingTasks] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);

  useEffect(() => {
    // Set date
    const now = new Date();
    setToday(now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }));

    // Completed Today
    const todayStr = now.toISOString().split('T')[0];
    const completed = tasks.filter(t => t.completed && t.completedDate === todayStr);
    setCompletedToday(completed.length);

    // Next cleaning
    const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const todayIndex = now.getDay();

    const upcoming = schedule
      .filter(s => days.indexOf(s.day) >= todayIndex)
      .sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day));

    if (upcoming.length > 0) {
      const s = upcoming[0];
      setNextCleaning(`${capitalize(s.day)}: ${s.task}`);
    } else if (schedule.length > 0) {
      const s = schedule[0];
      setNextCleaning(`${capitalize(s.day)}: ${s.task}`);
    }

    // Upcoming tasks (next 3)
    const upcomingTasksList = tasks
      .filter(t => !t.completed && t.dueDate)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 3);
    setUpcomingTasks(upcomingTasksList);

    // Low stock
    setLowStockItems(inventory.filter(i => i.quantity <= 2));
  }, [tasks, inventory, schedule]);

  const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1);

  const formatDate = dateStr => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const priorityClass = p => {
    switch (p) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <section className="fade-in px-4 py-6 max-w-7xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Room Overview</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          <span className="font-medium">{today}</span>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon="fas fa-tasks" label="Pending Tasks" value={tasks.filter(t => !t.completed).length} color="primary" />
        <StatCard icon="fas fa-check-circle" label="Completed Today" value={completedToday} color="green" />
        <StatCard icon="fas fa-boxes" label="Inventory Items" value={inventory.length} color="yellow" />
        <StatCard icon="fas fa-calendar-alt" label="Next Cleaning" value={nextCleaning} color="purple" />
      </div>

      {/* Summary boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Upcoming Tasks</h3>
          </div>
          <div className="p-4">
            {upcomingTasks.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">No upcoming tasks</p>
            ) : upcomingTasks.map(t => (
              <div key={t.id} className="flex items-center justify-between py-2">
                <div className="flex items-center">
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{t.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Due {formatDate(t.dueDate)}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${priorityClass(t.priority)}`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Low Stock Items</h3>
          </div>
          <div className="p-4">
            {lowStockItems.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">All items are well stocked</p>
            ) : lowStockItems.map(i => (
              <div key={i.id} className="flex items-center justify-between py-2">
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{i.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{i.category} • {i.quantity} left</p>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200">Low Stock</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
    <div className="flex items-center">
      <div className={`p-3 rounded-full bg-${color}-100 dark:bg-${color}-900/20 text-${color}-600 dark:text-${color}-400`}>
        <i className={`${icon} text-xl`}></i>
      </div>
      <div className="ml-4">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{label}</h3>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;

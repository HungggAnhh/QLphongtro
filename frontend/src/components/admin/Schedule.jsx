import React, { useContext,useEffect,useState } from 'react'; 
import { AppContext } from '../../context/AppContext';
import AddScheduleModal from '../modals/AddScheduleModal';

const daysOfWeek = [
  'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday',
];

const Schedule = () => {
  const { schedule, setSchedule } = useContext(AppContext);
  const [showModal, setShowModal] = useState(false);

  const deleteSchedule = (day) => {
    if (confirm(`Delete schedule for ${capitalize(day)}?`)) {
      setSchedule(schedule.filter(s => s.day !== day));
    }
  };

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <section className="fade-in px-4 py-6 max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Weekly Cleaning Schedule</h2>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700"
        >
          <i className="fas fa-plus mr-2"></i> Add Schedule
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        {schedule.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-6">No cleaning schedule set</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Day</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Task</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {daysOfWeek.map((day) => {
                const found = schedule.find(s => s.day === day);
                return (
                  <tr key={day}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {capitalize(day)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {found ? found.task : <em className="text-gray-400">-</em>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {found && (
                        <button
                          onClick={() => deleteSchedule(day)}
                          className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <AddScheduleModal open={showModal} onClose={() => setShowModal(false)} />
    </section>
  );
};

export default Schedule;

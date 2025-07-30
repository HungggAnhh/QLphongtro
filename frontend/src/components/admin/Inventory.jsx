import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import AddItemModal from '../modals/AddItemModal';

const Inventory = () => {
  const [showModal, setShowModal] = useState(false);
  const { inventory, setInventory } = useContext(AppContext);
  const [filter, setFilter] = useState('all');
  const [filteredItems, setFilteredItems] = useState([]);

  useEffect(() => {
    let result = [...inventory];
    if (filter !== 'all') {
      result = result.filter(item => item.category === filter);
    }
    setFilteredItems(result);
  }, [inventory, filter]);

  const deleteItem = id => {
    if (confirm('Delete this item?')) {
      setInventory(inventory.filter(i => i.id !== id));
    }
  };

  const uniqueCategories = ['all', ...new Set(inventory.map(i => i.category))];

  return (
    <section className="fade-in px-4 py-6 max-w-7xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Inventory Management</h2>
<button
  type="button"
  onClick={() => setShowModal(true)}
  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700"
>
  <i className="fas fa-plus mr-2"></i> Add Item
</button>

      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Inventory Items</h3>
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500"
          >
            {uniqueCategories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          {filteredItems.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-6">No inventory items found</p>
          ) : (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredItems.map(item => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{item.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{item.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <AddItemModal open={showModal} onClose={() => setShowModal(false)} />
    </section>
  );
};

export default Inventory;

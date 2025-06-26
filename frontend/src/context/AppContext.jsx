import { createContext, useEffect, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    setTasks(JSON.parse(localStorage.getItem('tasks')) || []);
    setInventory(JSON.parse(localStorage.getItem('inventory')) || []);
    setSchedule(JSON.parse(localStorage.getItem('schedule')) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('schedule', JSON.stringify(schedule));
  }, [schedule]);

  return (
    <AppContext.Provider value={{ tasks, setTasks, inventory, setInventory, schedule, setSchedule }}>
      {children}
    </AppContext.Provider>
  );
};

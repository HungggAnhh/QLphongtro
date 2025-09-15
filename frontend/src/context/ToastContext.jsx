// src/context/ToastContext.jsx
import { createContext, useContext, useState, useCallback } from 'react';
import { 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaInfoCircle, 
  FaTimes,
  FaHeart 
} from 'react-icons/fa';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

const Toast = ({ toast, onClose }) => {
  const icons = {
    success: <FaCheckCircle className="text-green-500 text-xl" />,
    error: <FaExclamationTriangle className="text-red-500 text-xl" />,
    info: <FaInfoCircle className="text-blue-500 text-xl" />,
    favorite: <FaHeart className="text-red-500 text-xl" />
  };

  const bgColors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200',
    favorite: 'bg-pink-50 border-pink-200'
  };

  return (
    <div className={`
      ${bgColors[toast.type]} 
      border-2 rounded-2xl p-4 shadow-xl backdrop-blur-sm
      transform transition-all duration-300 ease-out
      animate-slideIn
      max-w-sm w-full
    `}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {icons[toast.type]}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-gray-800 text-sm mb-1">{toast.title}</h4>
          {toast.message && (
            <p className="text-gray-600 text-sm leading-relaxed">{toast.message}</p>
          )}
        </div>
        <button
          onClick={() => onClose(toast.id)}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-white/50"
        >
          <FaTimes size={14} />
        </button>
      </div>
    </div>
  );
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((toast) => {
    const id = Date.now() + Math.random();
    const newToast = { 
      id, 
      type: 'success', 
      duration: 3000, 
      ...toast 
    };
    
    setToasts(prev => [...prev, newToast]);

    // Auto remove after duration
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, newToast.duration);

    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const showSuccess = useCallback((title, message, duration = 3000) => {
    return addToast({ type: 'success', title, message, duration });
  }, [addToast]);

  const showError = useCallback((title, message, duration = 4000) => {
    return addToast({ type: 'error', title, message, duration });
  }, [addToast]);

  const showInfo = useCallback((title, message, duration = 3000) => {
    return addToast({ type: 'info', title, message, duration });
  }, [addToast]);

  const showFavorite = useCallback((title, message, duration = 3000) => {
    return addToast({ type: 'favorite', title, message, duration });
  }, [addToast]);

  const value = {
    showSuccess,
    showError,
    showInfo,
    showFavorite,
    addToast,
    removeToast
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-[9999] space-y-2">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            toast={toast}
            onClose={removeToast}
          />
        ))}
      </div>

      {/* Custom CSS for animations */}
      {/* <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style> */}
    </ToastContext.Provider>
  );
};
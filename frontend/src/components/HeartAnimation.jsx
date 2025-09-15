// src/components/HeartAnimation.jsx
import { useState, useEffect } from 'react';
import { FaHeart } from 'react-icons/fa';

const HeartAnimation = ({ triggerAnimation, targetPosition, onAnimationComplete }) => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    if (triggerAnimation) {
      // Tạo nhiều trái tim nhỏ bay
      const newHearts = Array.from({ length: 6 }, (_, index) => ({
        id: Date.now() + index,
        delay: index * 100, // Delay khác nhau cho từng trái tim
        size: Math.random() * 8 + 12, // Size ngẫu nhiên 12-20px
        rotation: Math.random() * 360, // Rotation ngẫu nhiên
        offsetX: (Math.random() - 0.5) * 60, // Offset X ngẫu nhiên
        offsetY: (Math.random() - 0.5) * 40, // Offset Y ngẫu nhiên
      }));

      setHearts(newHearts);

      // Clear hearts sau animation
      setTimeout(() => {
        setHearts([]);
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }, 2000);
    }
  }, [triggerAnimation, onAnimationComplete]);

  if (hearts.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-heartFly"
          style={{
            left: `${targetPosition?.x || 50}%`,
            top: `${targetPosition?.y || 20}%`,
            animationDelay: `${heart.delay}ms`,
            animationDuration: '1500ms',
            transform: `translate(${heart.offsetX}px, ${heart.offsetY}px) rotate(${heart.rotation}deg)`,
          }}
        >
          <FaHeart 
            className="text-red-500 drop-shadow-lg animate-pulse" 
            style={{ 
              fontSize: `${heart.size}px`,
              filter: 'drop-shadow(0 0 4px rgba(239, 68, 68, 0.5))'
            }} 
          />
        </div>
      ))}

      {/* <style jsx>{`
        @keyframes heartFly {
          0% {
            opacity: 1;
            transform: translate(var(--start-x, 0), var(--start-y, 0)) scale(0.5) rotate(0deg);
          }
          20% {
            opacity: 1;
            transform: translate(var(--start-x, 0), var(--start-y, 0)) scale(1.2) rotate(180deg);
          }
          50% {
            opacity: 0.8;
            transform: translate(calc(var(--start-x, 0) + 20px), calc(var(--start-y, 0) - 40px)) scale(1) rotate(270deg);
          }
          80% {
            opacity: 0.4;
            transform: translate(calc(var(--start-x, 0) + 10px), calc(var(--start-y, 0) - 80px)) scale(0.8) rotate(360deg);
          }
          100% {
            opacity: 0;
            transform: translate(var(--start-x, 0), calc(var(--start-y, 0) - 120px)) scale(0.3) rotate(450deg);
          }
        }
        
        .animate-heartFly {
          animation: heartFly 1500ms ease-out forwards;
        }
      `}</style> */}
    </div>
  );
};

export default HeartAnimation;
import React from 'react';
import './LifeLongGrid.css';

const LifeLongGrid = () => {
  // Create a 52x7 grid to represent a year of contributions
  const weeks = Array.from({ length: 52 });
  const days = Array.from({ length: 7 });

  return (
    <div className="grid-container">
      <div className="grid">
        {weeks.map((_, weekIndex) => (
          <div className="grid-column" key={weekIndex}>
            {days.map((_, dayIndex) => {
              // Randomly color the cells for a sample look
              const intensity = Math.floor(Math.random() * 5);
              return (
                <div
                  className={`grid-cell intensity-${intensity}`}
                  key={`${weekIndex}-${dayIndex}`}
                ></div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LifeLongGrid;

import React from 'react';
import LifeLongGrid from './LifeLongGrid';

function Dashboard() {
  return (
    <main className="App-main">
      <div className="dashboard-container">
        <h2>Your Life-Long Activity</h2>
        <LifeLongGrid />
      </div>
    </main>
  );
}

export default Dashboard;

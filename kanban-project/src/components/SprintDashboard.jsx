
import React from "react";

function SprintDashboard({ tasks }) {
  const total = tasks.length;

  const todo = tasks.filter(
    task => task.status === "To Do"
  ).length;

  const progress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    task => task.status === "Done"
  ).length;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return (
    <div className="sprint-dashboard">
      <h2>Sprint Dashboard</h2>

      <div className="stats">

        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p>{total}</p>
        </div>

        <div className="stat-card">
          <h3>To Do</h3>
          <p>{todo}</p>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <p>{progress}</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>

      </div>

      <h3>Sprint Completion: {percentage}%</h3>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default SprintDashboard;

import React, { useState, useEffect } from "react";
import "./App.css";
import UserPresence from "./components/UserPresence";
import SprintDashboard from "./components/SprintDashboard";

function App() {
  const users = [
    { id: 1, name: "Avni" },
    { id: 2, name: "Arpita" },
    { id: 3, name: "Ayushi" },
    { id: 4, name: "Ashish" },
    { id: 5, name: "Balmukund" }
  ];

  const [activeUser, setActiveUser] = useState("Avni");

 const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("kanbanTasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [
        {
          id: 1,
          title: "Complete Project",
          status: "To Do",
          createdBy: "Avni",
          editingBy: null,
          conflict: false
        },
        {
          id: 2,
          title: "Design Dashboard",
          status: "In Progress",
          createdBy: "Arpita",
          editingBy: null,
          conflict: false
        },
        {
          id: 3,
          title: "Research Project",
          status: "Done",
          createdBy: "Ayushi",
          editingBy: null,
          conflict: false
        }
      ];
});
   


 const [newTask, setNewTask] = useState("");

useEffect(() => {
  localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}, [tasks]);

  function addTask() {
    if (!newTask.trim()) {
      alert("Please enter a task!");
      return;
    }

    setTasks([...tasks, {
      id: Date.now(),
      title: newTask,
      status: "To Do",
      createdBy: activeUser,
      editingBy: null,
      conflict: false
    }]);

    setNewTask("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function moveTask(id, status) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  }

  // Conflict detection
  function claimTask(id) {
    setTasks(tasks.map(task => {
      if (task.id !== id) return task;

      if (
        task.editingBy &&
        task.editingBy !== activeUser
      ) {
        return { ...task, conflict: true };
      }

      return {
        ...task,
        editingBy: activeUser,
        conflict: false
      };
    }));
  }

  // Release editing lock
  function releaseTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, editingBy: null, conflict: false }
        : task
    ));
  }

  // Resolve conflict
  function resolveConflict(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, editingBy: null, conflict: false }
        : task
    ));
  }

  return (
    <div className="app">

      <h1>Kanban Board</h1>
      <p>Real-Time Multi-User Kanban Experience</p>
      <SprintDashboard tasks={tasks} />

      <UserPresence
        users={users}
        activeUser={activeUser}
        setActiveUser={setActiveUser}
      />

      <div className="add-task">
        <input
          placeholder="Enter new task"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="board">

        {["To Do", "In Progress", "Done"].map(status => (
          <div className="column" key={status}>
            <h2>{status}</h2>

            {tasks
              .filter(task => task.status === status)
              .map(task => (
                <div
                  className={`task ${task.conflict ? "conflict-task" : ""}`}
                  key={task.id}
                >
                  <p>{task.title}</p>

                  <small>Created by: {task.createdBy}</small>

                  <p>
                    <small>
                      {task.editingBy
                        ? `Editing by: ${task.editingBy}`
                        : "Not being edited"}
                    </small>
                  </p>

                  {task.conflict && (
                    <div className="conflict-warning">
                      ⚠ Conflict detected!
                      <p>
                        {activeUser} and {task.editingBy}
                        {" "}are trying to edit this task.
                      </p>
                      <button
                        onClick={() => resolveConflict(task.id)}
                      >
                        Resolve Conflict
                      </button>
                    </div>
                  )}

                  <select
                    value={task.status}
                    onChange={e =>
                      moveTask(task.id, e.target.value)
                    }
                  >
                    <option>To Do</option>
                    <option>In Progress</option>
                    <option>Done</option>
                  </select>

                  <div className="task-actions">
                    <button onClick={() => claimTask(task.id)}>
                      Edit / Claim
                    </button>

                    <button onClick={() => releaseTask(task.id)}>
                      Release
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ))}

      </div>
    </div>
  );
}

export default App;

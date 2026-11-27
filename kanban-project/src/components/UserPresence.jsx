
import React from "react";

function UserPresence({ users, activeUser, setActiveUser }) {
  return (
    <div className="user-section">
      <h3>Team Members</h3>

      <div className="users">
        {users.map(user => (
          <div
            className={`user ${activeUser === user.name ? "active-user" : ""}`}
            key={user.id}
            onClick={() => setActiveUser(user.name)}
          >
            <div className="avatar">
              {user.name.charAt(0)}
            </div>

            <span>{user.name}</span>
            <small>🟢 Online</small>
          </div>
        ))}
      </div>

      <p>Active user: <b>{activeUser}</b></p>
    </div>
  );
}

export default UserPresence;

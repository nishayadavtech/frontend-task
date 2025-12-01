import React, { useState } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const users = [
    { id: 1, name: "Rohit Kumar", email: "rohit@example.com", status: "Active" },
    { id: 2, name: "Aman Verma", email: "aman@example.com", status: "Inactive" },
    { id: 3, name: "Neha Sharma", email: "neha@example.com", status: "Active" },
    { id: 4, name: "Priya Singh", email: "priya@example.com", status: "Pending" }
  ];

  return (
    <div className="dashboard-root">
      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="brand">
          <h1>MyDashboard</h1>
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
        </div>

        <nav className="menu">
          <a href="#">🏠 <span className="label">Home</span></a>
          <a href="#">👥 <span className="label">Users</span></a>
          <a href="#">📊 <span className="label">Reports</span></a>
          <a href="#">⚙️ <span className="label">Settings</span></a>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <h2>Dashboard Overview</h2>
          <div className="controls">
            <input className="search" placeholder="Search users..." />
            <button className="add-btn">+ Add</button>
          </div>
        </header>

        {/* CARDS */}
        <section className="cards">
          <div className="card">
            <p className="muted">Total Users</p>
            <p className="big">1,250</p>
          </div>
          <div className="card">
            <p className="muted">Active</p>
            <p className="big">982</p>
          </div>
          <div className="card">
            <p className="muted">New Signups</p>
            <p className="big">145</p>
          </div>
          <div className="card">
            <p className="muted">Pending</p>
            <p className="big">12</p>
          </div>
        </section>

        {/* TABLE */}
        <section className="table-wrap">
          <table className="user-table">
            <thead>
              <tr>
                <th>#</th><th>Name</th><th>Email</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`pill ${u.status.toLowerCase()}`}>
                      {u.status}
                    </span>
                  </td>
                  <td><button className="btn">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
